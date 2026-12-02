<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { router } from '@inertiajs/vue3';
import { urlFor } from '~/client';
import { Dialog, DialogTrigger, DialogScrollContent, DialogHeader, DialogTitle } from '~/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '~/components/ui/table';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import QuantityStepper from '~/partials/stocks/QuantityStepper.vue';
import type { Data } from '@generated/data';
import { useCompanyMode } from '~/composables/use_company_mode';

const { t } = useI18n();
const { isMineMode } = useCompanyMode();

const props = defineProps<{
    resources: Data.Resource[];
}>();

const TYPE_ORDER: Record<string, number> = { minerai: 0, lingot: 1 };

const orderedResources = computed(() => [...props.resources].sort((a, b) => (TYPE_ORDER[a.type] ?? 2) - (TYPE_ORDER[b.type] ?? 2)));

function resourceLabel(resource: Data.Resource): string {
    // The ore / ingot kind only exists in the mine.
    return isMineMode.value ? `${resource.name} (${t(`admin.resources.types.${resource.type}`)})` : resource.name;
}

function buildQuantities(items: Data.Resource[]): Record<string, number> {
    return Object.fromEntries(items.map((item) => [item.id, 0]));
}

const open = ref(false);
const isSubmitting = ref(false);
const quantities = reactive<Record<string, number>>(buildQuantities(props.resources));

// Unit price paid to the external seller: the miners' buy price by default, adjustable as trading prices vary.
function buildPrices(items: Data.Resource[]): Record<string, string> {
    return Object.fromEntries(items.map((item) => [item.id, String(item.buyPrice)]));
}

const prices = reactive<Record<string, string>>(buildPrices(props.resources));

// A page reload must not wipe what is being typed: only resources that appeared get their defaults.
watch(
    () => props.resources,
    (value) => {
        for (const resource of value) {
            if (quantities[resource.id] === undefined) quantities[resource.id] = 0;
            if (prices[resource.id] === undefined) prices[resource.id] = String(resource.buyPrice);
        }
    },
);

function setQuantity(id: string, value: number) {
    quantities[id] = value;
}

function unitPrice(resource: Data.Resource): number {
    const value = Number(prices[resource.id]);
    return Number.isFinite(value) && value >= 0 ? value : 0;
}

function isPriceChanged(resource: Data.Resource): boolean {
    return unitPrice(resource) !== resource.buyPrice;
}

const hasChangedPrices = computed(() => props.resources.some(isPriceChanged));

function resetPrices() {
    Object.assign(prices, buildPrices(props.resources));
}

const totalToPay = computed(() => props.resources.reduce((sum, resource) => sum + (quantities[resource.id] ?? 0) * unitPrice(resource), 0));

function submitExternalBuyback() {
    const items = orderedResources.value.map((resource) => ({
        resourceId: resource.id,
        quantity: quantities[resource.id] ?? 0,
    }));

    isSubmitting.value = true;
    router.post(
        urlFor('admin.stocks.externalBuyback'),
        { items },
        {
            preserveScroll: true,
            onSuccess: () => {
                Object.assign(quantities, buildQuantities(props.resources));
                resetPrices();
                open.value = false;
            },
            onFinish: () => {
                isSubmitting.value = false;
            },
        },
    );
}
</script>

<template>
    <Dialog v-model:open="open">
        <DialogTrigger as-child>
            <Button variant="outline">{{ t('admin.stocks.externalBuyback.trigger') }}</Button>
        </DialogTrigger>
        <DialogScrollContent class="max-w-3xl">
            <DialogHeader>
                <DialogTitle>{{ t('admin.stocks.externalBuyback.title') }}</DialogTitle>
            </DialogHeader>
            <p class="text-sm text-muted-foreground">{{ t('admin.stocks.externalBuyback.description') }}</p>
            <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="text-xs text-muted-foreground">{{ t('admin.stocks.externalBuyback.priceHint') }}</p>
                <Button v-if="hasChangedPrices" variant="ghost" size="sm" @click="resetPrices">{{ t('admin.stocks.externalBuyback.resetPrices') }}</Button>
            </div>

            <div class="overflow-x-auto rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead></TableHead>
                            <TableHead>{{ t('admin.stocks.externalBuyback.unitPrice') }}</TableHead>
                            <TableHead>{{ t('deposit.quantity') }}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow v-for="resource in orderedResources" :key="resource.id">
                            <TableCell class="text-sm font-medium">{{ resourceLabel(resource) }}</TableCell>
                            <TableCell>
                                <div class="w-28">
                                    <Input v-model="prices[resource.id]" type="number" min="0" step="0.01" :aria-label="`${t('admin.stocks.externalBuyback.unitPrice')} ${resource.name}`" />
                                </div>
                                <p v-if="isPriceChanged(resource)" class="mt-1 text-xs text-muted-foreground">
                                    {{ t('admin.stocks.externalBuyback.minerPrice', { price: resource.buyPrice.toFixed(2) }) }}
                                </p>
                            </TableCell>
                            <TableCell>
                                <QuantityStepper :model-value="quantities[resource.id] ?? 0" @update:model-value="(value) => setQuantity(resource.id, value)" />
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>

            <div class="flex items-center justify-end gap-2 text-lg border-t pt-3">
                <span class="text-muted-foreground">{{ t('admin.stocks.externalBuyback.totalToPay') }}</span>
                <span class="font-medium">{{ totalToPay.toFixed(2) }} s</span>
            </div>

            <Button class="w-full" :disabled="isSubmitting || totalToPay <= 0" @click="submitExternalBuyback">
                {{ t('admin.stocks.externalBuyback.submit') }}
            </Button>
        </DialogScrollContent>
    </Dialog>
</template>
