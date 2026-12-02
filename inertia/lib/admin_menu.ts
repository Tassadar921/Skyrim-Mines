import type { Component } from 'vue';
import type { useI18n } from 'vue-i18n';
import type { urlFor } from '~/client';
import { BarChart2, Home, Users, Pickaxe, Package, HandCoins, History, Building2, Truck, Landmark, Boxes, Receipt, Settings, Wallet, CalendarDays, CalendarClock, Repeat } from '@lucide/vue';

type RouteName = Parameters<typeof urlFor>[0];

export type MenuItem = {
    title: string;
    route: RouteName;
    icon: Component;
    exact?: boolean;
};

/** Sections hidden from the "foreman" role (contremaître): resources, materials, buybacks history, balance history, castellanies. Undefined means every role with admin access sees it. */
type MenuItemDef = MenuItem & { hiddenForRoles?: string[] };

const FOREMAN_RESTRICTED = ['foreman'];
/** Owners only (role "admin"): hidden from auditors and foremen. */
const OWNERS_ONLY = ['foreman', 'auditor'];

/** `companyMode`: a farm has no materials section. */
export const getItems = (t: ReturnType<typeof useI18n>['t'], role: string | undefined, companyMode?: string): MenuItem[] => {
    const items: MenuItemDef[] = [
        { title: t('admin.layout.menu.dashboard'), route: 'admin.dashboard', icon: BarChart2, exact: true },
        { title: t('admin.layout.menu.agenda'), route: 'admin.agenda.index', icon: CalendarDays, hiddenForRoles: OWNERS_ONLY },
        { title: t('admin.layout.menu.users'), route: 'admin.users.index', icon: Users },
        { title: t('admin.layout.menu.organizations'), route: 'admin.organizations.index', icon: Building2 },
        { title: t('admin.layout.menu.resources'), route: 'admin.resources.index', icon: Pickaxe, hiddenForRoles: FOREMAN_RESTRICTED },
        { title: t('admin.layout.menu.materials'), route: 'admin.materials.index', icon: Package, hiddenForRoles: FOREMAN_RESTRICTED },
        { title: t('admin.layout.menu.stocks'), route: 'admin.stocks.index', icon: Boxes },
        { title: t('admin.layout.menu.barrelRentals'), route: 'admin.barrelRentals.index', icon: HandCoins },
        { title: t('admin.layout.menu.buybacks'), route: 'admin.buybacks.index', icon: History, hiddenForRoles: FOREMAN_RESTRICTED },
        { title: t('admin.layout.menu.expenses'), route: 'admin.expenses.index', icon: Receipt },
        { title: t('admin.layout.menu.balanceChanges'), route: 'admin.balanceChanges.index', icon: Wallet, hiddenForRoles: FOREMAN_RESTRICTED },
        { title: t('admin.layout.menu.ventes'), route: 'admin.ventes.index', icon: Truck },
        { title: t('admin.layout.menu.recurringOrders'), route: 'admin.recurringOrders.index', icon: Repeat },
        { title: t('admin.layout.menu.permanences'), route: 'admin.permanences.index', icon: CalendarClock },
        { title: t('admin.layout.menu.castellanies'), route: 'admin.castellanies.index', icon: Landmark, hiddenForRoles: FOREMAN_RESTRICTED },
    ];

    return items.filter((item) => !item.hiddenForRoles || !role || !item.hiddenForRoles.includes(role)).filter((item) => companyMode !== 'farm' || item.route !== 'admin.materials.index');
};

export const getFooterItems = (t: ReturnType<typeof useI18n>['t'], role: string | undefined): MenuItem[] => {
    const items: MenuItemDef[] = [
        { title: t('admin.layout.menu.siteSettings'), route: 'admin.siteSettings.index', icon: Settings, hiddenForRoles: FOREMAN_RESTRICTED },
        { title: t('admin.layout.menu.home'), route: 'home', icon: Home },
    ];

    return items.filter((item) => !item.hiddenForRoles || !role || !item.hiddenForRoles.includes(role));
};
