import { createI18n } from 'vue-i18n';
import fr from './lang/fr.json';
import { adaptMessages, type CompanyVocabulary } from '~/lib/company_mode';

/** Translations with the company mode's words (workers' name, products instead of ores / ingots…). */
export function frMessages(vocabulary?: CompanyVocabulary) {
    return adaptMessages(fr, vocabulary);
}

export function createI18nInstance(locale: string, vocabulary?: CompanyVocabulary) {
    return createI18n({
        legacy: false,
        globalInjection: true,
        locale,
        fallbackLocale: 'fr',
        messages: { fr: frMessages(vocabulary) },
    });
}
