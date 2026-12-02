import { createI18n } from 'vue-i18n';
import fr from './lang/fr.json';
import { adaptMessages, type WorkerNouns } from '~/lib/company_mode';

/** Translations with the company mode's name for the workers ("mineurs", "fermiers"…). */
export function frMessages(workerNouns?: WorkerNouns) {
    return adaptMessages(fr, workerNouns);
}

export function createI18nInstance(locale: string, workerNouns?: WorkerNouns) {
    return createI18n({
        legacy: false,
        globalInjection: true,
        locale,
        fallbackLocale: 'fr',
        messages: { fr: frMessages(workerNouns) },
    });
}
