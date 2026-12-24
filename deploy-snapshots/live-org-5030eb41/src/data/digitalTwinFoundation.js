/**
 * Digital twin potential — The Landscape Archive Foundation may, once incorporated,
 * help steward twin-ready open grammar for landscape architecture.
 * Soft tone: potential beside professional institutes, not a claim to replace them.
 * EBDA and ELDX remain distinct institutional instruments.
 */

import {
  GOVERNANCE_PATH,
  TLA185_DISPLAY_ID,
  TLA169_DISPLAY_ID
} from './foundationWing.js'
import { INSTITUTIONAL_ASKS_PATH } from './institutionalAsks.js'
import { CC_INHERITANCE_PATH } from './creativeCommonsInheritance.js'
import { PLATFORM_ADOPTION_PATH } from './platformAdoptionInitiative.js'

export const DIGITAL_TWIN_FOUNDATION_SECTION_ID = 'digital-twin-foundation'
export const DIGITAL_TWIN_FOUNDATION_PATH = `${GOVERNANCE_PATH}#${DIGITAL_TWIN_FOUNDATION_SECTION_ID}`
export const DIGITAL_TWIN_FOUNDATION_HEADING = 'Digital twin potential'

export const DIGITAL_TWIN_FOUNDATION_WORKING_NAME =
  'The Landscape Archive Foundation as a possible steward of landscape architecture’s digital twin commons'

export const DIGITAL_TWIN_FOUNDATION_STATUS_LINE =
  'Draft potential under consultation. The Foundation is not yet an independent incorporated entity.'

/**
 * @typedef {{
 *   id: string,
 *   label: string,
 *   note: string
 * }} DigitalTwinFoundationFocus
 */

export const DIGITAL_TWIN_FOUNDATION_FOCI = Object.freeze([
  {
    id: 'one-entity',
    label: 'One Foundation path',
    note: 'Because the Foundation is not yet incorporated, one possible path is that it helps hold open grammar, twin-ready interchange, and Creative Commons inheritance as public infrastructure — if incorporation and institutional conversation allow.'
  },
  {
    id: 'grammar',
    label: 'Open grammar',
    note: `Publish and renew the public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} field dictionary, schemas, and conformance rules as citable infrastructure for landscape digital twins and project records.`
  },
  {
    id: 'commons',
    label: 'Creative Commons inheritance',
    note: 'Keep the open licence alive across generations so practitioners seventy years from now can still cite, teach, and check honest records.'
  },
  {
    id: 'profession',
    label: 'Shared with the profession',
    note: 'This potential is metadata and twin-commons infrastructure for practitioners, educators, and institutions — offered for citation and conversation, with membership and accreditation remaining where they already belong.'
  },
  {
    id: 'orbit',
    label: 'Beside EBDA and ELDX',
    note: 'EBDA supplies public-interest authority gravity; ELDX supplies cross-border exchange. Both remain separate instruments that could orbit a twin commons.'
  }
])

export const DIGITAL_TWIN_FOUNDATION_INTRO =
  'One potential path for The Landscape Archive Foundation — still unincorporated — is to help steward a digital twin commons for landscape architecture: open grammar, twin-ready interchange, and long-horizon Creative Commons inheritance. Shared digital infrastructure and technical commons could live in one public entity if incorporation and conversation with the profession allow.'

export const DIGITAL_TWIN_FOUNDATION_BODY =
  `Today the open ${TLA185_DISPLAY_ID} specification remains published on this site under interim stewardship while incorporation is prepared. ` +
  'The Foundation’s centre is shared digital infrastructure for landscape architecture communities: dictionary, packs, tools, and evidence. A twin-ready grammar would be a technical charge in that service: definitions that can be checked, not assumed. ' +
  'Commercial Archive products and Vault proprietary IP stay outside the Foundation layer. EBDA and ELDX remain two further, separate institutional instruments.'

export const DIGITAL_TWIN_FOUNDATION_COMMITMENTS = Object.freeze([
  'Explore incorporation so the Foundation can help steward landscape architecture’s digital twin commons in public',
  'Publish and renew the open field dictionary as twin-ready public infrastructure',
  'Herald Creative Commons inheritance for landscape project records across generations',
  'Invite dialogue with educators, practices, and institutions on shared grammar and lasting project accountability',
  'Keep EBDA and ELDX as two separate institutional instruments beside that commons'
])

export const DIGITAL_TWIN_FOUNDATION_ACTIONS = Object.freeze([
  { label: 'Founding warrant', href: `${GOVERNANCE_PATH}#founding-warrant` },
  { label: 'Creative Commons inheritance', href: CC_INHERITANCE_PATH },
  { label: 'Landscape-native software', href: PLATFORM_ADOPTION_PATH },
  { label: 'Institutional asks (EBDA / ELDX)', href: INSTITUTIONAL_ASKS_PATH },
  { label: 'Open field dictionary', href: 'https://schema.landscapearchive.org/dictionary', external: true },
  { label: 'Licence & scope', href: '/licence' }
])
