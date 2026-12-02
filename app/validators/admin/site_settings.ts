import vine from '@vinejs/vine';
import TaxSystemEnum from '#types/enum/tax_system_enum';
import CompanyModeEnum from '#types/enum/company_mode_enum';

export const updateLogoValidator = vine.create({
    logo: vine.file({ size: '5mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] }),
});

export const updateLandingTitleValidator = vine.create({
    landingTitle: vine.string().trim().maxLength(100).optional(),
});

export const updateSubtitleValidator = vine.create({
    subtitle: vine.string().trim().maxLength(255).optional(),
});

export const updateTaxSystemValidator = vine.create({
    taxSystem: vine.enum(Object.values(TaxSystemEnum)),
});

export const updateWeekOneStartValidator = vine.create({
    weekOneStart: vine.string().trim().optional(),
});

export const updateCompanyModeValidator = vine.create({
    companyMode: vine.enum(Object.values(CompanyModeEnum)),
});
