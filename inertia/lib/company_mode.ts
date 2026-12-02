/** What the workers are called in the company's mode, shared by the server with every page (`workerNouns`). */
export type WorkerNouns = { singular: string; plural: string };

type Messages = { [key: string]: string | Messages };

/** Same replacement as the server's (app/helpers/company_mode_helper.ts): texts are written for the mine. */
export function adaptWorkerVocabulary(text: string, nouns: WorkerNouns): string {
    return text.replace(/\b([Mm])ineur(s?)\b/g, (_match, initial: string, plural: string) => {
        const noun = plural ? nouns.plural : nouns.singular;
        return initial === 'M' ? noun.charAt(0).toUpperCase() + noun.slice(1) : noun;
    });
}

/** Copy of the translations with the mode's workers swapped in. */
export function adaptMessages<T extends Messages>(messages: T, nouns: WorkerNouns | undefined): T {
    if (!nouns) return messages;
    return Object.fromEntries(Object.entries(messages).map(([key, value]) => [key, typeof value === 'string' ? adaptWorkerVocabulary(value, nouns) : adaptMessages(value, nouns)])) as T;
}
