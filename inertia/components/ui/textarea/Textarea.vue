<script setup lang="ts">
import { nextTick, onMounted, ref, watch, type HTMLAttributes } from 'vue';
import { useVModel } from '@vueuse/core';
import { cn } from '~/lib/utils';

const props = withDefaults(
    defineProps<{
        class?: HTMLAttributes['class'];
        defaultValue?: string | number;
        modelValue?: string | number;
        /** Grows with its content up to `maxHeight` (px), then scrolls. */
        autoResize?: boolean;
        maxHeight?: number;
    }>(),
    { maxHeight: 320 },
);

const emits = defineEmits<{
    (e: 'update:modelValue', payload: string | number): void;
}>();

const modelValue = useVModel(props, 'modelValue', emits, {
    passive: true,
    defaultValue: props.defaultValue,
});

const textarea = ref<HTMLTextAreaElement | null>(null);

function resize() {
    const element = textarea.value;
    if (!props.autoResize || !element) return;
    // Reset first so the height can also shrink when text is removed.
    element.style.height = 'auto';
    const height = Math.min(element.scrollHeight + element.offsetHeight - element.clientHeight, props.maxHeight);
    element.style.height = `${height}px`;
    element.style.overflowY = element.scrollHeight > element.clientHeight ? 'auto' : 'hidden';
}

onMounted(() => nextTick(resize));
watch(modelValue, () => nextTick(resize));
</script>

<template>
    <textarea
        ref="textarea"
        v-model="modelValue"
        data-slot="textarea"
        :class="
            cn(
                'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                autoResize && 'resize-none',
                props.class,
            )
        "
    />
</template>
