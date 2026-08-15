/**
 * Creative Commons inheritance — heralding open grammar for long-horizon landscape practice.
 */

import {
  FOUNDATION_LICENCE_LABEL,
  GOVERNANCE_PATH,
  TLA185_DISPLAY_ID
} from './foundationWing.js'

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
    id: 'boundary',
    label: 'Licence boundary',
    note: 'Creative Commons covers the public specification. Library, Hub, Studio+™, Data API, 3D assets, and populated datasets remain separately licensed commercial products.'
  }
])

export const CC_INHERITANCE_INTRO =
  'The Foundation heralds Creative Commons as the public licence for the open landscape metadata grammar — so landscape architecture seventy years from now can still cite, teach, and check project records without renting a private vocabulary. That commons is part of the Foundation’s digital twin potential at incorporation.'

export const CC_INHERITANCE_BODY =
  'Inheritance here means institutional succession and durable public infrastructure. ' +
  `${FOUNDATION_LICENCE_LABEL} remains the ongoing public licence; the seventy-year horizon names a duty of care to future practice. ` +
  'Formal wills, assignments, and succession instruments remain matters for counsel and entity formation. This page states the public intention while incorporation is prepared.'

export const CC_INHERITANCE_FOOTNOTE =
  'Citing the open specification under Creative Commons is free for non-commercial reference; commercial implementation remains separately licensed.'

export const CC_INHERITANCE_COMMITMENTS = Object.freeze([
  'Publish and keep the open field dictionary citable under Creative Commons while commercial layers stay clearly separated',
  'Treat long-horizon readability of landscape project records as a founding duty of twin-ready stewardship',
  'Advance incorporation and copyright assignment so the commons can outlast interim private stewardship',
  'Invite institutions and educators to cite the grammar now, so future practice inherits a living public record rather than a closed archive'
])

/** Compact home / overview blurb. */
export const CC_INHERITANCE_HOME_BLURB =
  'Creative Commons inheritance keeps the open landscape metadata grammar public so practitioners seventy years from now can still cite and check honest project records — stewardship succession under the Foundation’s digital twin potential.'

export const CC_INHERITANCE_ACTIONS = Object.freeze([
  { label: 'Digital twin potential', href: `${GOVERNANCE_PATH}#digital-twin-foundation` },
  { label: 'Licence', href: `${GOVERNANCE_PATH}#licence-sovereignty` },
  { label: 'Interim stewardship', href: `${GOVERNANCE_PATH}#interim-stewardship` },
  { label: 'How to cite', href: `${GOVERNANCE_PATH}#citation-guidance` },
  { label: 'Mission', href: `${GOVERNANCE_PATH}#draft-mission` },
  { label: 'Licence page', href: '/licence' }
])
