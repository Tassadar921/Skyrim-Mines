type Nouns = { singular: string; plural: string };

/** Words that follow the company's mode, shared by the server with every page (`vocabulary`). */
export type CompanyVocabulary = { worker: Nouns; resource: Nouns | null };

type Messages = { [key: string]: string | Messages };

function replaceNoun(text: string, pattern: RegExp, nouns: Nouns): string {
    return text.replace(pattern, (_match, initial: string, plural: string) => {
        const noun = plural ? nouns.plural : nouns.singular;
        return initial === initial.toUpperCase() ? noun.charAt(0).toUpperCase() + noun.slice(1) : noun;
    });
}

/** Same replacement as the server's (app/helpers/company_mode_helper.ts): texts are written for the mine. */
export function adaptVocabulary(text: string, vocabulary: CompanyVocabulary): string {
    let adapted = replaceNoun(text, /\b([Mm])ineur(s?)\b/g, vocabulary.worker);
    if (vocabulary.resource) {
        adapted = replaceNoun(adapted, /\b([Mm])inerai(s?)\b/g, vocabulary.resource);
        adapted = replaceNoun(adapted, /\b([Ll])ingot(s?)\b/g, vocabulary.resource);
    }
    return adapted;
}

/** Copy of the translations with the mode's words swapped in. */
export function adaptMessages<T extends Messages>(messages: T, vocabulary: CompanyVocabulary | undefined): T {
    if (!vocabulary) return messages;
    return Object.fromEntries(Object.entries(messages).map(([key, value]) => [key, typeof value === 'string' ? adaptVocabulary(value, vocabulary) : adaptMessages(value, vocabulary)])) as T;
}

/** Same words, same translations: no need to rebuild them. */
export function sameVocabulary(a: CompanyVocabulary | undefined, b: CompanyVocabulary | undefined): boolean {
    return JSON.stringify(a) === JSON.stringify(b);
}
