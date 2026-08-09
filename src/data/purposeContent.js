/**
 * Draft intended public purpose — The Landscape Archive Foundation.
 * Human / professional warrant; proposed to become the digital twin steward
 * upon incorporation. EBDA/ELDX remain separate instruments.
 */

import {
  FOUNDATION_GOVERNANCE_UPDATES_FRAGMENT,
  FOUNDATION_SUPPORT_CONTACT_PATH,
  SUPPORT_PATH,
  TLA185_DISPLAY_ID,
  TLA169_DISPLAY_ID
} from './foundationWing.js'
import { DIGITAL_TWIN_FOUNDATION_PATH } from './digitalTwinFoundation.js'
import { INSTITUTIONAL_ASKS_PATH } from './institutionalAsks.js'

/**
 * Draft intended public purpose — incorporation-readiness framing for consultation.
 */
export function buildFoundationIntendedPurposeSections() {
  return Object.freeze([
    {
      id: 'intended-purpose',
      heading: 'Intended public purpose (draft)',
      paragraphs: [
        'The sections below describe draft charitable scope for consultation while incorporation is prepared.',
        'The Landscape Archive Foundation is rooted in lived history in landscape practice, and charged with dignity, labour, liability, visibility, and care for people whose work on land should remain legible in the record. In the interim it is stewarded and powered by The Landscape Vault Pty Ltd; correspondence and commercial operations are through The Landscape Archive Pty Ltd.'
      ],
      actions: [
        {
          label: 'Governance updates',
          href: FOUNDATION_GOVERNANCE_UPDATES_FRAGMENT
        }
      ]
    },
    {
      id: 'founding-warrant',
      heading: 'Founding warrant',
      paragraphs: [
        'Mark Norlan Laririt founded this work from years in landscape architectural practice and research, asking how ecological knowledge, design intent, and the people who make places can remain legible in lasting project records. The Archive grew from a wish that authorship, botanical evidence, and living-systems claims travel with the same care as the drawing.',
        'He built toward an archive so meaning could keep a trace — so labour, claims, and care for land stay readable across decades of growth, maintenance, and institutional memory. That history is the warrant. The public purpose is larger than one life: a discipline that advances ecological literacy, digital method, education, and professional capacity while keeping its people and its claims visible for those who inherit the work.',
        'One potential that follows is that this same Foundation, once incorporated, could help steward a digital twin commons for landscape architecture — open grammar for a durable record of place, in conversation with the wider profession.'
      ],
      actions: [
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH }
      ]
    },
    {
      id: 'draft-mission',
      heading: 'Mission',
      paragraphs: [
        'The Landscape Archive Foundation exists to create a digital institute of landscape architecture.',
        'Intended mission: advance environmental and social benefit through landscape architecture as an ecological, cultural, educational, and digital discipline — protecting professional dignity, fair labour, clear liability, and visibility in the record of land and place; publishing open, twin-ready grammar; and strengthening the educational and economic conditions under which the profession can grow.',
        `Landscape architecture interprets living systems under uncertainty. Draft ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} fields exist so botanical identity, site context, climate screening, cultural protocol, and synthetic lineage can be stated with method notes — knowledge that can be taught, tested, and revised in public.`,
        'Draft public commitments for consultation:'
      ],
      bullets: [
        'Ecological knowledge — encode taxon, habitat, climate, and performance claims with clear method and evidence',
        'Digital testing and advancement — renew schemas, integrity digests, and twin-ready interchange through documented use and open critique',
        'Education — support studio, university, and continuing pathways that treat metadata and representation as part of design literacy',
        'Professional economy — recognise skilled labour and shared infrastructure that keep practices, agencies, and research programmes viable',
        'Visibility and liability — keep authorship and responsibility legible in lasting project and asset records',
        'Safety and dignity — support conditions in which people and their contributions remain visible and respected in the professional record',
        'Digital twin potential — upon incorporation, help hold open grammar, Creative Commons inheritance, and twin-ready interchange as shared public infrastructure',
        'Inheritance — keep a path open for future practitioners to inherit a profession that still remembers its people, places, and methods'
      ]
    },
    {
      id: 'draft-mission-boundaries',
      heading: 'Mission boundaries',
      paragraphs: [
        'This site does not offer shares, equity, options, or other investment products in The Landscape Archive Pty Ltd, The Landscape Vault Pty Ltd, or the Foundation.',
        `Open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar remains published here under interim stewardship. One incorporation potential is that The Landscape Archive Foundation helps steward that twin-ready commons in public, as shared infrastructure for the profession. Commercial seats and Archive Seal renewals on the Australian hub fund ongoing product labour separately.`,
        'Foundation incorporation, any future endowment, and related capital structures remain matters for counsel and entity formation.'
      ],
      actions: [
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH },
        { label: 'Institutional asks', href: INSTITUTIONAL_ASKS_PATH },
        { label: 'Foundation Approved vs Archive Seal', href: '/foundation-approved' },
        { label: 'Support status', href: SUPPORT_PATH },
        { label: 'Adoption / procurement sentence', href: '/adopt#procurement-sentence' }
      ]
    },
    {
      id: 'draft-beneficiaries',
      heading: 'Intended beneficiaries',
      paragraphs: [
        'Intended beneficiaries are people whose labour, liability, and authorship shape landscape practice — and communities who inherit places when those people are gone from the job. No beneficiary services or enrolment programmes are offered today.'
      ],
      bullets: [
        'Practitioners, educators, and students — including women and those shaping the future of landscape architecture education — who need authorship and risk to remain legible in the record',
        'Workers whose site knowledge and contribution should survive project packages and institutional memory',
        'Indigenous knowledge holders whose protocol governs restricted cultural material and whose authority must remain clear in disclosure',
        'Public agencies and practices seeking honest liability and visibility in landscape records',
        'Communities and publics who benefit when people and places remain legible in lasting records'
      ]
    },
    {
      id: 'draft-activities',
      heading: 'Activities',
      paragraphs: [
        'Live work includes publishing the open specification, governance pages, and adoption language. Awards and volunteer coordination are in preparation.',
        'Future activities require independent entity formation and Council approval. Grants, paid services, and overseas branch operations are not active.'
      ],
      bullets: [
        'Live: professional mission pages, open-specification publishing, adoption and citation language',
        'In preparation: awards, volunteer onboarding, public briefings on labour, liability, and visibility',
        'Potential at incorporation: The Landscape Archive Foundation helping steward a digital twin commons for landscape architecture',
        'Institutional asks (separate instruments): Ecological & Built-Environment Data Authority (EBDA); International Land-Data Exchange (ELDX)',
        'Landscape-native software initiative: in-studio coding knowledge and native tools for landscape architecture',
        'Later / separate: grants and scholarships after entity formation; Archive Certified training via Archive commercial channels'
      ]
    },
    {
      id: 'draft-funding',
      heading: 'Funding',
      paragraphs: [
        'Due to our incorporation status, voluntary contribution intake has been taken down. The Foundation is not yet an independent incorporated entity, so we are not accepting bank transfers, donations, or public fundraising on this site.',
        `Referencing the open ${TLA185_DISPLAY_ID} specification remains free under CC BY-NC-ND 4.0. For institutional partnerships or funding conversations after incorporation, contact us.`
      ],
      bullets: [
        'Today: contribution intake paused (see Support page)',
        'Future: donations, grants, and sponsorships when entity structure allows',
        'Commercial implementation remains licensed through The Landscape Archive Pty Ltd'
      ],
      actions: [
        { label: 'Support status', href: SUPPORT_PATH },
        {
          label: 'Foundation enquiry',
          href: FOUNDATION_SUPPORT_CONTACT_PATH,
          external: true
        }
      ]
    }
  ])
}
