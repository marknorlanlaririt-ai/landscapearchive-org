import { ARCHIVE_ORIGIN, BRAND_PROSE_NAME, FOUNDATION_DISPLAY_NAME, SCHEMA_PORTAL_URL, SITE_ORIGIN } from './site.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_MODULE_COUNT,
  TLAVIS_PATH,
  TLAVIS_TERM_COUNT
} from './tlaVis.js'

// Standard identity ---------------------------------------------------------

export const TLA169_STANDARD_ID = '169'
export const TLA169_DISPLAY_ID = 'TLA-169'
export const TLA169_FIELD_COUNT = 169

export const TLA185_STANDARD_ID = '185'
export const TLA185_DISPLAY_ID = 'TLA-185'
export const TLA185_FIELD_COUNT = 185
export const TLA185_VERSION = '1.0.0'
export const TLA185_EXTENDS_FIELD_COUNT = 16

export const TLA_CURRENT_STANDARD_ID = TLA185_STANDARD_ID
export const TLA_CURRENT_FIELD_COUNT = TLA185_FIELD_COUNT
export const TLA_CURRENT_VERSION = TLA185_VERSION

export const TLA185_REGISTRY_PREVIEW_FIELD_LIMIT = 28

// Apex-rooted paths (standalone site: home is "/") ---------------------------

export const HOME_PATH = '/'
export const GOVERNANCE_PATH = '/governance'
export const FOUNDING_CHARTER_PATH = '/founding-charter'
export const ADOPT_PATH = '/adopt'
export const REGISTRY_PATH = '/registry'
/** Public SHA-256 / optional HMAC integrity registry for TLA-185 dictionary snapshots. */
export const REGISTRY_INTEGRITY_PATH = '/registry-integrity'
export const REGISTRY_INTEGRITY_JSON_PATH = '/foundation-wing/tla185-fields.integrity.json'
export const SUPPORT_SECTION_ID = 'support'
export const SUPPORT_PATH = `/support`

export const FOUNDATION_MARK_ASSET = '/foundation-mark.svg'

// GitHub / schema portal — public-first: link directly (no sign-in gate) -----

export const OPEN_STANDARD_GITHUB_TEMPORARILY_UNAVAILABLE = false

export const OPEN_STANDARD_GITHUB_UNAVAILABLE_NOTICE =
  'The public GitHub repository is temporarily unavailable while we review access controls and security posture. The TLA-185 specification remains documented on this site and through the schema portal.'

/** Foundation-native dictionary term proposals (no GitHub required). */
export const TERM_PROPOSAL_PATH = '/propose-term'
export const TERM_PROPOSAL_URL = `${SITE_ORIGIN}${TERM_PROPOSAL_PATH}`

export function isOpenStandardGithubPubliclyAvailable() {
  return !OPEN_STANDARD_GITHUB_TEMPORARILY_UNAVAILABLE
}

export const OPEN_STANDARD_GITHUB_REPO = 'marknorlanlaririt-ai/landscape-archive-foundation'
export const OPEN_STANDARD_GITHUB_URL = `https://github.com/${OPEN_STANDARD_GITHUB_REPO}`
export const OPEN_STANDARD_GITHUB_TAG_URL = `https://github.com/${OPEN_STANDARD_GITHUB_REPO}/releases/tag/185-v1.0.0`
export const FEDERATION_SCHEMA_PORTAL_URL = SCHEMA_PORTAL_URL

// Licence -------------------------------------------------------------------
// Decision (for now): the TLA-185 / TLA-169 records specification stays
// CC BY-NC-ND 4.0 — do not switch to BY-SA on public surfaces. TLA-VIS is the
// deliberate exception: a grammar nobody may implement is a grammar nobody
// adopts, so it ships CC BY 4.0 (ratified 2026-09-07, see src/data/tlaVis.js).
// Vault→Archive commercial rights are a private deed
// (see la-frontend/docs/LICENCE_DUAL_AND_INTRA_GROUP_LAWYER_BRIEF.md).

export const FOUNDATION_LICENCE_ID = 'CC-BY-NC-ND-4.0'
export const FOUNDATION_LICENCE_LABEL = 'CC BY-NC-ND 4.0'
export const FOUNDATION_LICENCE_URL = 'https://creativecommons.org/licenses/by-nc-nd/4.0/'

// Ownership / entity structure ----------------------------------------------
//
// Pre-incorporation, the copyright in the public specification and this site
// sits with the IP holding company (the Vault), NOT the trading company
// (the Archive) and NOT the Foundation — which has no legal personality until
// it is incorporated. On incorporation the public-spec copyright is assigned
// from the Vault to the Foundation. See governance → "Three-entity structure".

/**
 * Private IP holding company — current copyright owner (interim). Stewards and
 * powers the Foundation until it incorporates.
 */
export const FOUNDATION_IP_HOLDER = 'The Landscape Vault Pty Ltd'

/**
 * Commercial operating company (OpCo). Runs products, subscriptions, contracts,
 * and support. (Constant name retained for compatibility with existing imports.)
 */
