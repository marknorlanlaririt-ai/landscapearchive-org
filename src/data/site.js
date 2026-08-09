// Canonical identity for the international Foundation site.

/** Apex origin — the international home of the Foundation + open standard. */
export const SITE_ORIGIN = 'https://landscapearchive.org'

/** Commercial Archive site (separate .com.au apex) — cross-site handoffs. */
export const ARCHIVE_ORIGIN = 'https://landscapearchive.com.au'

/** Canonical international schema portal (Cloudflare Pages custom domain). */
export const SCHEMA_PORTAL_URL = 'https://schema.landscapearchive.org'

export const FOUNDATION_DISPLAY_NAME = 'The Landscape Archive Foundation'
export const FOUNDATION_SHORT_NAME = 'The Foundation'

/**
 * The Landscape Vault — passive IP holding company (custodian / licensor of the
 * software, databases, APIs, and trademarks). It stewards and powers The
 * Landscape Archive Foundation until the Foundation incorporates. It does NOT
 * sign customer contracts or process subscriptions.
 *
 * Public site https://landscapevault.com is being registered and is NOT live
 * yet. Do not ship a dead public link: while `VAULT_PUBLIC_SITE_LIVE` is false,
 * `resolveVaultHref()` returns the on-site fallback and the name should render
 * as plain text where inline linking is not possible.
 *
 * TODO(vault-live): when https://landscapevault.com is live, set
 * `VAULT_PUBLIC_SITE_LIVE = true`. References wired through `resolveVaultHref()`
 * then link out automatically. Mirror this flag in
 * la-frontend/src/config/brandPublic.js.
 */
export const VAULT_LEGAL_NAME = 'The Landscape Vault Pty Ltd'
/** ASIC company number (founder-confirmed / ABR-aligned 28 Jul 2026). */
export const VAULT_ACN = '696 199 505'
/** Australian Business Number — Active from 14 Mar 2026 (ABR founder-confirmed). */
export const VAULT_ABN = '44 696 199 505'
/** Registered office (shared with Archive). */
export const VAULT_REGISTERED_OFFICE =
  '4122 Ground Floor, 470 St Kilda Road, Melbourne VIC 3004'
export const VAULT_DISPLAY_NAME = 'The Landscape Vault'
export const VAULT_PUBLIC_SITE_URL = 'https://landscapevault.com'
/** Flip to true only once landscapevault.com is live. */
/** Flip true only after landscapevault.com DNS + Pages custom domain resolve. */
export const VAULT_PUBLIC_SITE_LIVE = false

/** On-site fallback while the Vault public site is not live (no dead link). */
export const VAULT_FALLBACK_HREF = '/governance#three-entity-structure'
/** Resolve the href to use when linking the Vault name. */
export function resolveVaultHref() {
  return VAULT_PUBLIC_SITE_LIVE ? VAULT_PUBLIC_SITE_URL : VAULT_FALLBACK_HREF
}
/** True when the Vault name may be rendered as an outbound link. */
export function isVaultPublicSiteLive() {
  return VAULT_PUBLIC_SITE_LIVE
}

/**
 * Independence — mirror la-frontend/src/config/brandPublic.js (legal docs only).
 * Foundation is not an institute affiliate; commercial Archive is independent unless written.
 * Do not surface institute names in public footers/chrome.
 */
export const LANDSCAPE_ARCHIVE_INDEPENDENCE_NOTICE =
  'The Landscape Archive Pty Ltd is an independent commercial operator. We are not affiliated with, endorsed by, sponsored by, or representative of any professional institute, industry association, registration board, university, government agency, or standards body unless and until we state that relationship expressly in writing signed by us and, where required, by that third party.'

/** Mirror la-frontend/src/config/brandPublic.js — Foundation relation + incorporation honesty. */
export const LANDSCAPE_ARCHIVE_FOUNDATION_RELATION_NOTICE =
  'The Landscape Archive Foundation is intended to be the separate steward of the open TLA-185 landscape metadata standard (not yet incorporated as an independent entity; stewarded and powered by The Landscape Vault in the interim), published at https://landscapearchive.org/. If and when The Landscape Archive Foundation is incorporated as an independent entity, it will remain a separate non-commercial steward of that open specification — incorporation does not make The Landscape Archive Pty Ltd or the Foundation an industry association or professional institute. Reference to that specification, participation in Foundation governance, or use of Foundation Approved conformance criteria does not create membership, accreditation, registration, or agency on our part unless expressly agreed in writing.'

export const LANDSCAPE_ARCHIVE_GEOGRAPHIC_SCOPE_NOTICE =
  'Made in Australia. The open TLA-185 standard is international; landscapearchive.com.au is the live commercial hub; additional regional hubs are planned and not live until published. We do not claim ownership of landscapearchive.com.'

/** Wordmark stack used in the corner brand + hero. */
export const FOUNDATION_WORDMARK_LINES = Object.freeze(['THE', 'LANDSCAPE', 'ARCHIVE', 'FOUNDATION'])

/** Primary site navigation (header + docs rail). Paths are apex-rooted. */
export const SITE_NAV_LINKS = Object.freeze([
  { id: 'overview', label: 'Overview', href: '/' },
  { id: 'governance', label: 'Governance', href: '/governance' },
  { id: 'registry', label: 'Registry', href: '/registry' },
  { id: 'adopt', label: 'Adopt', href: '/adopt' },
  { id: 'industry-practice', label: 'Practice', href: '/industry-practice' },
  { id: 'seal-verifier', label: 'Archive Seal', href: '/seal-verifier' },
  { id: 'foundation-approved', label: 'Foundation Approved', href: '/foundation-approved' },
  { id: 'licence', label: 'Licence', href: '/licence' },
  { id: 'truth-tellers', label: 'Truth-tellers', href: '/truth-tellers' },
  { id: 'awards', label: 'Awards', href: '/awards' },
  { id: 'volunteers', label: 'Volunteers', href: '/volunteers' },
  { id: 'articles', label: 'Field Notes', href: '/articles' },
  // Media page remains reachable at /media but stays out of public nav until press kit ships.
  { id: 'media', label: 'Media', href: '/media', hidden: true },
  { id: 'contact', label: 'Contact', href: '/contact' },
  { id: 'events', label: 'Events', href: '/events', requiresLogin: true, hidden: true }
])

export const SITE_TAGLINE =
  'Open digital infrastructure for landscape architecture.'

export const SITE_DESCRIPTION =
  'The Landscape Archive Foundation stewards open, citable digital infrastructure for landscape architecture — TLA-185 / TLA-169 field registry, schemas, and conformance criteria under CC BY-NC-ND 4.0. Human stewardship, global structure, institutional renewal, and records as professional assets. Not a securities offer.'
