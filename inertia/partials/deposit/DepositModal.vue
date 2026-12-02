<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { toast } from 'vue-sonner';
import { router } from '@inertiajs/vue3';
import { urlFor } from '~/client';
import { Dialog, DialogTrigger, DialogScrollContent, DialogHeader, DialogTitle } from '~/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '~/components/ui/table';
import { Button } from '~/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import QuantityStepper from '~/partials/stocks/QuantityStepper.vue';
import type { Data } from '@generated/data';
import { useCompanyMode } from '~/composables/use_company_mode';

/** `lockedQuantity`: part already bought back from the barrel, below which the deposit can't go (nor move or be deleted while > 0). */
type MyDeposit = { id: string; resourceId: string; quantity: number; createdAt: string; lockedQuantity: number };

const { t } = useI18n();
const { isMineMode } = useCompanyMode();

const props = defineProps<{
    resources: Data.Resource[];
    myDeposits: MyDeposit[];
}>();

const minerais = computed(() => props.resources.filter((r) => !isMineMode.value || r.type === 'minerai'));
const lingots = computed(() => props.resources.filter((r) => isMineMode.value && r.type === 'lingot'));

function buildQuantities(items: Data.Resource[]): Record<string, number> {
    return Object.fromEntries(items.map((item) => [item.id, 0]));
}

const open = ref(false);
const isSubmitting = ref(false);
const quantities = reactive<Record<string, number>>(buildQuantities(props.resources));

// Page reloads (after saving a recent deposit, or a buyback elsewhere refreshing the barrel) must not wipe what is
// being typed: only resources that appeared get a 0.
watch(
    () => props.resources,
    (value) => {
        for (const resource of value) {
            if (quantities[resource.id] === undefined) quantities[resource.id] = 0;
        }
    },
);

function setQuantity(id: string, value: number) {
    quantities[id] = value;
}

const EDIT_WINDOW_MS = 60 * 60 * 1000;

const resourceById = computed(() => new Map(props.resources.map((resource) => [resource.id, resource])));

function buildEdits(deposits: MyDeposit[]): Record<string, { resourceId: string; quantity: number }> {
    return Object.fromEntries(deposits.map((deposit) => [deposit.id, { resourceId: deposit.resourceId, quantity: deposit.quantity }]));
}

const edits = reactive<Record<string, { resourceId: string; quantity: number }>>(buildEdits(props.myDeposits));
const savingDepositId = ref<string | null>(null);

function isDirty(deposit: MyDeposit): boolean {
    const edit = edits[deposit.id];
    return !!edit && (edit.resourceId !== deposit.resourceId || edit.quantity !== deposit.quantity);
}

// After a reload, rows follow the server values again, except rows still being edited (saving one row must not
// throw away the pending changes of another); rows of deposits that disappeared are dropped.
watch(
    () => props.myDeposits,
    (value, previous) => {
        const previousById = new Map((previous ?? []).map((deposit) => [deposit.id, deposit]));
        for (const deposit of value) {
            const before = previousById.get(deposit.id);
            if (!edits[deposit.id] || !before || !isDirty(before)) edits[deposit.id] = { resourceId: deposit.resourceId, quantity: deposit.quantity };
        }
        for (const id of Object.keys(edits)) {
            if (!value.some((deposit) => deposit.id === id)) delete edits[id];
        }
    },
);

function isEditable(createdAt: string): boolean {
    return Date.now() - new Date(createdAt).getTime() < EDIT_WINDOW_MS;
}

function saveDeposit(deposit: MyDeposit) {
    const edit = edits[deposit.id];
    if (!edit) return;

    savingDepositId.value = deposit.id;
    router.patch(
        urlFor('deposits.update', { id: deposit.id }),
        { resourceId: edit.resourceId, quantity: edit.quantity },
        {
            preserveScroll: true,
            onError: (errors) => {
                toast.error(Object.values(errors)[0] ?? t('deposit.myDeposits.error'));
            },
            onFinish: () => {
                savingDepositId.value = null;
            },
        },
    );
}

