/**
 * Creative Commons inheritance — heralding open grammar for long-horizon landscape practice.
 */

import {
  FOUNDATION_LICENCE_LABEL,
  GOVERNANCE_PATH,
  TLA185_DISPLAY_ID
} from './foundationWing.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_PATH
} from './tlaVis.js'

export const CC_INHERITANCE_SECTION_ID = 'creative-commons-inheritance'
export const CC_INHERITANCE_PATH = `${GOVERNANCE_PATH}#${CC_INHERITANCE_SECTION_ID}`
export const CC_INHERITANCE_HEADING = 'Creative Commons inheritance'

export const CC_INHERITANCE_STATUS_LINE =
  'Draft stewardship intention for consultation while incorporation is prepared.'

/**
 * @typedef {{
 *   id: string,
 *   label: string,
 *   note: string
 * }} CcInheritanceFocus
 */

export const CC_INHERITANCE_FOCI = Object.freeze([
  {
    id: 'herald',
    label: 'Herald the commons',
    note: `Keep the public ${TLA185_DISPLAY_ID} field dictionary, schemas, and conformance rules under ${FOUNDATION_LICENCE_LABEL} so citation can outlast any one company's product life.`
  },
  {
    id: 'horizon',
    label: 'Seventy-year horizon',
    note: 'Design for practitioners, educators, and maintainers around 2096 and beyond — a professional inheritance horizon for landscape architecture.'
  },
  {
    id: 'succession',
    label: 'Institutional succession',
    note: 'Plan entity formation, copyright assignment to an independent Foundation, and governance so stewardship can pass while the open grammar remains public.'
  },
  {
    id: 'two-instruments',
    label: 'Two instruments, two licences',
    note: `${TLA185_DISPLAY_ID} is ${FOUNDATION_LICENCE_LABEL}; ${TLAVIS_DISPLAY_ID} is ${TLAVIS_LICENCE_LABEL}. The inheritance frame on this page was written for the records specification and does not transfer to ${TLAVIS_DISPLAY_ID} unchanged.`
  },
  {
    id: 'boundary',
    label: 'Licence boundary',
    note: LICENSING_PRODUCT_COPY_HELD
      ? `Creative Commons covers the public specification and the visualisation grammar. ${LICENSING_ENQUIRY_LINE}`
      : 'Creative Commons covers the public specification and the visualisation grammar. Library, Hub, Studio+™, Data API, 3D assets, the plant engine, and populated datasets remain separately licensed commercial products.'
  }
])

export const CC_INHERITANCE_INTRO =
  'The Foundation heralds Creative Commons as the public licence for the open landscape metadata grammar — so landscape architecture seventy years from now can still cite, teach, and check project records without renting a private vocabulary. That commons is part of the Foundation’s digital twin potential at incorporation.'

export const CC_INHERITANCE_BODY =
  'Inheritance here means institutional succession and durable public infrastructure. ' +
  `${FOUNDATION_LICENCE_LABEL} remains the ongoing public licence for ${TLA185_DISPLAY_ID}; the seventy-year horizon names a duty of care to future practice. ` +
  'Formal wills, assignments, and succession instruments remain matters for counsel and entity formation. This page states the public intention while incorporation is prepared.'

/**
 * Judgement recorded in public: the inheritance frame was written for an NC-ND
 * records specification. It does not map cleanly onto a CC BY instrument, so
 * say what differs instead of asserting a parallel that does not hold.
 */
export const CC_INHERITANCE_TLA_VIS_NOTE =
  `${TLAVIS_DISPLAY_ID} is published under ${TLAVIS_LICENCE_LABEL}, so most of that frame does not apply to it. There is no non-commercial or no-derivatives condition on ${TLAVIS_DISPLAY_ID} that could fall away later, and a ${TLAVIS_LICENCE_LABEL} grant is irrevocable: an implementer’s right to use the published grammar does not depend on the Foundation incorporating, surviving, or continuing to steward it. On that instrument the commons is already secured by the licence rather than by a succession plan. What succession still governs for ${TLAVIS_DISPLAY_ID} is the name and the conformance mark, which are retained as a trademark and are not part of the copyright grant — and the unfinished botanical work, since per-term definitions are still outstanding and a term list without definitions will not serve a seventy-year reader on its own.`

export const CC_INHERITANCE_FOOTNOTE =
  `Citing ${TLA185_DISPLAY_ID} under Creative Commons is free for non-commercial reference; commercial implementation of that records grammar remains separately licensed. ${TLAVIS_DISPLAY_ID} may be implemented commercially under ${TLAVIS_LICENCE_LABEL} with attribution. Neither licence covers Archive datasets, assets, or the plant engine.`

export const CC_INHERITANCE_COMMITMENTS = Object.freeze([
  'Publish and keep the open field dictionary citable under Creative Commons while commercial layers stay clearly separated',
  `Keep ${TLAVIS_DISPLAY_ID} implementable under ${TLAVIS_LICENCE_LABEL} and finish the per-term botanical definitions, so the published grammar remains usable rather than only citable`,
  'Treat long-horizon readability of landscape project records as a founding duty of twin-ready stewardship',
  'Advance incorporation and copyright assignment so the commons can outlast interim private stewardship',
  'Invite institutions and educators to cite the grammar now, so future practice inherits a living public record rather than a closed archive'
])

/** Compact home / overview blurb. */
export const CC_INHERITANCE_HOME_BLURB =
  'Creative Commons inheritance keeps the open landscape metadata grammar public so practitioners seventy years from now can still cite and check honest project records — stewardship succession under the Foundation’s digital twin potential.'

export const CC_INHERITANCE_ACTIONS = Object.freeze([
  { label: 'Digital twin potential', href: `${GOVERNANCE_PATH}#digital-twin-foundation` },
  { label: `${TLAVIS_DISPLAY_ID} grammar`, href: TLAVIS_PATH },
  { label: 'Licence', href: `${GOVERNANCE_PATH}#licence-sovereignty` },
  { label: 'Interim stewardship', href: `${GOVERNANCE_PATH}#interim-stewardship` },
  { label: 'How to cite', href: `${GOVERNANCE_PATH}#citation-guidance` },
  { label: 'Mission', href: `${GOVERNANCE_PATH}#draft-mission` },
  { label: 'Licence page', href: '/licence' }
])
