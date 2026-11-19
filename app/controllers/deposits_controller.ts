import { DateTime } from 'luxon';
import { type HttpContext } from '@adonisjs/core/http';
import logger from '@adonisjs/core/services/logger';
import ResourceDepositRepository from '#repositories/resource_deposit_repository';
import ResourceBuybackRepository from '#repositories/resource_buyback_repository';
import ResourceBarrelAdjustmentRepository from '#repositories/resource_barrel_adjustment_repository';
import { createDepositValidator, updateDepositValidator } from '#validators/deposits';
import { DEPOSIT_EDIT_WINDOW_MINUTES, lockedDepositQuantity } from '#helpers/deposit_edit_window_helper';

export default class DepositsController {
    constructor(
        private readonly resourceDepositRepository: ResourceDepositRepository = new ResourceDepositRepository(),
        private readonly resourceBuybackRepository: ResourceBuybackRepository = new ResourceBuybackRepository(),
        private readonly resourceBarrelAdjustmentRepository: ResourceBarrelAdjustmentRepository = new ResourceBarrelAdjustmentRepository(),
    ) {}

    /** The user's current barrel for a resource: deposits - buybacks + adjustments. */
    private async barrelQuantity(userId: string, resourceId: string): Promise<number> {
        const [deposited, boughtBack, adjusted] = await Promise.all([
            this.resourceDepositRepository.sumForUserAndResource(userId, resourceId),
            this.resourceBuybackRepository.sumForUserAndResource(userId, resourceId),
            this.resourceBarrelAdjustmentRepository.sumForUserAndResource(userId, resourceId),
        ]);
        return deposited - boughtBack + adjusted;
    }

    public async store({ request, auth, response, session, i18n }: HttpContext) {
        const { items } = await request.validateUsing(createDepositValidator);

        try {
            await this.resourceDepositRepository.createMany(auth.user!.id, items);
            session.flash('success', i18n.t('messages.deposits.create.success'));
        } catch (e) {
            logger.error({ err: e }, 'deposits.store failed');
            session.flash('error', i18n.t('messages.deposits.create.error'));
        }

        return response.redirect().back();
    }

    public async update({ params, request, auth, response, session, i18n }: HttpContext) {
        const deposit = await this.resourceDepositRepository.find(params.id);
        const viewer = auth.user!;

        if (!deposit || deposit.userId !== viewer.id) {
            session.flash('error', i18n.t('messages.deposits.update.forbidden'));
            return response.redirect().back();
        }

        if (deposit.createdAt < DateTime.now().minus({ minutes: DEPOSIT_EDIT_WINDOW_MINUTES })) {
            session.flash('error', i18n.t('messages.deposits.update.expired'));
            return response.redirect().back();
        }

        const { resourceId, quantity } = await request.validateUsing(updateDepositValidator);

        // What was already bought back from this deposit can't be taken back: the barrel must not go below 0.
        const locked = lockedDepositQuantity(deposit.quantity, await this.barrelQuantity(viewer.id, deposit.resourceId));
        if (locked > 0 && (resourceId !== deposit.resourceId || quantity < locked)) {
            session.flash(
                'error',
                i18n.t(resourceId !== deposit.resourceId || quantity === 0 ? 'messages.deposits.update.lockedResource' : 'messages.deposits.update.lockedQuantity', { quantity: locked }),
            );
            return response.redirect().back();
        }

        try {
            if (quantity === 0) {
                await this.resourceDepositRepository.delete(deposit.id);
            } else {
                await this.resourceDepositRepository.update(deposit.id, { resourceId, quantity });
            }
            session.flash('success', i18n.t(quantity === 0 ? 'messages.deposits.update.deleted' : 'messages.deposits.update.success'));
        } catch (e) {
            logger.error({ err: e }, 'deposits.update failed');
            session.flash('error', i18n.t('messages.deposits.update.error'));
        }

        return response.redirect().back();
    }
}
