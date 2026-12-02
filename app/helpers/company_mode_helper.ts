import CompanyModeEnum from '#types/enum/company_mode_enum';

export type WorkerNouns = { singular: string; plural: string };

/** What the workers are called in each mode (all masculine, like "mineur", so the surrounding French stays right). */
const WORKER_NOUNS: Record<CompanyModeEnum, WorkerNouns> = {
    [CompanyModeEnum.MINE]: { singular: 'mineur', plural: 'mineurs' },
    [CompanyModeEnum.FARM]: { singular: 'fermier', plural: 'fermiers' },
    [CompanyModeEnum.CHARCOAL]: { singular: 'charbonnier', plural: 'charbonniers' },
    [CompanyModeEnum.LUMBER]: { singular: 'bûcheron', plural: 'bûcherons' },
};

export function workerNouns(mode: string): WorkerNouns {
    return WORKER_NOUNS[mode as CompanyModeEnum] ?? WORKER_NOUNS[CompanyModeEnum.MINE];
}

/**
 * Texts are written for the mine ("mineur(s)", any case of the first letter); this swaps in the mode's workers.
 * The front end applies the same replacement to its own translations (inertia/lib/company_mode.ts).
 */
export function adaptWorkerVocabulary(text: string, nouns: WorkerNouns): string {
    return text.replace(/\b([Mm])ineur(s?)\b/g, (_match, initial: string, plural: string) => {
        const noun = plural ? nouns.plural : nouns.singular;
        return initial === 'M' ? noun.charAt(0).toUpperCase() + noun.slice(1) : noun;
    });
}
