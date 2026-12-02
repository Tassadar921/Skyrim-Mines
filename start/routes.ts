import router from '@adonisjs/core/services/router';
import transmit from '@adonisjs/transmit/services/main';
import { middleware } from '#start/kernel';
import { controllers } from '#generated/controllers';
import { discordAuthThrottle } from '#start/limiter';
import UserRoleEnum from '#types/enum/user_role_enum';
import OrganizationRoleEnum from '#types/enum/organization_role_enum';

transmit.registerRoutes((route) => {
    if (route.getPattern() === '__transmit/events') {
        route.middleware(middleware.auth());
    }
});

// Owners' agenda changes are pushed to the other owners only (same audience as the /admin/agenda routes).
transmit.authorize('agenda', (ctx) => ctx.auth.user?.role === UserRoleEnum.ADMIN);
// Who will attend today's permanence: owners and foremen, who see it on the landing page.
transmit.authorize('permanences', (ctx) => ctx.auth.user?.role === UserRoleEnum.ADMIN || ctx.auth.user?.role === UserRoleEnum.FOREMAN);

router.get('/', [controllers.Home, 'index']).as('home').use(middleware.auth());
router.get('/tarifs', [controllers.Tarifs, 'index']).as('tarifs').use(middleware.auth());
const companyOnly = middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.AUDITOR, UserRoleEnum.STAFF] });
router.get('/stocks', [controllers.Stocks, 'index']).as('stocks').use(middleware.auth()).use(companyOnly);
const permanenceStaff = middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.FOREMAN] });
router.post('/permanences/:slotId/attendance', [controllers.PermanenceAttendances, 'store']).as('permanences.attendance.store').use(middleware.auth()).use(permanenceStaff);
router.delete('/permanences/:slotId/attendance', [controllers.PermanenceAttendances, 'destroy']).as('permanences.attendance.destroy').use(middleware.auth()).use(permanenceStaff);
router.get('/organigramme', [controllers.Organigramme, 'index']).as('organigramme').use(middleware.auth());
router.post('/deposits', [controllers.Deposits, 'store']).as('deposits.store').use(middleware.auth());
router.patch('/deposits/:id', [controllers.Deposits, 'update']).as('deposits.update').use(middleware.auth());
router
    .post('/buybacks', [controllers.Buybacks, 'store'])
    .as('buybacks.store')
    .use(middleware.auth())
    .use(middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.FOREMAN] }));

const organizationManage = middleware.organization({ roles: [OrganizationRoleEnum.OWNER, OrganizationRoleEnum.ADMIN] });
const organizationOwnerOnly = middleware.organization({ roles: [OrganizationRoleEnum.OWNER] });

router.get('/organization', [controllers.Organization, 'show']).as('organization.show').use(middleware.auth()).use(organizationManage);
router.post('/organization/members', [controllers.Organization, 'storeMember']).as('organization.members.store').use(middleware.auth()).use(organizationManage);
router.delete('/organization/members/:id', [controllers.Organization, 'destroyMember']).as('organization.members.destroy').use(middleware.auth()).use(organizationManage);
router.patch('/organization/members/:id/role', [controllers.Organization, 'updateMemberRole']).as('organization.members.updateRole').use(middleware.auth()).use(organizationOwnerOnly);

router.on('/login').renderInertia('auth/login', {}).as('login').use(middleware.guest());
router.get('/auth/discord/redirect', [controllers.Auth, 'discordRedirect']).as('auth.discord.redirect').use(middleware.guest()).use(discordAuthThrottle);
router.get('/auth/discord/callback', [controllers.Auth, 'discordCallback']).as('auth.discord.callback').use(discordAuthThrottle);
router.delete('/logout', [controllers.Auth, 'logout']).as('auth.logout').use(middleware.auth());

// Read-only sections the new "foreman" role (contremaître) does NOT get: resources, materials,
// castellanies, buybacks history, site settings.
const readOnly = middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.AUDITOR] });

