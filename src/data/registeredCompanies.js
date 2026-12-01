/**
 * Written commercial licensees of the open standard.
 * Keep empty until a written licence is published.
 */

/** @typedef {{ id: string, name: string }} RegisteredCompany */

export const REGISTERED_COMPANIES = Object.freeze(
  /** @type {readonly RegisteredCompany[]} */ ([])
)

export function countRegisteredCompanies() {
  return REGISTERED_COMPANIES.length
}

export const REGISTERED_COMPANIES_HOME = Object.freeze({
  title: 'Registered Companies',
  empty: '0 registered companies.',
  registerTitle: 'Register your company',
  registerBody: 'Apply to register your practice for organisation roles review.',
  registerCta: 'Register your company',
  registerHref: 'https://landscapearchive.com.au/organisations/register'
})
