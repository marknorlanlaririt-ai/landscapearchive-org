/**
 * Institutional asks — EBDA and ELDX remain two separate instruments.
 * They orbit the Foundation’s proposed digital twin commons; they are not that commons.
 */

import { GOVERNANCE_PATH, TLA169_DISPLAY_ID, TLA185_DISPLAY_ID } from './foundationWing.js'
import { TLAVIS_DISPLAY_ID, TLAVIS_LICENCE_LABEL } from './tlaVis.js'

export const INSTITUTIONAL_ASKS_SECTION_ID = 'institutional-asks'
export const INSTITUTIONAL_ASKS_PATH = `${GOVERNANCE_PATH}#${INSTITUTIONAL_ASKS_SECTION_ID}`
export const INSTITUTIONAL_ASKS_HEADING = 'Institutional asks'

export const INSTITUTIONAL_ASKS_STATUS_LINE =
  'Public asks in formation under consultation. EBDA and ELDX remain two distinct instruments.'

/**
 * @typedef {{
 *   id: string,
 *   shortName: string,
 *   fullName: string,
 *   definition: string
 * }} InstitutionalAsk
 */

/** @type {readonly InstitutionalAsk[]} */
export const INSTITUTIONAL_ASKS = Object.freeze([
  {
    id: 'ebda',
    shortName: 'EBDA',
    fullName: 'The Ecological & Built-Environment Data Authority (EBDA)',
    definition:
      `A proposed public-interest stewardship instrument for ecological and built-environment data conformance, disclosure shape, and standards gravity that orbits ${TLA185_DISPLAY_ID}. ` +
      'The Foundation asks for EBDA as institutional weight beside the open grammar.'
  },
  {
    id: 'eldx',
    shortName: 'ELDX',
    fullName: 'The International Land-Data Exchange (ELDX)',
    definition:
      'A proposed cross-border interchange for land and landscape project records under the open metadata grammar. ' +
      'The Foundation asks for ELDX as exchange infrastructure — separate from EBDA.'
  }
])

export const INSTITUTIONAL_ASKS_INTRO =
  'Beside the potential that The Landscape Archive Foundation helps steward a digital twin commons upon incorporation, the Foundation names two further institutional instruments. ' +
  'EBDA and ELDX remain separate. Both are stewardship goals and public asks for consultation.'

export const INSTITUTIONAL_ASKS_FOOTNOTE =
  'These asks sit with the Foundation’s public agenda. They are distinct from Archive Seal, commercial Archive products, Vault proprietary IP, and from the Foundation’s digital twin potential. ' +
  `Licence for the ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification remains CC BY-NC-ND 4.0; ${TLAVIS_DISPLAY_ID} is published under ${TLAVIS_LICENCE_LABEL}.`

/** Compact home / standards band copy (one short paragraph). */
export const INSTITUTIONAL_ASKS_HOME_BLURB =
  'The Foundation also asks for two separate instruments: ' +
  'the Ecological & Built-Environment Data Authority (EBDA) for public-interest data stewardship gravity, ' +
  'and the International Land-Data Exchange (ELDX) for cross-border land/landscape interchange under open metadata.'
