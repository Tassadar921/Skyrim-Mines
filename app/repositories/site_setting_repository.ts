import { type DateTime } from 'luxon';
import BaseRepository from '#repositories/base/base_repository';
import SiteSetting from '#models/site_setting';
import type TaxSystemEnum from '#types/enum/tax_system_enum';
import type CompanyModeEnum from '#types/enum/company_mode_enum';
import { setWeekOneStart } from '#helpers/game_week_helper';

export default class SiteSettingRepository extends BaseRepository<typeof SiteSetting> {
    constructor() {
        super(SiteSetting);
    }

    public async get(): Promise<SiteSetting> {
        return SiteSetting.firstOrCreate({}, {});
    }

    public async getWithLogo(): Promise<SiteSetting> {
        const setting = await this.get();
        await setting.load('logoFile');
        return setting;
    }

    public async getWithBarrelMap(): Promise<SiteSetting> {
        const setting = await this.get();
        await setting.load('barrelMapFile');
        return setting;
    }

    public async updateBarrelMap(barrelMapFileId: string | null): Promise<SiteSetting> {
        const setting = await this.get();
        setting.barrelMapFileId = barrelMapFileId;
        await setting.save();
        return setting;
    }

    public async updateLogo(logoFileId: string | null): Promise<SiteSetting> {
        const setting = await this.get();
        setting.logoFileId = logoFileId;
        await setting.save();
        return setting;
    }

    public async updateLandingTitle(landingTitle: string | null): Promise<SiteSetting> {
        const setting = await this.get();
        setting.landingTitle = landingTitle;
        await setting.save();
        return setting;
    }

    public async updateSubtitle(subtitle: string | null): Promise<SiteSetting> {
        const setting = await this.get();
        setting.subtitle = subtitle;
        await setting.save();
        return setting;
    }

    public async updateIsRecruiting(isRecruiting: boolean): Promise<SiteSetting> {
        const setting = await this.get();
        setting.isRecruiting = isRecruiting;
        await setting.save();
        return setting;
    }

    public async updateCompanyMode(companyMode: CompanyModeEnum): Promise<SiteSetting> {
        const setting = await this.get();
        setting.companyMode = companyMode;
        await setting.save();
        return setting;
    }

    public async updateTaxSystem(taxSystem: TaxSystemEnum): Promise<SiteSetting> {
        const setting = await this.get();
        setting.taxSystem = taxSystem;
        await setting.save();
        return setting;
    }

    public async updateWeekOneStart(weekOneStart: DateTime | null): Promise<SiteSetting> {
        const setting = await this.get();
        setting.weekOneStart = weekOneStart;
        await setting.save();
        setWeekOneStart(weekOneStart);
        return setting;
    }

    /** Loads the configured week-1 start date (if any) into the in-memory cache used by `getWeekNumber`/`getWeekRange`. Call once at boot. */
    public async hydrateWeekOneStart(): Promise<void> {
        const setting = await this.get();
        setWeekOneStart(setting.weekOneStart);
    }
}