// Sections the foreman DOES get, with full read/write access (same level as admin) — dashboard,
// users, organizations, stocks, barrel rentals, expenses, ventes.
const foremanAccess = middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.AUDITOR, UserRoleEnum.FOREMAN] });
const foremanManage = middleware.admin({ roles: [UserRoleEnum.ADMIN, UserRoleEnum.FOREMAN] });
const adminOnly = middleware.admin({ roles: [UserRoleEnum.ADMIN] });

router
    .group((): void => {
        router.get('/', [controllers.admin.Dashboard, 'index']).as('admin.dashboard').use(foremanAccess);
        router.put('/castellany-tax', [controllers.admin.Dashboard, 'updateCastellanyTax']).as('admin.dashboard.castellanyTax.update').use(foremanManage);
        router.post('/capital-snapshot', [controllers.admin.Dashboard, 'storeCapitalSnapshot']).as('admin.dashboard.capitalSnapshot.store').use(foremanManage);

        router.get('/site-settings', [controllers.admin.SiteSettings, 'index']).as('admin.siteSettings.index').use(readOnly);
        router.post('/site-settings/logo', [controllers.admin.SiteSettings, 'updateLogo']).as('admin.siteSettings.updateLogo').use(middleware.admin());
        router.delete('/site-settings/logo', [controllers.admin.SiteSettings, 'destroyLogo']).as('admin.siteSettings.destroyLogo').use(middleware.admin());
        router.put('/site-settings/landing-title', [controllers.admin.SiteSettings, 'updateLandingTitle']).as('admin.siteSettings.updateLandingTitle').use(middleware.admin());
        router.put('/site-settings/subtitle', [controllers.admin.SiteSettings, 'updateSubtitle']).as('admin.siteSettings.updateSubtitle').use(middleware.admin());
        router.put('/site-settings/tax-system', [controllers.admin.SiteSettings, 'updateTaxSystem']).as('admin.siteSettings.updateTaxSystem').use(middleware.admin());
        router.put('/site-settings/company-mode', [controllers.admin.SiteSettings, 'updateCompanyMode']).as('admin.siteSettings.updateCompanyMode').use(middleware.admin());
        router.put('/site-settings/week-one-start', [controllers.admin.SiteSettings, 'updateWeekOneStart']).as('admin.siteSettings.updateWeekOneStart').use(middleware.admin());

        router.put('/tax-brackets', [controllers.admin.Dashboard, 'updateTaxBrackets']).as('admin.dashboard.taxBrackets.update').use(foremanManage);
        router.put('/tax-tiers', [controllers.admin.Dashboard, 'updateTaxTiers']).as('admin.dashboard.taxTiers.update').use(foremanManage);

        router.get('/users', [controllers.admin.Users, 'index']).as('admin.users.index').use(foremanAccess);
        router.get('/users/create', [controllers.admin.Users, 'create']).as('admin.users.create').use(foremanManage);
        router.post('/users', [controllers.admin.Users, 'store']).as('admin.users.store').use(foremanManage);
        router.get('/users/:id', [controllers.admin.Users, 'show']).as('admin.users.show').use(foremanAccess);
        router.put('/users/:id', [controllers.admin.Users, 'update']).as('admin.users.update').use(foremanManage);
        router.put('/users/:id/balance', [controllers.admin.Users, 'updateBalance']).as('admin.users.updateBalance').use(foremanManage);
        router.post('/users/:id/avatar', [controllers.admin.Users, 'updateAvatar']).as('admin.users.updateAvatar').use(foremanManage);
        router.delete('/users/:id/avatar', [controllers.admin.Users, 'destroyAvatar']).as('admin.users.destroyAvatar').use(foremanManage);
        router.delete('/users/:id', [controllers.admin.Users, 'destroy']).as('admin.users.destroy').use(foremanManage);

        router.get('/resources', [controllers.admin.Resources, 'index']).as('admin.resources.index').use(readOnly);
        router.get('/resources/create', [controllers.admin.Resources, 'create']).as('admin.resources.create').use(middleware.admin());
        router.post('/resources', [controllers.admin.Resources, 'store']).as('admin.resources.store').use(middleware.admin());
        router.patch('/resources/reorder', [controllers.admin.Resources, 'reorder']).as('admin.resources.reorder').use(middleware.admin());
        router.get('/resources/:id', [controllers.admin.Resources, 'show']).as('admin.resources.show').use(readOnly);
        router.put('/resources/:id', [controllers.admin.Resources, 'update']).as('admin.resources.update').use(middleware.admin());
        router.delete('/resources/:id', [controllers.admin.Resources, 'destroy']).as('admin.resources.destroy').use(middleware.admin());

        router.get('/resources/:id/recipe', [controllers.admin.ResourceRecipes, 'edit']).as('admin.resources.recipe.edit').use(readOnly);
        router.put('/resources/:id/recipe', [controllers.admin.ResourceRecipes, 'update']).as('admin.resources.recipe.update').use(middleware.admin());

        router.get('/materials', [controllers.admin.Materials, 'index']).as('admin.materials.index').use(readOnly);
        router.get('/materials/create', [controllers.admin.Materials, 'create']).as('admin.materials.create').use(middleware.admin());
        router.post('/materials', [controllers.admin.Materials, 'store']).as('admin.materials.store').use(middleware.admin());
        router.patch('/materials/reorder', [controllers.admin.Materials, 'reorder']).as('admin.materials.reorder').use(middleware.admin());
        router.get('/materials/:id', [controllers.admin.Materials, 'show']).as('admin.materials.show').use(readOnly);
        router.put('/materials/:id', [controllers.admin.Materials, 'update']).as('admin.materials.update').use(middleware.admin());
        router.delete('/materials/:id', [controllers.admin.Materials, 'destroy']).as('admin.materials.destroy').use(middleware.admin());

        router.get('/castellanies', [controllers.admin.Castellanies, 'index']).as('admin.castellanies.index').use(readOnly);
        router.get('/castellanies/create', [controllers.admin.Castellanies, 'create']).as('admin.castellanies.create').use(middleware.admin());
        router.post('/castellanies', [controllers.admin.Castellanies, 'store']).as('admin.castellanies.store').use(middleware.admin());
        router.get('/castellanies/:id', [controllers.admin.Castellanies, 'show']).as('admin.castellanies.show').use(readOnly);
        router.put('/castellanies/:id', [controllers.admin.Castellanies, 'update']).as('admin.castellanies.update').use(middleware.admin());
        router.delete('/castellanies/:id', [controllers.admin.Castellanies, 'destroy']).as('admin.castellanies.destroy').use(middleware.admin());

        router.get('/stocks', [controllers.admin.Stocks, 'index']).as('admin.stocks.index').use(foremanAccess);
        router.patch('/stocks', [controllers.admin.Stocks, 'update']).as('admin.stocks.update').use(foremanManage);
        router.patch('/stocks/:resourceId/barrel', [controllers.admin.Stocks, 'updateBarrelTotal']).as('admin.stocks.barrel.update').use(foremanManage);
        router.post('/stocks/external-buyback', [controllers.admin.Stocks, 'externalBuyback']).as('admin.stocks.externalBuyback').use(foremanManage);

        router.get('/buybacks', [controllers.admin.Buybacks, 'index']).as('admin.buybacks.index').use(readOnly);

        router.get('/expenses', [controllers.admin.CompanyExpenses, 'index']).as('admin.expenses.index').use(foremanAccess);
        router.post('/expenses', [controllers.admin.CompanyExpenses, 'store']).as('admin.expenses.store').use(foremanManage);
        router.delete('/expenses/:id', [controllers.admin.CompanyExpenses, 'destroy']).as('admin.expenses.destroy').use(foremanManage);

        router.get('/balance-history', [controllers.admin.BalanceChanges, 'index']).as('admin.balanceChanges.index').use(readOnly);
        router.post('/balance-history/:id/rollback', [controllers.admin.BalanceChanges, 'rollback']).as('admin.balanceChanges.rollback').use(adminOnly);

        router.get('/commandes/archiver', [controllers.admin.OrderArchives, 'create']).as('admin.orderArchives.create').use(foremanManage);
        router.post('/commandes/archiver', [controllers.admin.OrderArchives, 'store']).as('admin.orderArchives.store').use(foremanManage);

        router.get('/recurring-orders', [controllers.admin.RecurringOrders, 'index']).as('admin.recurringOrders.index').use(foremanAccess);
        router.post('/recurring-orders', [controllers.admin.RecurringOrders, 'store']).as('admin.recurringOrders.store').use(foremanManage);
        router.put('/recurring-orders/:id', [controllers.admin.RecurringOrders, 'update']).as('admin.recurringOrders.update').use(foremanManage);
        router.delete('/recurring-orders/:id', [controllers.admin.RecurringOrders, 'destroy']).as('admin.recurringOrders.destroy').use(foremanManage);

        router.get('/permanences', [controllers.admin.Permanences, 'index']).as('admin.permanences.index').use(foremanAccess);
        // Permanences settings: owners only.
        router.put('/permanences/settings/recruiting', [controllers.admin.Permanences, 'updateRecruiting']).as('admin.permanences.settings.recruiting').use(adminOnly);
        router.put('/permanences/settings/buyback', [controllers.admin.Permanences, 'updateBuyback']).as('admin.permanences.settings.buyback').use(adminOnly);
        router.put('/permanences/settings/slots/:id/duration', [controllers.admin.Permanences, 'updateSlotDuration']).as('admin.permanences.settings.slots.duration').use(adminOnly);
        router.post('/permanences/settings/slots', [controllers.admin.Permanences, 'storeSlot']).as('admin.permanences.settings.slots.store').use(adminOnly);
        router.delete('/permanences/settings/slots/:id', [controllers.admin.Permanences, 'destroySlot']).as('admin.permanences.settings.slots.destroy').use(adminOnly);

        router.get('/ventes', [controllers.admin.Ventes, 'index']).as('admin.ventes.index').use(foremanAccess);
        // Former URL of the sales page, kept so existing bookmarks still work.
        router.get('/livraisons', ({ response }) => response.redirect().toRoute('admin.ventes.index')).use(foremanAccess);
        router.delete('/ventes/:id', [controllers.admin.Ventes, 'destroy']).as('admin.ventes.destroy').use(foremanManage);
        router.patch('/ventes/:id/deduct-stock', [controllers.admin.Ventes, 'deductStock']).as('admin.ventes.deductStock').use(foremanManage);
        router.patch('/ventes/:id/mark-stock-deducted', [controllers.admin.Ventes, 'markStockDeducted']).as('admin.ventes.markStockDeducted').use(foremanManage);
        router.post('/ventes/deduct-stock-all', [controllers.admin.Ventes, 'deductStockAll']).as('admin.ventes.deductStockAll').use(foremanManage);

        router.patch('/barrel', [controllers.admin.Barrel, 'update']).as('admin.barrel.update').use(middleware.admin());

        router.get('/barrel-rentals', [controllers.admin.BarrelRentals, 'index']).as('admin.barrelRentals.index').use(foremanAccess);
        router.post('/barrel-rentals', [controllers.admin.BarrelRentals, 'store']).as('admin.barrelRentals.store').use(foremanManage);
        // Mine map with the numbered barrels; registered before the "/:id" routes so "map" is not taken for an id.
        router.post('/barrel-rentals/map', [controllers.admin.BarrelRentals, 'updateMap']).as('admin.barrelRentals.map.update').use(foremanManage);
        router.delete('/barrel-rentals/map', [controllers.admin.BarrelRentals, 'destroyMap']).as('admin.barrelRentals.map.destroy').use(foremanManage);
        router.get('/barrel-rentals/:id', [controllers.admin.BarrelRentals, 'show']).as('admin.barrelRentals.show').use(foremanAccess);
        router.put('/barrel-rentals/:id', [controllers.admin.BarrelRentals, 'update']).as('admin.barrelRentals.update').use(foremanManage);
        router.delete('/barrel-rentals/:id', [controllers.admin.BarrelRentals, 'destroy']).as('admin.barrelRentals.destroy').use(foremanManage);
        router.post('/barrel-rentals/:id/payments', [controllers.admin.BarrelRentals, 'storePayment']).as('admin.barrelRentals.payments.store').use(foremanManage);
        router.delete('/barrel-rentals/payments/:id', [controllers.admin.BarrelRentals, 'destroyPayment']).as('admin.barrelRentals.payments.destroy').use(foremanManage);

        // Owners' agenda: neither auditors nor foremen get it.
        router.get('/agenda', [controllers.admin.Agenda, 'index']).as('admin.agenda.index').use(adminOnly);
        router.post('/agenda', [controllers.admin.Agenda, 'store']).as('admin.agenda.store').use(adminOnly);
        router.put('/agenda/:id', [controllers.admin.Agenda, 'update']).as('admin.agenda.update').use(adminOnly);
        router.post('/agenda/:id/assign', [controllers.admin.Agenda, 'assign']).as('admin.agenda.assign').use(adminOnly);
        router.post('/agenda/:id/release', [controllers.admin.Agenda, 'release']).as('admin.agenda.release').use(adminOnly);
        router.post('/agenda/:id/occurrences/cancel', [controllers.admin.Agenda, 'cancelOccurrence']).as('admin.agenda.occurrences.cancel').use(adminOnly);
        router.post('/agenda/:id/occurrences/restore', [controllers.admin.Agenda, 'restoreOccurrence']).as('admin.agenda.occurrences.restore').use(adminOnly);
        router.delete('/agenda/:id', [controllers.admin.Agenda, 'destroy']).as('admin.agenda.destroy').use(adminOnly);

        router.get('/organizations', [controllers.admin.Organizations, 'index']).as('admin.organizations.index').use(foremanAccess);
        router.get('/organizations/create', [controllers.admin.Organizations, 'create']).as('admin.organizations.create').use(foremanManage);
        router.post('/organizations', [controllers.admin.Organizations, 'store']).as('admin.organizations.store').use(foremanManage);
        router.get('/organizations/:id', [controllers.admin.Organizations, 'show']).as('admin.organizations.show').use(foremanAccess);
        router.put('/organizations/:id', [controllers.admin.Organizations, 'update']).as('admin.organizations.update').use(foremanManage);
        router.delete('/organizations/:id', [controllers.admin.Organizations, 'destroy']).as('admin.organizations.destroy').use(foremanManage);
        router.post('/organizations/:id/members', [controllers.admin.Organizations, 'storeMember']).as('admin.organizations.members.store').use(foremanManage);
        router.delete('/organizations/:id/members/:memberId', [controllers.admin.Organizations, 'destroyMember']).as('admin.organizations.members.destroy').use(foremanManage);
        router.patch('/organizations/:id/members/:memberId/role', [controllers.admin.Organizations, 'updateMemberRole']).as('admin.organizations.members.updateRole').use(foremanManage);
        router.put('/organizations/:id/resource-prices/:resourceId', [controllers.admin.Organizations, 'updateResourcePrice']).as('admin.organizations.resourcePrices.update').use(foremanManage);
        router.delete('/organizations/:id/resource-prices/:resourceId', [controllers.admin.Organizations, 'destroyResourcePrice']).as('admin.organizations.resourcePrices.destroy').use(foremanManage);
    })
    .prefix('/admin')
    .use(middleware.auth());
