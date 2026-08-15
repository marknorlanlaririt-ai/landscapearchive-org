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
  { id: 'overview', label: 'Overview', href: '/', inHeader: true, inFooter: true },
  { id: 'adopt', label: 'Adopt', href: '/adopt', inHeader: true, inFooter: true },
  { id: 'registry', label: 'Registry', href: '/registry', inHeader: true, inFooter: true },
  { id: 'governance', label: 'Governance', href: '/governance', inHeader: true, inFooter: true },
  { id: 'industry-practice', label: 'Practice', href: '/industry-practice', inHeader: true, inFooter: true },
  { id: 'licence', label: 'Licence', href: '/licence', inHeader: true, inFooter: true },
  { id: 'articles', label: 'Field Notes', href: '/articles', inHeader: false, inFooter: true },
  { id: 'awards', label: 'Awards', href: '/awards', inHeader: false, inFooter: true },
  { id: 'volunteers', label: 'Volunteers', href: '/volunteers', inHeader: false, inFooter: true },
  { id: 'truth-tellers', label: 'Truth-tellers', href: '/truth-tellers', inHeader: false, inFooter: true },
  { id: 'seal-verifier', label: 'Archive Seal', href: '/seal-verifier', inHeader: false, inFooter: false },
  { id: 'foundation-approved', label: 'Foundation Approved', href: '/foundation-approved', inHeader: false, inFooter: false },
  { id: 'contact', label: 'Contact', href: '/contact', inHeader: true, inFooter: true },
  // Media page remains reachable at /media but stays out of public nav until press kit ships.
  { id: 'media', label: 'Media', href: '/media', hidden: true },
  { id: 'events', label: 'Events', href: '/events', requiresLogin: true, hidden: true }
])

/** Header: short doors + records. Kits live on /adopt. */
export function siteHeaderNavLinks() {
  return SITE_NAV_LINKS.filter((link) => !link.hidden && link.inHeader && link.id !== 'contact')
}

/** Footer Foundation column — pages stay live; chrome stays short. */
export function siteFooterFoundationLinks() {
  return SITE_NAV_LINKS.filter((link) => !link.hidden && link.inFooter)
}

/** Footer Open standard column — one Adopt door instead of every kit. */
export const SITE_FOOTER_STANDARD_LINKS = Object.freeze([
  { label: 'Schema portal', href: SCHEMA_PORTAL_URL, external: true },
  { label: 'Open field dictionary', href: `${SCHEMA_PORTAL_URL}/dictionary`, external: true },
  { label: 'Adopt the standard', href: '/adopt' },
  { label: 'Industry & practice', href: '/industry-practice' },
  { label: 'Field registry', href: '/registry' },
  { label: 'Jurisdiction packs', href: '/jurisdiction-packs' },
  { label: 'Draft orbits', href: '/standards' },
  { label: 'Propose a dictionary term', href: '/propose-term' },
  { label: 'Draft consultation', href: '/governance#draft-consultation' }
])

export const SITE_TAGLINE =
  'Open digital infrastructure for landscape architecture.'

export const SITE_DESCRIPTION =
  'The Landscape Archive Foundation is a digital infrastructure provider for landscape architecture communities — TLA-185 / TLA-169 field registry, schemas, tools, jurisdiction packs, and evidence under CC BY-NC-ND 4.0. Shared dictionary, global structure, and records as professional assets. Not a securities offer.'
