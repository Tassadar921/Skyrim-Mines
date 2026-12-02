<script setup lang="ts">
import AdminLayout from '~/layouts/admin.vue';
import { useAdminLayout } from '~/composables/use_admin_layout';
import { useAuth } from '~/composables/use_auth';
import { useI18n } from 'vue-i18n';
import { ref } from 'vue';
import { router, useForm, usePage } from '@inertiajs/vue3';
import { urlFor } from '~/client';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import { DatePicker } from '~/components/ui/date-picker';
import { formatCalendarDate } from '~/lib/date_format';
import type { AcceptableValue } from 'reka-ui';
import type { Data } from '@generated/data';

defineOptions({ layout: AdminLayout });
const { t } = useI18n();
const { isAdmin } = useAuth();
const page = usePage<Data.SharedProps>();

const { pageTitle } = useAdminLayout();
pageTitle.value = t('admin.siteSettings.title');

type CompanyMode = 'mine' | 'farm' | 'charcoal' | 'lumber';

const props = defineProps<{
    taxSystem: 'flat' | 'progressive' | 'progressive_full';
    weekOneStart: string | null;
    defaultWeekOneStart: string;
}>();

const COMPANY_MODES: CompanyMode[] = ['mine', 'farm', 'charcoal', 'lumber'];

// Changes what the workers are called everywhere ("mineurs", "fermiers"…); saved right away.
const companyModeValue = ref<CompanyMode>((page.props.companyMode as CompanyMode | undefined) ?? 'mine');
const isSubmittingCompanyMode = ref(false);

function onCompanyModeChange(value: AcceptableValue) {
    companyModeValue.value = value as CompanyMode;
    isSubmittingCompanyMode.value = true;
    router.put(urlFor('admin.siteSettings.updateCompanyMode'), { companyMode: companyModeValue.value }, { preserveScroll: true, onFinish: () => (isSubmittingCompanyMode.value = false) });
}

const taxSystemValue = ref(props.taxSystem);
const isSubmittingTaxSystem = ref(false);

function onTaxSystemChange(value: AcceptableValue) {
    taxSystemValue.value = value as 'flat' | 'progressive' | 'progressive_full';
    isSubmittingTaxSystem.value = true;
    router.put(urlFor('admin.siteSettings.updateTaxSystem'), { taxSystem: taxSystemValue.value }, { preserveScroll: true, onFinish: () => (isSubmittingTaxSystem.value = false) });
}

const logoInputRef = ref<HTMLInputElement | null>(null);
const logoForm = useForm<{ logo: File | null }>({ logo: null });
const isRemovingLogo = ref(false);

function onLogoChange(event: Event) {
    const target = event.target as HTMLInputElement;
    logoForm.logo = target.files?.[0] ?? null;
    if (!logoForm.logo) return;

    logoForm.post(urlFor('admin.siteSettings.updateLogo'), {
        preserveScroll: true,
        onFinish: () => {
            logoForm.reset();
            if (logoInputRef.value) logoInputRef.value.value = '';
        },
    });
}

function removeLogo() {
    isRemovingLogo.value = true;
    router.delete(urlFor('admin.siteSettings.destroyLogo'), { preserveScroll: true, onFinish: () => (isRemovingLogo.value = false) });
}

const landingTitleInput = ref(page.props.landingTitle ?? '');
const isSubmittingLandingTitle = ref(false);

function submitLandingTitle() {
    isSubmittingLandingTitle.value = true;
    router.put(urlFor('admin.siteSettings.updateLandingTitle'), { landingTitle: landingTitleInput.value }, { preserveScroll: true, onFinish: () => (isSubmittingLandingTitle.value = false) });
}

const subtitleInput = ref(page.props.subtitle ?? '');
const isSubmittingSubtitle = ref(false);

function submitSubtitle() {
    isSubmittingSubtitle.value = true;
    router.put(urlFor('admin.siteSettings.updateSubtitle'), { subtitle: subtitleInput.value }, { preserveScroll: true, onFinish: () => (isSubmittingSubtitle.value = false) });
}

const weekOneStartInput = ref(props.weekOneStart ?? props.defaultWeekOneStart);
const isSubmittingWeekOneStart = ref(false);

function submitWeekOneStart() {
    isSubmittingWeekOneStart.value = true;
    router.put(urlFor('admin.siteSettings.updateWeekOneStart'), { weekOneStart: weekOneStartInput.value }, { preserveScroll: true, onFinish: () => (isSubmittingWeekOneStart.value = false) });
}