function submitDeposit() {
    const items = props.resources.map((resource) => ({
        resourceId: resource.id,
        quantity: quantities[resource.id] ?? 0,
    }));

    isSubmitting.value = true;
    router.post(
        urlFor('deposits.store'),
        { items },
        {
            preserveScroll: true,
            onSuccess: () => {
                Object.assign(quantities, buildQuantities(props.resources));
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
            <Button>{{ t('deposit.trigger') }}</Button>
        </DialogTrigger>
        <DialogScrollContent class="max-w-2xl">
            <DialogHeader>
                <DialogTitle>{{ t('deposit.title') }}</DialogTitle>
            </DialogHeader>

            <Button class="w-full bg-green-600 text-white hover:bg-green-700" :disabled="isSubmitting" @click="submitDeposit">
                {{ t('deposit.submit') }}
            </Button>

            <div class="space-y-6">
                <div class="space-y-2">
                    <h3 v-if="isMineMode" class="text-sm font-medium text-muted-foreground">{{ t('admin.resources.types.minerai') }}</h3>
                    <div class="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{{ t('stocks.table.name') }}</TableHead>
                                    <TableHead>{{ t('deposit.quantity') }}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow v-for="resource in minerais" :key="resource.id">
                                    <TableCell class="text-sm font-medium">{{ resource.name }}</TableCell>
                                    <TableCell>
                                        <QuantityStepper :model-value="quantities[resource.id] ?? 0" @update:model-value="(value) => setQuantity(resource.id, value)" />
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </div>

                <div v-if="isMineMode" class="space-y-2">
                    <h3 class="text-sm font-medium text-muted-foreground">{{ t('admin.resources.types.lingot') }}</h3>
                    <div class="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{{ t('stocks.table.name') }}</TableHead>
                                    <TableHead>{{ t('deposit.quantity') }}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow v-for="resource in lingots" :key="resource.id">
                                    <TableCell class="text-sm font-medium">{{ resource.name }}</TableCell>
                                    <TableCell>
                                        <QuantityStepper :model-value="quantities[resource.id] ?? 0" @update:model-value="(value) => setQuantity(resource.id, value)" />
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>

            <Button class="w-full bg-green-600 text-white hover:bg-green-700" :disabled="isSubmitting" @click="submitDeposit">
                {{ t('deposit.submit') }}
            </Button>

            <div v-if="myDeposits.length" class="space-y-2 pt-4 border-t">
                <div>
                    <h3 class="text-sm font-medium text-muted-foreground">{{ t('deposit.myDeposits.title') }}</h3>
                    <p class="text-xs text-muted-foreground">{{ t('deposit.myDeposits.hint') }}</p>
                </div>
                <div class="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{{ t('deposit.myDeposits.resource') }}</TableHead>
                                <TableHead>{{ t('deposit.quantity') }}</TableHead>
                                <TableHead />
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow v-for="deposit in myDeposits" :key="deposit.id">
                                <TableCell class="min-w-40">
                                    <Select v-model="edits[deposit.id].resourceId" :disabled="!isEditable(deposit.createdAt) || deposit.lockedQuantity > 0">
                                        <SelectTrigger>
                                            <SelectValue>{{ resourceById.get(edits[deposit.id].resourceId)?.name }}</SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem v-for="resource in resources" :key="resource.id" :value="resource.id">
                                                {{ resource.name }}
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                                <TableCell>
                                    <QuantityStepper
                                        :model-value="edits[deposit.id].quantity"
                                        :min="deposit.lockedQuantity"
                                        :disabled="!isEditable(deposit.createdAt)"
                                        @update:model-value="(value) => (edits[deposit.id].quantity = value)"
                                    />
                                    <p v-if="deposit.lockedQuantity > 0" class="mt-1 text-xs text-muted-foreground" :title="t('deposit.myDeposits.lockedHint')">
                                        {{ t('deposit.myDeposits.locked', { quantity: deposit.lockedQuantity }) }}
                                    </p>
                                </TableCell>
                                <TableCell>
                                    <Button
                                        size="sm"
                                        :variant="edits[deposit.id].quantity === 0 ? 'destructive' : 'outline'"
                                        :disabled="!isEditable(deposit.createdAt) || !isDirty(deposit) || savingDepositId === deposit.id"
                                        @click="saveDeposit(deposit)"
                                    >
                                        {{ edits[deposit.id].quantity === 0 ? t('deposit.myDeposits.delete') : t('deposit.myDeposits.save') }}
                                    </Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </div>
        </DialogScrollContent>
    </Dialog>
</template>
