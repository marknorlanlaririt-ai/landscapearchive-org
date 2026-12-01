import { LICENSING_ENQUIRY_LINE, LICENSING_PRODUCT_COPY_HELD } from './licensingEnquiryHold.js'

// Canonical identity for the international Foundation site.

/** Apex origin — the international home of the Foundation + open standard. */
export const SITE_ORIGIN = 'https://landscapearchive.org'

/** Commercial Archive site (separate .com.au apex) — cross-site handoffs. */
export const ARCHIVE_ORIGIN = 'https://landscapearchive.com.au'

/** Canonical international schema portal (Cloudflare Pages custom domain). */
export const SCHEMA_PORTAL_URL = 'https://schema.landscapearchive.org'

export const FOUNDATION_DISPLAY_NAME = 'The Landscape Archive Foundation'
export const FOUNDATION_SHORT_NAME = 'The Foundation'

/** Public chrome / collapsed footer copyright — not the IP-holder legal name. */
export const BRAND_PROSE_NAME = 'The Landscape Archive'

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
export const LANDSCAPE_ARCHIVE_PRACTISE_NOTICE =
  'Nobody here licenses the right to practise. Archive membership, Foundation Approved, a register check, and contribution are not registration, accreditation, or a statutory licence to practise.'

export const ARCHIVE_RECORD_UTILITY_LINE =
  'Archive is the shared plant-record utility for professionally attested networks. The Foundation, once it exists, can be their standards institute. Vault holds the work. Nobody here licenses the right to practise.'

export const ARCHIVE_FOUNDATION_INTERIM_STEWARDSHIP =
  'Until the Foundation is incorporated, The Landscape Vault Pty Ltd holds copyright of the open specification and The Landscape Archive Pty Ltd hosts the draft site. The Foundation name is an intended steward only. It cannot sign, employ, hold grants, or take charity funds. Grammar, draft consultation, and schema conformance stay published. Practise remains with the institutes and registration boards that already issue it.'

export const LANDSCAPE_ARCHIVE_FOUNDATION_RELATION_NOTICE =
  `The Landscape Archive Foundation is intended to be the separate steward of the open TLA-185 landscape metadata standard (not yet incorporated as an independent entity; stewarded and powered by The Landscape Vault in the interim), published at https://landscapearchive.org/. If and when The Landscape Archive Foundation is incorporated as an independent entity, it will remain a separate non-commercial steward of that open specification. Incorporation does not make The Landscape Archive Pty Ltd or the Foundation an industry association or professional institute. Reference to that specification, participation in Foundation governance, or use of Foundation Approved conformance criteria does not create membership, accreditation, registration, or agency on our part unless expressly agreed in writing. ${LANDSCAPE_ARCHIVE_PRACTISE_NOTICE}`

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
  { id: 'articles', label: 'Field Notes', href: '/articles', inHeader: true, inFooter: true },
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
  { label: 'TLA-VIS grammar', href: '/standards/tla-vis' },
  { label: 'Jurisdiction packs', href: '/jurisdiction-packs' },
  { label: 'Draft orbits', href: '/standards' },
  { label: 'Propose a dictionary term', href: '/propose-term' },
  { label: 'Draft consultation', href: '/governance#draft-consultation' }
])

/** Public mission — one statement, reused on home, About, footer, meta, JSON-LD. */
export const FOUNDATION_MISSION =
  'The Landscape Archive Foundation is a landscape architecture archive and plant library, with visualisation learning, teaching, and Teaching Studio.'

const FOUNDATION_MISSION_SUPPORT_FULL =
  'TLA-VIS stays free under CC BY 4.0 without membership. Field Notes are public essays under CC BY-NC-ND 4.0. Planting factory, Studio+, and Plant Store are commercial Archive products.'

export const FOUNDATION_MISSION_SUPPORT = LICENSING_PRODUCT_COPY_HELD
  ? `TLA-VIS stays free under CC BY 4.0 without membership. Field Notes are public essays under CC BY-NC-ND 4.0. ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_MISSION_SUPPORT_FULL

/**
 * Institutional requirement for global-scale operation of the standard.
 * Not a claim that hardware, a site, a budget, or incorporation exists.
 */
export const FOUNDATION_SCALE_INFRASTRUCTURE =
  'The Landscape Archive Foundation stewards the open plant-model, BIM, and landscape digital-twin standard. Long-term operation of that standard at global scale requires physical infrastructure the Foundation owns or directs: a secured local processor network, and connectivity that holds quality of service. Rented cloud alone does not meet that requirement. No such network is claimed to be in place.'

export const FOUNDATION_HERO_TITLE = 'A landscape architecture archive and plant library.'

export const SITE_TAGLINE = 'Visualisation learning, teaching, and Teaching Studio.'

const SITE_DESCRIPTION_FULL =
  'The Landscape Archive Foundation is a landscape architecture archive and plant library, with visualisation learning, teaching, and Teaching Studio. TLA-VIS stays free under CC BY 4.0 without membership. TLA-185 / TLA-169 are published under CC BY-NC-ND 4.0. Archive is the shared plant-record utility for professionally attested networks. Not a practitioner registration board. Nobody here licenses the right to practise. Planting factory, Studio+, and Plant Store are commercial Archive products.'

export const SITE_DESCRIPTION = LICENSING_PRODUCT_COPY_HELD
  ? `The Landscape Archive Foundation is a landscape architecture archive and plant library, with visualisation learning, teaching, and Teaching Studio. TLA-VIS stays free under CC BY 4.0 without membership. TLA-185 / TLA-169 are published under CC BY-NC-ND 4.0. Archive is the shared plant-record utility for professionally attested networks. Nobody here licenses the right to practise. ${LICENSING_ENQUIRY_LINE}`
  : SITE_DESCRIPTION_FULL
