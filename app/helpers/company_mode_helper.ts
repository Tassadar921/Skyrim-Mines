import CompanyModeEnum from '#types/enum/company_mode_enum';

export type Nouns = { singular: string; plural: string };

/**
 * Words that follow the company's mode. Texts are written for the mine; outside it the workers get their trade's
 * name, and ores / ingots (a distinction only the mine has) become plain products. All nouns are masculine, like
 * "mineur", "minerai" and "lingot", so the surrounding French stays right.
 */
export type CompanyVocabulary = { worker: Nouns; resource: Nouns | null };

const WORKER_NOUNS: Record<CompanyModeEnum, Nouns> = {
    [CompanyModeEnum.MINE]: { singular: 'mineur', plural: 'mineurs' },
    [CompanyModeEnum.FARM]: { singular: 'fermier', plural: 'fermiers' },
    [CompanyModeEnum.CHARCOAL]: { singular: 'charbonnier', plural: 'charbonniers' },
    [CompanyModeEnum.LUMBER]: { singular: 'bûcheron', plural: 'bûcherons' },
};

const PRODUCT_NOUNS: Nouns = { singular: 'produit', plural: 'produits' };

/** Only the mine tells ores from ingots; every other mode has a single kind of resource and never names one. */
export function isMineMode(mode: string): boolean {
    return mode === CompanyModeEnum.MINE;
}

export function companyVocabulary(mode: string): CompanyVocabulary {
    const worker = WORKER_NOUNS[mode as CompanyModeEnum] ?? WORKER_NOUNS[CompanyModeEnum.MINE];
    return { worker, resource: isMineMode(mode) || !WORKER_NOUNS[mode as CompanyModeEnum] ? null : PRODUCT_NOUNS };
}

function replaceNoun(text: string, pattern: RegExp, nouns: Nouns): string {
    return text.replace(pattern, (_match, initial: string, plural: string) => {
        const noun = plural ? nouns.plural : nouns.singular;
        return initial === initial.toUpperCase() ? noun.charAt(0).toUpperCase() + noun.slice(1) : noun;
    });
}

/** Swaps the mode's words into a text written for the mine. The front end does the same (inertia/lib/company_mode.ts). */
export function adaptVocabulary(text: string, vocabulary: CompanyVocabulary): string {
    let adapted = replaceNoun(text, /\b([Mm])ineur(s?)\b/g, vocabulary.worker);
    if (vocabulary.resource) {
        adapted = replaceNoun(adapted, /\b([Mm])inerai(s?)\b/g, vocabulary.resource);
        adapted = replaceNoun(adapted, /\b([Ll])ingot(s?)\b/g, vocabulary.resource);
    }
    return adapted;
}
