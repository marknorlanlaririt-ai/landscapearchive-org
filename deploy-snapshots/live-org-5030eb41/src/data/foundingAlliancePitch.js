import { ARCHIVE_ORIGIN, SCHEMA_PORTAL_URL } from './site.js'
import { TLA185_DISPLAY_ID } from './foundationWing.js'
import { ADOPT_PROCUREMENT_SENTENCE } from './adoptContent.js'

const CHARTER_URL = 'https://landscapearchive.org/founding-charter'
const ADOPT_URL = 'https://landscapearchive.org/adopt'
const CONSULTATION_URL = `${ARCHIVE_ORIGIN}/contact?topic=foundation-support&intent=founding-alliance`

/**
 * Founding alliance outreach summary — plain-language context for charter consultation.
 * Third-person institutional voice; no ISO or incorporation claims.
 */
export const FOUNDING_ALLIANCE_OUTREACH_SUMMARY = Object.freeze({
  subject: `Draft charter consultation — open ${TLA185_DISPLAY_ID} landscape metadata standard`,

  problem: `Landscape projects often ship with implicit claims — "native planting," "climate resilient," "sustainable" — while BIM and GIS tools export incompatible vocabularies. Open metadata specifications stall when teams lack a mandated first use case, accessible validation tooling, and procurement-ready citation language. Governance documentation alone rarely changes day-to-day export workflows.`,

  offer: `The Foundation publishes ${TLA185_DISPLAY_ID} as open reference infrastructure: field registry, JSON Schema modules, worked examples, and jurisdiction crosswalks (UK, EU, US, Australia) at ${SCHEMA_PORTAL_URL}. Year-one materials are free to cite — paste a procurement sentence / cite the registry in one brief. Public validator and Evidence Checker inspect files locally (not a certificate). Capability grant manifests let vendors declare integration scope without implying Council membership.`,

  ask: `Organisations interested in the founding alliance model may review the draft constitution (consultation only — the Foundation is not yet incorporated) and nominate one organisational representative if they wish to be listed as a founding supporter when the standard launches publicly. Optional: commit to one pilot — cite the registry and add the procurement sentence to an upcoming studio brief or tender. Charter consultation: ${CONSULTATION_URL}`,

  whatWeDoNotAsk: [
    'Binding membership in an entity that does not yet exist',
    'Adoption of commercial Archive products or subscriptions',
    'Transfer of proprietary project IP or client data',
    'Joint liability with other participants',
    'Endorsement that TLA-185 is an ISO or government standard',
    'Logo placement without a documented citation pilot'
  ],

  conflictRules: [
    'The Landscape Archive Pty Ltd is a founding implementation partner — no default Council vote',
    'The Landscape Vault Pty Ltd holds specification copyright until assignment to the incorporated Foundation',
    'Affiliate partner programme (commercial referrals) is unrelated to founding alliance consultation',
    'Cultural-context field rules require Indigenous advisory sign-off before adoption — not overrideable by majority vote',
    'RFC changes are public; vendor roadmaps do not control the field dictionary'
  ],

  links: Object.freeze([
    { label: 'Adoption quickstart', href: ADOPT_URL },
    { label: 'Draft constitution', href: CHARTER_URL },
    { label: 'Schema portal', href: SCHEMA_PORTAL_URL },
    { label: 'Charter consultation', href: CONSULTATION_URL }
  ])
})

/** @deprecated Use FOUNDING_ALLIANCE_OUTREACH_SUMMARY */
export const FOUNDING_ALLIANCE_PITCH = FOUNDING_ALLIANCE_OUTREACH_SUMMARY

/** Plain-text outreach summary for university audiences. */
export const FOUNDING_OUTREACH_EMAIL_UNIVERSITY = `Subject: ${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.subject}

Dear [Programme lead / Studio coordinator],

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.problem}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.offer}

For studio pilots: add the procurement sentence to one upcoming brief and run the public validator on the NSW coastal schoolyard example (${SCHEMA_PORTAL_URL}/validate). Adoption quickstart: ${ADOPT_URL}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.ask}

The consultation does not request: ${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.whatWeDoNotAsk.slice(0, 3).join('; ')}.

Draft constitution: ${CHARTER_URL}
`

/** Plain-text outreach summary for public body / procurement audiences. */
export const FOUNDING_OUTREACH_EMAIL_PUBLIC_BODY = `Subject: Open landscape metadata reference for procurement — draft consultation

Dear [Procurement / digital twin lead],

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.problem}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.offer}

Procurement reference language for an RFQ or information-management schedule:

"${ADOPT_PROCUREMENT_SENTENCE}"

Crosswalks map these field slots to disclosure frameworks teams may already use (UK IFRS S2, EU CSRD, US SEC climate, AASB S2). Adoption quickstart: ${ADOPT_URL}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.ask}

Conflict rules: Archive is implementation partner only (no Council vote); Vault holds IP until Foundation incorporation; affiliate referrals are unrelated to founding consultation.

Charter consultation: ${CONSULTATION_URL}
`

/** Plain-text outreach summary for private practice audiences. */
export const FOUNDING_OUTREACH_EMAIL_PRACTICE = `Subject: Pilot invitation — open landscape metadata (${TLA185_DISPLAY_ID})

Dear [Principal / BIM lead],

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.problem}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.offer}

Pilot step: cite the registry and paste the procurement sentence into one deliverable — handover memo, climate appendix, or client-facing methods section. Public validator and Evidence Checker inspect files locally (not a certificate); do not invent field keys. Adoption quickstart: ${ADOPT_URL}

Mapping gaps surfaced in pilots are intended as public RFC feedback for the specification process.

Founding alliance language is draft consultation only (not incorporated). Review the charter to register interest as a founding supporter: ${CHARTER_URL}

${FOUNDING_ALLIANCE_OUTREACH_SUMMARY.ask}
`

/** @deprecated Use FOUNDING_OUTREACH_EMAIL_* exports */
export const FOUNDING_PITCH_EMAIL_UNIVERSITY = FOUNDING_OUTREACH_EMAIL_UNIVERSITY
export const FOUNDING_PITCH_EMAIL_PUBLIC_BODY = FOUNDING_OUTREACH_EMAIL_PUBLIC_BODY
export const FOUNDING_PITCH_EMAIL_PRACTICE = FOUNDING_OUTREACH_EMAIL_PRACTICE

/** Full outreach summary as plain text (all sections). */
export function formatFoundingAllianceOutreachSummaryPlainText() {
  const { problem, offer, ask, whatWeDoNotAsk, conflictRules, links } = FOUNDING_ALLIANCE_OUTREACH_SUMMARY
  return [
    'FOUNDING ALLIANCE — OUTREACH SUMMARY (DRAFT / NOT INCORPORATED)',
    '',
    'CONTEXT',
    problem,
    '',
    'OFFER',
    offer,
    '',
    'CONSULTATION ASK',
    ask,
    '',
    'WHAT THE CONSULTATION DOES NOT REQUEST',
    ...whatWeDoNotAsk.map((item) => `• ${item}`),
    '',
    'CONFLICT RULES',
    ...conflictRules.map((item) => `• ${item}`),
    '',
    'LINKS',
    ...links.map((l) => `• ${l.label}: ${l.href}`),
    '',
    'PROCUREMENT REFERENCE LANGUAGE',
    ADOPT_PROCUREMENT_SENTENCE
  ].join('\n')
}

/** @deprecated Use formatFoundingAllianceOutreachSummaryPlainText */
export function formatFoundingAlliancePitchPlainText() {
  return formatFoundingAllianceOutreachSummaryPlainText()
}
