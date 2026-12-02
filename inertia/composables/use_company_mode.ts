import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';
import type { Data } from '@generated/data';

/**
 * The company's mode (owners' settings). Only the mine tells ores from ingots: in every other mode resources form
 * a single list, and neither kind is ever mentioned.
 */
export function useCompanyMode() {
    const page = usePage<Data.SharedProps>();
    const isMineMode = computed(() => (page.props.companyMode ?? 'mine') === 'mine');
    /** A farm works without materials: they are not shown in the back office. */
    const showsMaterials = computed(() => page.props.companyMode !== 'farm');

    return { isMineMode, showsMaterials };
}
