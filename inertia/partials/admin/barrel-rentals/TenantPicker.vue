<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { X } from '@lucide/vue';
import { Badge } from '~/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';

export type TenantOption = { id: string; username: string; role: string };

/** Several tenants per barrel: picked one by one from the list, removed with their cross. */
const props = defineProps<{
    modelValue: string[];
    /** People who can be picked: renting no other barrel. */
    options: TenantOption[];
    disabled?: boolean;
}>();

const emit = defineEmits<{
    'update:modelValue': [value: string[]];
}>();

const { t } = useI18n();

const optionById = computed(() => new Map(props.options.map((option) => [option.id, option])));
const remaining = computed(() => props.options.filter((option) => !props.modelValue.includes(option.id)));

function add(value: unknown) {
    const id = String(value);
    if (id && !props.modelValue.includes(id)) emit('update:modelValue', [...props.modelValue, id]);
}

function remove(id: string) {
    emit(
        'update:modelValue',
        props.modelValue.filter((tenantId) => tenantId !== id),
    );
}
</script>

<template>
    <div class="space-y-2">
        <div class="flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border px-2 py-1.5">
            <Badge v-for="id in modelValue" :key="id" variant="secondary" class="gap-1 pr-1">
                {{ optionById.get(id)?.username ?? '?' }}
                <span v-if="optionById.get(id)" class="font-normal text-muted-foreground">({{ t(`admin.users.show.fields.roles.${optionById.get(id)!.role}`) }})</span>
                <button
                    v-if="!disabled"
                    type="button"
                    class="rounded-sm p-0.5 hover:bg-muted-foreground/20"
                    :aria-label="t('admin.barrelRentals.fields.removeTenant', { name: optionById.get(id)?.username ?? '' })"
                    @click="remove(id)"
                >
                    <X class="size-3" />
                </button>
            </Badge>
            <span v-if="!modelValue.length" class="px-1 text-sm italic text-muted-foreground">{{ t('admin.barrelRentals.fields.noTenant') }}</span>
        </div>
        <!-- Re-keyed after each pick so the list goes back to its placeholder. -->
        <Select v-if="!disabled && remaining.length" :key="modelValue.join()" @update:model-value="add">
            <SelectTrigger class="w-full">
                <SelectValue :placeholder="t('admin.barrelRentals.fields.addTenant')" />
            </SelectTrigger>
            <SelectContent class="max-h-64">
                <SelectItem v-for="option in remaining" :key="option.id" :value="option.id">{{ option.username }} ({{ t(`admin.users.show.fields.roles.${option.role}`) }})</SelectItem>
            </SelectContent>
        </Select>
    </div>
</template>