export const FOUNDATION_INTERIM_HOST = 'The Landscape Archive Pty Ltd'

/** Intended eventual owner of the public specification copyright. */
export const FOUNDATION_ASSIGNEE = FOUNDATION_DISPLAY_NAME

/**
 * Collapsed Disclaimer label only — public Archive name, not the IP-holder.
 * Expanded notices still use FOUNDATION_IP_HOLDER. Mirror la-frontend
 * `buildVaultCopyrightName`.
 */
export const buildFoundationCopyrightName = (year = new Date().getFullYear()) =>
  `© ${year} ${BRAND_PROSE_NAME}`

/** Build the interim copyright line shown in longer legal notices. */
export const buildFoundationCopyrightLine = (year = new Date().getFullYear()) =>
  `© ${year} ${FOUNDATION_IP_HOLDER}. Public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification licensed under ${FOUNDATION_LICENCE_LABEL}; copyright intended for assignment to ${FOUNDATION_ASSIGNEE} when a suitable independent entity is established.`

// Commercial + support handoffs → the Archive .com.au site (absolute) --------

export const FOUNDATION_COMMERCIAL_CONTACT_TOPIC = 'foundation-commercial-licence'
export const FOUNDATION_COMMERCIAL_CONTACT_PATH = `${ARCHIVE_ORIGIN}/contact?topic=${FOUNDATION_COMMERCIAL_CONTACT_TOPIC}`
export const FOUNDATION_COMMERCIAL_INTEGRATIONS_URL = `${ARCHIVE_ORIGIN}/shop`

export const FOUNDATION_SUPPORT_CONTACT_TOPIC = 'foundation-support'
export const FOUNDATION_SUPPORT_CONTACT_PATH = `${ARCHIVE_ORIGIN}/contact?topic=${FOUNDATION_SUPPORT_CONTACT_TOPIC}`

export const ARCHIVE_CITATIONS_PATH = `${ARCHIVE_ORIGIN}/citations`

export const FOUNDATION_GOVERNANCE_CITATION_URL = `${SITE_ORIGIN.replace(/\/$/, '')}${GOVERNANCE_PATH}`

export const FOUNDATION_TLA_VIS_CITATION_URL = `${SITE_ORIGIN.replace(/\/$/, '')}${TLAVIS_PATH}`

// Notices -------------------------------------------------------------------

const FOUNDATION_LICENCE_SUMMARY_FULL =
  'Public TLA-185 / TLA-169 specification and schema documentation: attribution required; non-commercial reference without modification. TLA-VIS, the open plant visualisation grammar, is published separately under CC BY 4.0 — attribution required, commercial implementation and derivative profiles permitted. Library, Hub, Landscape Archive Tools desktop apps, Archive Seal, Studio+™, Data API, and populated datasets are licensed separately.'

export const FOUNDATION_LICENCE_SUMMARY = LICENSING_PRODUCT_COPY_HELD
  ? `Public TLA-185 / TLA-169 specification and schema documentation: attribution required; non-commercial reference without modification. TLA-VIS, the open plant visualisation grammar, is published separately under CC BY 4.0 — attribution required, commercial implementation and derivative profiles permitted. ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_LICENCE_SUMMARY_FULL

/**
 * Stated in full wherever the NC-ND summary appears: a reader who sees only the
 * TLA-185 licence would wrongly conclude the visualisation grammar is closed.
 */
const FOUNDATION_TLA_VIS_LICENCE_NOTICE_FULL =
  `${TLAVIS_DISPLAY_ID} — the open plant visualisation grammar, ${TLAVIS_TERM_COUNT} terms across ${TLAVIS_MODULE_COUNT} modules — is published under ${TLAVIS_LICENCE_LABEL}. Attribution is required; commercial implementation, translation, and derivative profiles are permitted. ${TLA185_DISPLAY_ID} and ${TLA169_DISPLAY_ID} remain ${FOUNDATION_LICENCE_LABEL}; the two instruments answer different questions, so they carry different licences. The "${TLAVIS_DISPLAY_ID}" name and conformance mark are retained: anyone may implement the grammar, but only conformant implementations may claim the mark. Publishing the grammar does not licence the plant engine, Studio+, compiled plant kits, curated species records, meshes, or stills.`

export const FOUNDATION_TLA_VIS_LICENCE_NOTICE = LICENSING_PRODUCT_COPY_HELD
  ? `${TLAVIS_DISPLAY_ID} — the open plant visualisation grammar, ${TLAVIS_TERM_COUNT} terms across ${TLAVIS_MODULE_COUNT} modules — is published under ${TLAVIS_LICENCE_LABEL}. Attribution is required; commercial implementation, translation, and derivative profiles are permitted. ${TLA185_DISPLAY_ID} and ${TLA169_DISPLAY_ID} remain ${FOUNDATION_LICENCE_LABEL}. The "${TLAVIS_DISPLAY_ID}" name and conformance mark are retained. ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_TLA_VIS_LICENCE_NOTICE_FULL

