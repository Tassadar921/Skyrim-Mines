/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractResponse } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'event_stream': {
    methods: ["GET","HEAD"]
    pattern: '/__transmit/events'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'subscribe': {
    methods: ["POST"]
    pattern: '/__transmit/subscribe'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'unsubscribe': {
    methods: ["POST"]
    pattern: '/__transmit/unsubscribe'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/home_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/home_controller').default['index']>>>
    }
  }
  'tarifs': {
    methods: ["GET","HEAD"]
    pattern: '/tarifs'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/tarifs_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/tarifs_controller').default['index']>>>
    }
  }
  'stocks': {
    methods: ["GET","HEAD"]
    pattern: '/stocks'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/stocks_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/stocks_controller').default['index']>>>
    }
  }
  'permanences.attendance.store': {
    methods: ["POST"]
    pattern: '/permanences/:slotId/attendance'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { slotId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/permanence_attendances_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/permanence_attendances_controller').default['store']>>>
    }
  }
  'permanences.attendance.destroy': {
    methods: ["DELETE"]
    pattern: '/permanences/:slotId/attendance'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { slotId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/permanence_attendances_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/permanence_attendances_controller').default['destroy']>>>
    }
  }
  'organigramme': {
    methods: ["GET","HEAD"]
    pattern: '/organigramme'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/organigramme_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/organigramme_controller').default['index']>>>
    }
  }
  'deposits.store': {
    methods: ["POST"]
    pattern: '/deposits'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/deposits').createDepositValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/deposits').createDepositValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/deposits_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/deposits_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'deposits.update': {
    methods: ["PATCH"]
    pattern: '/deposits/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/deposits').updateDepositValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/deposits').updateDepositValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/deposits_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/deposits_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'buybacks.store': {
    methods: ["POST"]
    pattern: '/buybacks'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/buybacks').createBuybackValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/buybacks').createBuybackValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/buybacks_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/buybacks_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'organization.show': {
    methods: ["GET","HEAD"]
    pattern: '/organization'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['show']>>>
    }
  }
  'organization.members.store': {
    methods: ["POST"]
    pattern: '/organization/members'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/organization').storeOrganizationMemberValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/organization').storeOrganizationMemberValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['storeMember']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['storeMember']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'organization.members.destroy': {
    methods: ["DELETE"]
    pattern: '/organization/members/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['destroyMember']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['destroyMember']>>>
    }
  }
  'organization.members.updateRole': {
    methods: ["PATCH"]
    pattern: '/organization/members/:id/role'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/organization').updateOrganizationMemberRoleValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/organization').updateOrganizationMemberRoleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['updateMemberRole']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/organization_controller').default['updateMemberRole']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'login': {
    methods: ["GET","HEAD"]
    pattern: '/login'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'auth.discord.redirect': {
    methods: ["GET","HEAD"]
    pattern: '/auth/discord/redirect'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['discordRedirect']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['discordRedirect']>>>
    }
  }
  'auth.discord.callback': {
    methods: ["GET","HEAD"]
    pattern: '/auth/discord/callback'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['discordCallback']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['discordCallback']>>>
    }
  }
  'auth.logout': {
    methods: ["DELETE"]
    pattern: '/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/auth_controller').default['logout']>>>
    }
  }
  'admin.dashboard': {
    methods: ["GET","HEAD"]
    pattern: '/admin'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['index']>>>
    }
  }
  'admin.dashboard.castellanyTax.update': {
    methods: ["PUT"]
    pattern: '/admin/castellany-tax'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/castellany_tax').updateCastellanyTaxValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/castellany_tax').updateCastellanyTaxValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateCastellanyTax']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateCastellanyTax']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.dashboard.capitalSnapshot.store': {
    methods: ["POST"]
    pattern: '/admin/capital-snapshot'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/company_capital_snapshot').storeCompanyCapitalSnapshotValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/company_capital_snapshot').storeCompanyCapitalSnapshotValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['storeCapitalSnapshot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['storeCapitalSnapshot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/site-settings'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['index']>>>
    }
  }
  'admin.siteSettings.updateLogo': {
    methods: ["POST"]
    pattern: '/admin/site-settings/logo'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateLogoValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateLogoValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateLogo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateLogo']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.destroyLogo': {
    methods: ["DELETE"]
    pattern: '/admin/site-settings/logo'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['destroyLogo']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['destroyLogo']>>>
    }
  }
  'admin.siteSettings.updateLandingTitle': {
    methods: ["PUT"]
    pattern: '/admin/site-settings/landing-title'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateLandingTitleValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateLandingTitleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateLandingTitle']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateLandingTitle']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.updateSubtitle': {
    methods: ["PUT"]
    pattern: '/admin/site-settings/subtitle'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateSubtitleValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateSubtitleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateSubtitle']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateSubtitle']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.updateTaxSystem': {
    methods: ["PUT"]
    pattern: '/admin/site-settings/tax-system'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateTaxSystemValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateTaxSystemValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateTaxSystem']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateTaxSystem']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.updateCompanyMode': {
    methods: ["PUT"]
    pattern: '/admin/site-settings/company-mode'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateCompanyModeValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateCompanyModeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateCompanyMode']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateCompanyMode']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.siteSettings.updateWeekOneStart': {
    methods: ["PUT"]
    pattern: '/admin/site-settings/week-one-start'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/site_settings').updateWeekOneStartValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/site_settings').updateWeekOneStartValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateWeekOneStart']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/site_settings_controller').default['updateWeekOneStart']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.dashboard.taxBrackets.update': {
    methods: ["PUT"]
    pattern: '/admin/tax-brackets'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/tax_brackets').updateTaxBracketsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/tax_brackets').updateTaxBracketsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateTaxBrackets']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateTaxBrackets']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.dashboard.taxTiers.update': {
    methods: ["PUT"]
    pattern: '/admin/tax-tiers'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/tax_tiers').updateTaxTiersValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/tax_tiers').updateTaxTiersValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateTaxTiers']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/dashboard_controller').default['updateTaxTiers']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/users'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/users').indexUserValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/users/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['create']>>>
    }
  }
  'admin.users.store': {
    methods: ["POST"]
    pattern: '/admin/users'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/users').createUserValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/users').createUserValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/users/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['show']>>>
    }
  }
  'admin.users.update': {
    methods: ["PUT"]
    pattern: '/admin/users/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/users').updateUserValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/users').updateUserValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.updateBalance': {
    methods: ["PUT"]
    pattern: '/admin/users/:id/balance'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/users').updateUserBalanceValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/users').updateUserBalanceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['updateBalance']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['updateBalance']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.updateAvatar': {
    methods: ["POST"]
    pattern: '/admin/users/:id/avatar'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/users').updateUserAvatarValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/users').updateUserAvatarValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['updateAvatar']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['updateAvatar']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.users.destroyAvatar': {
    methods: ["DELETE"]
    pattern: '/admin/users/:id/avatar'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['destroyAvatar']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['destroyAvatar']>>>
    }
  }
  'admin.users.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/users/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/users_controller').default['destroy']>>>
    }
  }
  'admin.resources.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/resources'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/resources').indexResourceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.resources.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/resources/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['create']>>>
    }
  }
  'admin.resources.store': {
    methods: ["POST"]
    pattern: '/admin/resources'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/resources').createResourceValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/resources').createResourceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.resources.reorder': {
    methods: ["PATCH"]
    pattern: '/admin/resources/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/resources').reorderResourcesValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/resources').reorderResourcesValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['reorder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['reorder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.resources.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/resources/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['show']>>>
    }
  }
  'admin.resources.update': {
    methods: ["PUT"]
    pattern: '/admin/resources/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/resources').updateResourceValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/resources').updateResourceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.resources.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/resources/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resources_controller').default['destroy']>>>
    }
  }
  'admin.resources.recipe.edit': {
    methods: ["GET","HEAD"]
    pattern: '/admin/resources/:id/recipe'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resource_recipes_controller').default['edit']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resource_recipes_controller').default['edit']>>>
    }
  }
  'admin.resources.recipe.update': {
    methods: ["PUT"]
    pattern: '/admin/resources/:id/recipe'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/resource_recipes').updateResourceRecipeValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/resource_recipes').updateResourceRecipeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/resource_recipes_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/resource_recipes_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.materials.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/materials'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/materials').indexMaterialValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.materials.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/materials/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['create']>>>
    }
  }
  'admin.materials.store': {
    methods: ["POST"]
    pattern: '/admin/materials'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/materials').createMaterialValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/materials').createMaterialValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.materials.reorder': {
    methods: ["PATCH"]
    pattern: '/admin/materials/reorder'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/materials').reorderMaterialsValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/materials').reorderMaterialsValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['reorder']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['reorder']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.materials.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/materials/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['show']>>>
    }
  }
  'admin.materials.update': {
    methods: ["PUT"]
    pattern: '/admin/materials/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/materials').updateMaterialValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/materials').updateMaterialValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.materials.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/materials/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/materials_controller').default['destroy']>>>
    }
  }
  'admin.castellanies.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/castellanies'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/castellanies').indexCastellanyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.castellanies.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/castellanies/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['create']>>>
    }
  }
  'admin.castellanies.store': {
    methods: ["POST"]
    pattern: '/admin/castellanies'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/castellanies').createCastellanyValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/castellanies').createCastellanyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.castellanies.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/castellanies/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['show']>>>
    }
  }
  'admin.castellanies.update': {
    methods: ["PUT"]
    pattern: '/admin/castellanies/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/castellanies').updateCastellanyValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/castellanies').updateCastellanyValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.castellanies.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/castellanies/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/castellanies_controller').default['destroy']>>>
    }
  }
  'admin.stocks.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/stocks'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['index']>>>
    }
  }
  'admin.stocks.update': {
    methods: ["PATCH"]
    pattern: '/admin/stocks'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/stocks').updateStocksValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/stocks').updateStocksValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.stocks.barrel.update': {
    methods: ["PATCH"]
    pattern: '/admin/stocks/:resourceId/barrel'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/stocks').updateBarrelTotalValidator)>>
      paramsTuple: [ParamValue]
      params: { resourceId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/stocks').updateBarrelTotalValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['updateBarrelTotal']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['updateBarrelTotal']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.stocks.externalBuyback': {
    methods: ["POST"]
    pattern: '/admin/stocks/external-buyback'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/stocks').externalBuybackValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/stocks').externalBuybackValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['externalBuyback']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/stocks_controller').default['externalBuyback']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.buybacks.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/buybacks'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/buybacks').indexBuybackValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/buybacks_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/buybacks_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.expenses.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/expenses'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/company_expenses').indexCompanyExpenseValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.expenses.store': {
    methods: ["POST"]
    pattern: '/admin/expenses'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/company_expenses').storeCompanyExpenseValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/company_expenses').storeCompanyExpenseValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.expenses.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/expenses/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/company_expenses_controller').default['destroy']>>>
    }
  }
  'admin.balanceChanges.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/balance-history'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/balance_changes').indexBalanceChangeValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/balance_changes_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/balance_changes_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.balanceChanges.rollback': {
    methods: ["POST"]
    pattern: '/admin/balance-history/:id/rollback'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/balance_changes_controller').default['rollback']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/balance_changes_controller').default['rollback']>>>
    }
  }
  'admin.orderArchives.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/commandes/archiver'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/order_archives_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/order_archives_controller').default['create']>>>
    }
  }
  'admin.orderArchives.store': {
    methods: ["POST"]
    pattern: '/admin/commandes/archiver'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/order_archives').createOrderArchiveValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/order_archives').createOrderArchiveValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/order_archives_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/order_archives_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.recurringOrders.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/recurring-orders'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['index']>>>
    }
  }
  'admin.recurringOrders.store': {
    methods: ["POST"]
    pattern: '/admin/recurring-orders'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/recurring_orders').storeRecurringOrderValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/recurring_orders').storeRecurringOrderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.recurringOrders.update': {
    methods: ["PUT"]
    pattern: '/admin/recurring-orders/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/recurring_orders').storeRecurringOrderValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/recurring_orders').storeRecurringOrderValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.recurringOrders.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/recurring-orders/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/recurring_orders_controller').default['destroy']>>>
    }
  }
  'admin.permanences.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/permanences'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['index']>>>
    }
  }
  'admin.permanences.settings.recruiting': {
    methods: ["PUT"]
    pattern: '/admin/permanences/settings/recruiting'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/permanences').updateRecruitingValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/permanences').updateRecruitingValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateRecruiting']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateRecruiting']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.permanences.settings.buyback': {
    methods: ["PUT"]
    pattern: '/admin/permanences/settings/buyback'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/permanences').updateBuybackValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/permanences').updateBuybackValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateBuyback']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateBuyback']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.permanences.settings.slots.duration': {
    methods: ["PUT"]
    pattern: '/admin/permanences/settings/slots/:id/duration'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/permanences').updateSlotDurationValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/permanences').updateSlotDurationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateSlotDuration']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['updateSlotDuration']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.permanences.settings.slots.store': {
    methods: ["POST"]
    pattern: '/admin/permanences/settings/slots'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/permanences').storeSlotValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/permanences').storeSlotValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['storeSlot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['storeSlot']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.permanences.settings.slots.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/permanences/settings/slots/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['destroySlot']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/permanences_controller').default['destroySlot']>>>
    }
  }
  'admin.ventes.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/ventes'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/deliveries').indexDeliveryValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.ventes.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/ventes/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['destroy']>>>
    }
  }
  'admin.ventes.deductStock': {
    methods: ["PATCH"]
    pattern: '/admin/ventes/:id/deduct-stock'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['deductStock']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['deductStock']>>>
    }
  }
  'admin.ventes.markStockDeducted': {
    methods: ["PATCH"]
    pattern: '/admin/ventes/:id/mark-stock-deducted'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['markStockDeducted']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['markStockDeducted']>>>
    }
  }
  'admin.ventes.deductStockAll': {
    methods: ["POST"]
    pattern: '/admin/ventes/deduct-stock-all'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['deductStockAll']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/ventes_controller').default['deductStockAll']>>>
    }
  }
  'admin.barrel.update': {
    methods: ["PATCH"]
    pattern: '/admin/barrel'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/barrel').updateBarrelQuantityValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/barrel').updateBarrelQuantityValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/barrel-rentals'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/barrel_rentals').indexBarrelRentalValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.store': {
    methods: ["POST"]
    pattern: '/admin/barrel-rentals'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/barrel_rentals').storeBarrelRentalValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/barrel_rentals').storeBarrelRentalValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.map.update': {
    methods: ["POST"]
    pattern: '/admin/barrel-rentals/map'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/barrel_rentals').updateBarrelMapValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/barrel_rentals').updateBarrelMapValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['updateMap']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['updateMap']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.map.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/barrel-rentals/map'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroyMap']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroyMap']>>>
    }
  }
  'admin.barrelRentals.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/barrel-rentals/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['show']>>>
    }
  }
  'admin.barrelRentals.update': {
    methods: ["PUT"]
    pattern: '/admin/barrel-rentals/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/barrel_rentals').updateBarrelRentalValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/barrel_rentals').updateBarrelRentalValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/barrel-rentals/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroy']>>>
    }
  }
  'admin.barrelRentals.payments.store': {
    methods: ["POST"]
    pattern: '/admin/barrel-rentals/:id/payments'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/barrel_rental_payments').storeBarrelRentalPaymentValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/barrel_rental_payments').storeBarrelRentalPaymentValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['storePayment']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['storePayment']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.barrelRentals.payments.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/barrel-rentals/payments/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroyPayment']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/barrel_rentals_controller').default['destroyPayment']>>>
    }
  }
  'admin.agenda.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/agenda'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/agenda_events').indexAgendaEventValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.agenda.store': {
    methods: ["POST"]
    pattern: '/admin/agenda'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/agenda_events').storeAgendaEventValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/agenda_events').storeAgendaEventValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.agenda.update': {
    methods: ["PUT"]
    pattern: '/admin/agenda/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/agenda_events').storeAgendaEventValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/agenda_events').storeAgendaEventValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.agenda.assign': {
    methods: ["POST"]
    pattern: '/admin/agenda/:id/assign'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/agenda_events').assignAgendaEventValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/agenda_events').assignAgendaEventValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['assign']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['assign']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.agenda.release': {
    methods: ["POST"]
    pattern: '/admin/agenda/:id/release'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/agenda_events').releaseAgendaEventValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/agenda_events').releaseAgendaEventValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['release']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['release']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.agenda.occurrences.cancel': {
    methods: ["POST"]
    pattern: '/admin/agenda/:id/occurrences/cancel'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['cancelOccurrence']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['cancelOccurrence']>>>
    }
  }
  'admin.agenda.occurrences.restore': {
    methods: ["POST"]
    pattern: '/admin/agenda/:id/occurrences/restore'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['restoreOccurrence']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['restoreOccurrence']>>>
    }
  }
  'admin.agenda.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/agenda/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/agenda_controller').default['destroy']>>>
    }
  }
  'admin.organizations.index': {
    methods: ["GET","HEAD"]
    pattern: '/admin/organizations'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: ExtractQueryForGet<InferInput<(typeof import('#validators/admin/organizations').indexOrganizationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['index']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.create': {
    methods: ["GET","HEAD"]
    pattern: '/admin/organizations/create'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['create']>>>
    }
  }
  'admin.organizations.store': {
    methods: ["POST"]
    pattern: '/admin/organizations'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/organizations').createOrganizationValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/organizations').createOrganizationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.show': {
    methods: ["GET","HEAD"]
    pattern: '/admin/organizations/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['show']>>>
    }
  }
  'admin.organizations.update': {
    methods: ["PUT"]
    pattern: '/admin/organizations/:id'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/organizations').updateOrganizationValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/organizations').updateOrganizationValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['update']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/organizations/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroy']>>>
    }
  }
  'admin.organizations.members.store': {
    methods: ["POST"]
    pattern: '/admin/organizations/:id/members'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/organizations').storeOrganizationMemberValidator)>>
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/organizations').storeOrganizationMemberValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['storeMember']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['storeMember']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.members.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/organizations/:id/members/:memberId'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; memberId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroyMember']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroyMember']>>>
    }
  }
  'admin.organizations.members.updateRole': {
    methods: ["PATCH"]
    pattern: '/admin/organizations/:id/members/:memberId/role'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/organizations').updateOrganizationMemberRoleValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; memberId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/organizations').updateOrganizationMemberRoleValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['updateMemberRole']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['updateMemberRole']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.resourcePrices.update': {
    methods: ["PUT"]
    pattern: '/admin/organizations/:id/resource-prices/:resourceId'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/admin/organization_resource_prices').upsertOrganizationResourcePriceValidator)>>
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; resourceId: ParamValue }
      query: ExtractQuery<InferInput<(typeof import('#validators/admin/organization_resource_prices').upsertOrganizationResourcePriceValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['updateResourcePrice']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['updateResourcePrice']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'admin.organizations.resourcePrices.destroy': {
    methods: ["DELETE"]
    pattern: '/admin/organizations/:id/resource-prices/:resourceId'
    types: {
      body: {}
      paramsTuple: [ParamValue, ParamValue]
      params: { id: ParamValue; resourceId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroyResourcePrice']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/admin/organizations_controller').default['destroyResourcePrice']>>>
    }
  }
}
