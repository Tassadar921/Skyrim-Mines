import { type HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import logger from '@adonisjs/core/services/logger';
import DeliveryRepository from '#repositories/delivery_repository';
import CastellanyTaxRepository from '#repositories/castellany_tax_repository';
import CompanyCapitalSnapshotRepository from '#repositories/company_capital_snapshot_repository';
import CompanyExpenseRepository from '#repositories/company_expense_repository';
import UserRepository from '#repositories/user_repository';
import SiteSettingRepository from '#repositories/site_setting_repository';
import TaxBracketRepository from '#repositories/tax_bracket_repository';
import TaxTierRepository from '#repositories/tax_tier_repository';
import SalesEstimateService from '#services/sales_estimate_service';
import UserRoleEnum from '#types/enum/user_role_enum';
import TaxSystemEnum from '#types/enum/tax_system_enum';
import { GAME_TIMEZONE, getWeekNumber, getWeekRange } from '#helpers/game_week_helper';
import { computeProgressiveTax, computeFullProgressiveTax, findTopBracket, applyTaxReductions, type TaxBracketInput, type TaxReductionFlags } from '#helpers/progressive_tax_helper';
import { updateCastellanyTaxValidator } from '#validators/admin/castellany_tax';
import { storeCompanyCapitalSnapshotValidator } from '#validators/admin/company_capital_snapshot';
import { updateTaxBracketsValidator } from '#validators/admin/tax_brackets';
import { updateTaxTiersValidator } from '#validators/admin/tax_tiers';
import type CastellanyTax from '#models/castellany_tax';
import type SiteSetting from '#models/site_setting';
import type TaxBracket from '#models/tax_bracket';
import type TaxTier from '#models/tax_tier';

const MAX_WEEKS_IN_RECAP = 20;

/** The running week can be recorded (frozen) from its Saturday on: the 6th day of the Monday -> Sunday game week. */
const RECORDABLE_FROM_DAY_INDEX = 5;

function currentWeekRecordableFrom(currentWeek: number): DateTime {
    return getWeekRange(currentWeek).start.plus({ days: RECORDABLE_FROM_DAY_INDEX });
}

function canRecordCurrentWeek(currentWeek: number): boolean {
    const today = DateTime.fromISO(DateTime.now().setZone(GAME_TIMEZONE).toISODate()!, { zone: 'utc' });
    return today >= currentWeekRecordableFrom(currentWeek);
}

type WeeklyTotalsBundle = {
    deliveryTotals: { weekNumber: number; totalProfit: number }[];
    expenseTotals: { weekNumber: number; totalAmount: number }[];
};

function computeProfitForWeek(weekNumber: number, totals: WeeklyTotalsBundle): number {
    const deliveriesProfit = totals.deliveryTotals.find((entry) => entry.weekNumber === weekNumber)?.totalProfit ?? 0;
    const expensesAmount = totals.expenseTotals.find((entry) => entry.weekNumber === weekNumber)?.totalAmount ?? 0;

    return deliveriesProfit - expensesAmount;
}

function toTaxBracketInputs(rows: { upperBound: string | null; rate: number }[]): TaxBracketInput[] {
    return rows.map((row) => ({ upperBound: row.upperBound === null ? null : Number(row.upperBound), rate: row.rate }));
}

function computeLiveTax(profit: number, siteSetting: SiteSetting, castellanyTax: CastellanyTax, taxBrackets: TaxBracket[], taxTiers: TaxTier[]): { weeklyTax: number; taxRate: number } {
    let weeklyTax: number;

    if (siteSetting.taxSystem === TaxSystemEnum.PROGRESSIVE) {
        weeklyTax = computeProgressiveTax(profit, toTaxBracketInputs(taxBrackets));
    } else if (siteSetting.taxSystem === TaxSystemEnum.PROGRESSIVE_FULL) {
        weeklyTax = computeFullProgressiveTax(profit, toTaxBracketInputs(taxTiers));
    } else {
        return { weeklyTax: profit * (castellanyTax.rate / 100), taxRate: castellanyTax.rate };
    }

    const taxRate = profit > 0 ? Math.round((weeklyTax / profit) * 100) : 0;
    return { weeklyTax, taxRate };
}

/** Shared validation for ordered tranche/tier lists: bounds must strictly increase, and only the last entry may be unbounded (null). */
function validateBracketOrdering(rows: { upperBound: number | null }[]): boolean {
    const hasInvalidNullPlacement = rows.some((row, index) => row.upperBound === null && index !== rows.length - 1);
    const isStrictlyIncreasing = rows.every((row, index) => {
        if (index === 0) return true;
        const previous = rows[index - 1];
        return previous.upperBound !== null && row.upperBound !== null ? row.upperBound > previous.upperBound : row.upperBound === null;
    });

    return !hasInvalidNullPlacement && isStrictlyIncreasing;
}

export default class DashboardController {
    constructor(
        private readonly deliveryRepository: DeliveryRepository = new DeliveryRepository(),
        private readonly castellanyTaxRepository: CastellanyTaxRepository = new CastellanyTaxRepository(),
        private readonly companyCapitalSnapshotRepository: CompanyCapitalSnapshotRepository = new CompanyCapitalSnapshotRepository(),
        private readonly companyExpenseRepository: CompanyExpenseRepository = new CompanyExpenseRepository(),
        private readonly userRepository: UserRepository = new UserRepository(),
        private readonly siteSettingRepository: SiteSettingRepository = new SiteSettingRepository(),
        private readonly taxBracketRepository: TaxBracketRepository = new TaxBracketRepository(),
        private readonly taxTierRepository: TaxTierRepository = new TaxTierRepository(),
        private readonly salesEstimateService: SalesEstimateService = new SalesEstimateService(),
    ) {}

    public async index({ inertia }: HttpContext) {
        const currentWeek = getWeekNumber(DateTime.now());

        const [deliveryTotals, expenseTotals, employeeDueAmount, foremanDueAmount, adminDueAmount, castellanyTax, siteSetting, taxBrackets, taxTiers, capitalSnapshotsByWeek] = await Promise.all([
            this.deliveryRepository.getWeeklyTotals(),
            this.companyExpenseRepository.getWeeklyTotals(),
            this.userRepository.sumBalanceByRole(UserRoleEnum.STAFF),
            this.userRepository.sumBalanceByRole(UserRoleEnum.FOREMAN),
            this.userRepository.sumBalanceByRole(UserRoleEnum.ADMIN),
            this.castellanyTaxRepository.get(),
            this.siteSettingRepository.get(),
            this.taxBracketRepository.all(),
            this.taxTierRepository.all(),
            this.companyCapitalSnapshotRepository.allByWeek(),
        ]);

        const deliveriesByWeek = new Map(deliveryTotals.map((entry) => [entry.weekNumber, entry.totalAmount]));
        const weeklyTotals: WeeklyTotalsBundle = { deliveryTotals, expenseTotals };

        const oldestWeek = Math.max(1, currentWeek - MAX_WEEKS_IN_RECAP + 1);

        const weeklyRecap = [];
        for (let weekNumber = currentWeek; weekNumber >= oldestWeek; weekNumber--) {
            const { start, end } = getWeekRange(weekNumber);
            const profit = computeProfitForWeek(weekNumber, weeklyTotals);
            const capitalSnapshot = capitalSnapshotsByWeek.get(weekNumber);
            // Once a week has been recorded (weekly snapshot), its tax and rate are frozen at
            // the value in effect at that time; only un-recorded weeks (normally just the current one)
            // reflect the live tax system, so changing the rate/brackets/tiers never rewrites past weeks.
            const { weeklyTax, taxRate } = capitalSnapshot
                ? { weeklyTax: Number(capitalSnapshot.weeklyTax), taxRate: capitalSnapshot.taxRate }
                : computeLiveTax(profit, siteSetting, castellanyTax, taxBrackets, taxTiers);
            // Snapshots recorded before the top bracket was stored fall back to the current brackets.
            const topBracket =
                capitalSnapshot?.topBracketIndex != null && capitalSnapshot.topBracketRate != null
                    ? { index: capitalSnapshot.topBracketIndex, rate: capitalSnapshot.topBracketRate }
                    : findTopBracket(profit, toTaxBracketInputs(taxBrackets));
            weeklyRecap.push({
                weekNumber,
                startDate: start.toISODate()!,
                endDate: end.toISODate()!,
                deliveriesAmount: deliveriesByWeek.get(weekNumber) ?? 0,
                profit,
                weeklyTax,
                taxRate,
                topBracket,
                reductions: capitalSnapshot ? { donation: capitalSnapshot.donationReduction, sponsorship: capitalSnapshot.sponsorshipReduction, privilege: capitalSnapshot.privilegeReduction } : null,
            });
        }

        return inertia.render('admin/dashboard', {
            weeklyRecap,
            employeeDueAmount,
            foremanDueAmount,
            adminDueAmount,
            castellanyTaxRate: castellanyTax.rate,
            taxSystem: siteSetting.taxSystem as TaxSystemEnum,
            taxBrackets: taxBrackets.map((bracket) => ({ upperBound: bracket.upperBound === null ? null : Number(bracket.upperBound), rate: bracket.rate })),
            taxTiers: taxTiers.map((tier) => ({ upperBound: tier.upperBound === null ? null : Number(tier.upperBound), rate: tier.rate })),
            canRecordCurrentWeek: canRecordCurrentWeek(currentWeek),
            currentWeekRecordableFrom: currentWeekRecordableFrom(currentWeek).toISODate()!,
        });
    }

    public async updateCastellanyTax({ request, response, session, i18n }: HttpContext) {
        const { rate } = await request.validateUsing(updateCastellanyTaxValidator);

        try {
            await this.castellanyTaxRepository.update(rate);
            session.flash('success', i18n.t('messages.admin.dashboard.castellanyTax.update.success'));
        } catch (e) {
            logger.error({ err: e }, 'dashboard.updateCastellanyTax failed');
            session.flash('error', i18n.t('messages.admin.dashboard.castellanyTax.update.error'));
        }

        return response.redirect().back();
    }

    public async updateTaxBrackets({ request, response, session, i18n }: HttpContext) {
        const { brackets } = await request.validateUsing(updateTaxBracketsValidator);

        if (!validateBracketOrdering(brackets)) {
            session.flash('error', i18n.t('messages.admin.dashboard.taxBrackets.update.invalid'));
            return response.redirect().back();
        }

        try {
            await this.taxBracketRepository.replaceAll(brackets);
            session.flash('success', i18n.t('messages.admin.dashboard.taxBrackets.update.success'));
        } catch (e) {
            logger.error({ err: e }, 'dashboard.updateTaxBrackets failed');
            session.flash('error', i18n.t('messages.admin.dashboard.taxBrackets.update.error'));
        }

        return response.redirect().back();
    }

    public async updateTaxTiers({ request, response, session, i18n }: HttpContext) {
        const { tiers } = await request.validateUsing(updateTaxTiersValidator);

        if (!validateBracketOrdering(tiers)) {
            session.flash('error', i18n.t('messages.admin.dashboard.taxTiers.update.invalid'));
            return response.redirect().back();
        }

        try {
            await this.taxTierRepository.replaceAll(tiers);
            session.flash('success', i18n.t('messages.admin.dashboard.taxTiers.update.success'));
        } catch (e) {
            logger.error({ err: e }, 'dashboard.updateTaxTiers failed');
            session.flash('error', i18n.t('messages.admin.dashboard.taxTiers.update.error'));
        }

        return response.redirect().back();
    }

    public async storeCapitalSnapshot({ request, response, session, i18n }: HttpContext) {
        const { weekNumber: requestedWeek, donationReduction, sponsorshipReduction, privilegeReduction } = await request.validateUsing(storeCompanyCapitalSnapshotValidator);
        const currentWeek = getWeekNumber(DateTime.now());
        // Past weeks may be recorded afterwards (catch-up); future weeks are still open and cannot be frozen.
        const weekNumber = requestedWeek ?? currentWeek;
        if (weekNumber > currentWeek) {
            session.flash('error', i18n.t('messages.admin.dashboard.capitalSnapshot.store.invalidWeek'));
            return response.redirect().back();
        }
        if (weekNumber === currentWeek && !canRecordCurrentWeek(currentWeek)) {
            session.flash('error', i18n.t('messages.admin.dashboard.capitalSnapshot.store.tooEarly'));
            return response.redirect().back();
        }

        try {
            // An already recorded week is recorded again: its tax is recomputed with the current brackets and the new reductions.
            const existing = await this.companyCapitalSnapshotRepository.findOneBy({ weekNumber });

            const [deliveryTotals, expenseTotals, castellanyTax, siteSetting, taxBrackets, taxTiers] = await Promise.all([
                this.deliveryRepository.getWeeklyTotals(),
                this.companyExpenseRepository.getWeeklyTotals(),
                this.castellanyTaxRepository.get(),
                this.siteSettingRepository.get(),
                this.taxBracketRepository.all(),
                this.taxTierRepository.all(),
            ]);

            const profit = computeProfitForWeek(weekNumber, { deliveryTotals, expenseTotals });
            const { weeklyTax: baseTax } = computeLiveTax(profit, siteSetting, castellanyTax, taxBrackets, taxTiers);

            // County-registry tax reductions only make sense under the marginal brackets system.
            const isBracketSystem = siteSetting.taxSystem === TaxSystemEnum.PROGRESSIVE;
            const reductions: TaxReductionFlags = {
                donation: isBracketSystem && !!donationReduction,
                sponsorship: isBracketSystem && !!sponsorshipReduction,
                privilege: isBracketSystem && !!privilegeReduction,
            };
            const weeklyTax = applyTaxReductions(baseTax, reductions);
            const taxRate = profit > 0 ? Math.round((weeklyTax / profit) * 100) : 0;
            const topBracket = isBracketSystem ? findTopBracket(profit, toTaxBracketInputs(taxBrackets)) : null;

            const snapshot = {
                weekNumber,
                weeklyTax: String(weeklyTax),
                taxRate,
                topBracketIndex: topBracket?.index ?? null,
                topBracketRate: topBracket?.rate ?? null,
                donationReduction: reductions.donation,
                sponsorshipReduction: reductions.sponsorship,
                privilegeReduction: reductions.privilege,
            };
            if (existing) {
                await existing.merge(snapshot).save();
            } else {
                await this.companyCapitalSnapshotRepository.create(snapshot);
            }
            session.flash('success', i18n.t(existing ? 'messages.admin.dashboard.capitalSnapshot.store.updated' : 'messages.admin.dashboard.capitalSnapshot.store.success'));

            // Closing a week forecasts the next one's sales (shown in Ventes > Statistiques); a failure here
            // must not undo the recorded week.
            try {
                await this.salesEstimateService.computeAfterClosingWeek(weekNumber);
            } catch (e) {
                logger.error({ err: e }, 'dashboard.storeCapitalSnapshot sales estimate failed');
            }
        } catch (e) {
            logger.error({ err: e }, 'dashboard.storeCapitalSnapshot failed');
            session.flash('error', i18n.t('messages.admin.dashboard.capitalSnapshot.store.error'));
        }

        return response.redirect().back();
    }
}
