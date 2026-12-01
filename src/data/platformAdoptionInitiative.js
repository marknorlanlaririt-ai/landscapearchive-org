/**
 * Landscape-native software initiative — Foundation programme under consultation.
 * Centres in-studio coding knowledge and native software for landscape architecture;
 * does not name commercial BIM vendors.
 */

import { ADOPT_PATH, GOVERNANCE_PATH, TLA185_DISPLAY_ID } from './foundationWing.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'

export const PLATFORM_ADOPTION_SECTION_ID = 'platform-adoption'
export const PLATFORM_ADOPTION_PATH = `${GOVERNANCE_PATH}#${PLATFORM_ADOPTION_SECTION_ID}`
export const PLATFORM_ADOPTION_HEADING = 'Landscape-native software initiative'

export const PLATFORM_ADOPTION_STATUS_LINE =
  'Draft initiative under consultation.'

/**
 * @typedef {{
 *   id: string,
 *   label: string,
 *   note: string
 * }} PlatformAdoptionFocus
 */

export const PLATFORM_ADOPTION_FOCI = Object.freeze([
  {
    id: 'studio-coding',
    label: 'In-studio coding knowledge',
    note: 'Advance practical coding literacy inside landscape practices — scripts, interchange, and tooling that extend design method rather than sit outside it.'
  },
  {
    id: 'native-software',
    label: 'Landscape-native software',
    note: 'Encourage software shaped for landscape architectural workflows: planting, softscape maturity, site context, evidence, and provenance as first-class concerns.'
  },
  {
    id: 'open-grammar',
    label: 'Open grammar in tools',
    note: `Publish ${TLA185_DISPLAY_ID} so native tools and studio pipelines can cite the same field IDs without each office inventing a private vocabulary.`
  },
  {
    id: 'education',
    label: 'Studios and educators',
    note: 'Give universities and practices a clear path to teach and test landscape-native digital methods beside design judgement.'
  }
])

export const PLATFORM_ADOPTION_INTRO =
  'As part of the Foundation’s digital twin potential, this initiative centres innovative in-studio coding knowledge and the advancement of landscape architectural native software — tools and methods built for the future of the discipline.'

export const PLATFORM_ADOPTION_BODY =
  `The aim is durable capability: practices that can read and write open ${TLA185_DISPLAY_ID} records, extend workflows with code where it serves design, and ship landscape-native software that keeps living systems, evidence, and authorship legible. ` +
  (LICENSING_PRODUCT_COPY_HELD
    ? LICENSING_ENQUIRY_LINE
    : 'Commercial Archive connectors and Studio+™ delivery remain separate products. This initiative is Foundation stewardship of public grammar and professional digital literacy — an invitation to build for landscape architecture itself.')

export const PLATFORM_ADOPTION_FOOTNOTE =
  'Vendor products remain free to implement the open grammar. This page names a discipline-led software path, not a partnership claim with any named platform.'

export const PLATFORM_ADOPTION_HOW_TO_HELP = Object.freeze([
  'Cite the open field dictionary in one studio, teaching, or RFQ deliverable',
  'Share mapping gaps and studio coding experiments against draft registry keys for public consultation',
  'If you build landscape-native tools or teach digital methods, register interest for structured conversation after incorporation milestones allow'
])

/** Compact home / overview blurb. */
export const PLATFORM_ADOPTION_HOME_BLURB =
  'The Foundation also explores a landscape-native software initiative: innovative in-studio coding knowledge and native tools that advance landscape architecture’s digital future, with open grammar so records stay citable across practices.'

export const PLATFORM_ADOPTION_ACTIONS = Object.freeze([
  { label: 'Digital twin potential', href: `${GOVERNANCE_PATH}#digital-twin-foundation` },
  { label: 'Adoption guide', href: ADOPT_PATH },
  { label: 'International adoption', href: `${GOVERNANCE_PATH}#international-adoption` },
  { label: 'Institutional asks', href: `${GOVERNANCE_PATH}#institutional-asks` },
  { label: 'Founding alliance', href: `${GOVERNANCE_PATH}#founding-alliance` }
])