function resetWeekOneStart() {
    weekOneStartInput.value = props.defaultWeekOneStart;
    isSubmittingWeekOneStart.value = true;
    router.put(urlFor('admin.siteSettings.updateWeekOneStart'), { weekOneStart: '' }, { preserveScroll: true, onFinish: () => (isSubmittingWeekOneStart.value = false) });
}
</script>

<template>
    <div class="space-y-4 max-w-2xl">
        <p class="text-sm text-muted-foreground">{{ t('admin.siteSettings.description') }}</p>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.logo.title') }}</div>
            <div class="flex items-center gap-4">
                <img :src="page.props.logoUrl" alt="Logo" class="size-16 rounded border bg-muted/30 object-contain p-1" />
                <div v-if="isAdmin" class="space-y-1">
                    <div class="flex gap-2">
                        <Button variant="outline" size="sm" type="button" :loading="logoForm.processing" :disabled="logoForm.processing" @click="logoInputRef?.click()">
                            {{ t('admin.siteSettings.logo.upload') }}
                        </Button>
                        <Button variant="ghost" size="sm" type="button" :loading="isRemovingLogo" :disabled="isRemovingLogo" @click="removeLogo">
                            {{ t('admin.siteSettings.logo.reset') }}
                        </Button>
                    </div>
                    <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.logo.hint') }}</p>
                    <p v-if="logoForm.errors.logo" class="text-xs text-destructive">{{ logoForm.errors.logo }}</p>
                    <input ref="logoInputRef" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="hidden" @change="onLogoChange" />
                </div>
            </div>
        </div>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.landingTitle.title') }}</div>
            <Input v-model="landingTitleInput" :label="t('admin.siteSettings.landingTitle.field')" maxlength="100" :readonly="!isAdmin" />
            <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.landingTitle.hint', { default: t('home.title') }) }}</p>
            <Button v-if="isAdmin" size="sm" :loading="isSubmittingLandingTitle" :disabled="isSubmittingLandingTitle" @click="submitLandingTitle">
                {{ t('admin.siteSettings.landingTitle.save') }}
            </Button>
        </div>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.subtitle.title') }}</div>
            <Input v-model="subtitleInput" :label="t('admin.siteSettings.subtitle.field')" maxlength="255" :readonly="!isAdmin" />
            <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.subtitle.hint') }}</p>
            <Button v-if="isAdmin" size="sm" :loading="isSubmittingSubtitle" :disabled="isSubmittingSubtitle" @click="submitSubtitle">
                {{ t('admin.siteSettings.subtitle.save') }}
            </Button>
        </div>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.companyMode.title') }}</div>
            <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.companyMode.hint') }}</p>
            <Select :model-value="companyModeValue" :disabled="!isAdmin || isSubmittingCompanyMode" @update:model-value="onCompanyModeChange">
                <SelectTrigger class="max-w-xs">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="mode in COMPANY_MODES" :key="mode" :value="mode">{{ t(`admin.siteSettings.companyMode.modes.${mode}`) }}</SelectItem>
                </SelectContent>
            </Select>
        </div>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.taxSystem.title') }}</div>
            <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.taxSystem.hint') }}</p>
            <Select :model-value="taxSystemValue" :disabled="!isAdmin || isSubmittingTaxSystem" @update:model-value="onTaxSystemChange">
                <SelectTrigger class="max-w-xs">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="flat">{{ t('admin.siteSettings.taxSystem.flat') }}</SelectItem>
                    <SelectItem value="progressive">{{ t('admin.siteSettings.taxSystem.progressive') }}</SelectItem>
                    <SelectItem value="progressive_full">{{ t('admin.siteSettings.taxSystem.progressiveFull') }}</SelectItem>
                </SelectContent>
            </Select>
        </div>

        <div class="rounded-md border p-5 space-y-4">
            <div class="text-sm font-medium">{{ t('admin.siteSettings.weekOneStart.title') }}</div>
            <p class="text-xs text-muted-foreground">{{ t('admin.siteSettings.weekOneStart.hint', { date: formatCalendarDate(defaultWeekOneStart) }) }}</p>
            <DatePicker v-model="weekOneStartInput" :min="defaultWeekOneStart" :disabled="!isAdmin" :placeholder="t('admin.siteSettings.weekOneStart.field')" class="max-w-xs" />
            <div v-if="isAdmin" class="flex gap-2">
                <Button size="sm" :loading="isSubmittingWeekOneStart" :disabled="isSubmittingWeekOneStart" @click="submitWeekOneStart">
                    {{ t('admin.siteSettings.weekOneStart.save') }}
                </Button>
                <Button variant="outline" size="sm" :disabled="isSubmittingWeekOneStart" @click="resetWeekOneStart">
                    {{ t('admin.siteSettings.weekOneStart.reset') }}
                </Button>
            </div>
        </div>
    </div>
</template>