const FOUNDATION_COMMERCIAL_LICENCE_NOTICE_FULL =
  'Commercial use, Library, Hub, Landscape Archive Tools desktop apps, Archive Seal, TLA Brain, enterprise integration, Studio+™, Data API, and 3D assets require a separate licence and are not under Creative Commons. Open grammar citation is not a licensed Archive package or Seal.'

export const FOUNDATION_COMMERCIAL_LICENCE_NOTICE = LICENSING_PRODUCT_COPY_HELD
  ? LICENSING_ENQUIRY_LINE
  : FOUNDATION_COMMERCIAL_LICENCE_NOTICE_FULL

/** Short reminder for home / licence surfaces — certain wording (no hedging). */
const FOUNDATION_COMMERCIAL_LICENCE_REMINDER_FULL =
  `A written commercial licence is required to implement ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} in commercial products and workflows. Unauthorised commercial use of those instruments infringes copyright and is unlawful. ${TLAVIS_DISPLAY_ID} is the exception: it may be implemented commercially under ${TLAVIS_LICENCE_LABEL} with attribution.`

export const FOUNDATION_COMMERCIAL_LICENCE_REMINDER = LICENSING_PRODUCT_COPY_HELD
  ? `${FOUNDATION_COMMERCIAL_LICENCE_REMINDER_FULL} ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_COMMERCIAL_LICENCE_REMINDER_FULL

export const FOUNDATION_HOSTING_NOTICE =
  `${FOUNDATION_ASSIGNEE} is stewarded and powered by ${FOUNDATION_IP_HOLDER}, the IP holding company that owns the underlying software and holds the public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification copyright. The Foundation is not yet incorporated as an independent entity; copyright is intended for assignment to it once a suitable independent entity is established. If and when incorporated, the Foundation remains a separate non-commercial steward of the open specification, not an industry association or professional institute. Commercial products and support are operated by ${FOUNDATION_INTERIM_HOST}.`

export const FOUNDATION_AUTHOR_NAME = 'The Landscape Archive'

/**
 * Founder credit for TLA-185. Legal, disclaimer, and licence surfaces only.
 * Do not reuse on marketing heroes, Field Notes bylines, or support copy.
 */
export const TLA185_AUTHOR_CREDIT =
  `${TLA185_DISPLAY_ID} is authored by Mark Norlan Laririt, founder of The Landscape Archive.`

/** Public authorship / holding — dedicated honesty sentences, not a manifesto. */
const FOUNDATION_AUTHORSHIP_NOTICE_FULL =
  `The Landscape Archive, Archive Studio+, ${TLA185_DISPLAY_ID}, the plant catalogue, and Landscape Archive Planting Factory are authored by ${FOUNDATION_AUTHOR_NAME}.`

export const FOUNDATION_AUTHORSHIP_NOTICE = LICENSING_PRODUCT_COPY_HELD
  ? `The Landscape Archive and ${TLA185_DISPLAY_ID} are authored by ${FOUNDATION_AUTHOR_NAME}. ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_AUTHORSHIP_NOTICE_FULL

export const FOUNDATION_IP_HOLDING_NOTICE =
  `Intellectual property in this work is held by ${FOUNDATION_IP_HOLDER} and commercially licensed by ${FOUNDATION_INTERIM_HOST}. It is not the property of any professional institute, association, or working group.`

const FOUNDATION_LICENCE_NOT_ASSIGNMENT_NOTICE_FULL =
  `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar, and use of compiled plant kits, Library fill, and Studio+ catalogue models, is by licence or purchase. Implementing ${TLAVIS_DISPLAY_ID} under ${TLAVIS_LICENCE_LABEL} grants no right to those Archive packages. Citation, contribution, implementation, or institutional interest does not assign ownership.`

export const FOUNDATION_LICENCE_NOT_ASSIGNMENT_NOTICE = LICENSING_PRODUCT_COPY_HELD
  ? `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar is by licence. Citation, contribution, implementation, or institutional interest does not assign ownership. ${LICENSING_ENQUIRY_LINE}`
  : FOUNDATION_LICENCE_NOT_ASSIGNMENT_NOTICE_FULL

/** Keep in sync with la-frontend/src/config/foundationWing.js and federation/portal/site-config.js */
export const FOUNDATION_DRAFT_BANNER =
  'Draft governance under interim stewardship. The Landscape Archive Foundation is stewarded and powered by The Landscape Vault until an independent Foundation entity is established. Archive is the shared plant-record utility for professionally attested networks. Nobody here licenses the right to practise. Terms here are for consultation. Seek qualified legal advice before relying on them.'

/** Footer newsletter anchor — governance/incorporation updates without over-promising. */
export const FOUNDATION_GOVERNANCE_UPDATES_FRAGMENT = '#foundation-updates'
export const FOUNDATION_GOVERNANCE_UPDATES_URL = `${SITE_ORIGIN}/${FOUNDATION_GOVERNANCE_UPDATES_FRAGMENT}`
export const FOUNDATION_DRAFT_BANNER_CTA_LABEL = 'Register interest in governance updates'
