/**
 * Draft intended public purpose — The Landscape Archive Foundation.
 * Public mission lives in site.js (FOUNDATION_MISSION). EBDA/ELDX remain separate instruments.
 */

import {
  FOUNDATION_GOVERNANCE_UPDATES_FRAGMENT,
  FOUNDATION_SUPPORT_CONTACT_PATH,
  SUPPORT_PATH,
  TLA185_DISPLAY_ID,
  TLA169_DISPLAY_ID
} from './foundationWing.js'
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_MODULE_COUNT,
  TLAVIS_PATH,
  TLAVIS_TERM_COUNT
} from './tlaVis.js'
import { DIGITAL_TWIN_FOUNDATION_PATH } from './digitalTwinFoundation.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'
import { INSTITUTIONAL_ASKS_PATH } from './institutionalAsks.js'
import {
  ARCHIVE_FOUNDATION_INTERIM_STEWARDSHIP,
  ARCHIVE_RECORD_UTILITY_LINE,
  FOUNDATION_MISSION,
  FOUNDATION_MISSION_SUPPORT,
  FOUNDATION_SCALE_INFRASTRUCTURE
} from './site.js'

/**
 * Draft intended public purpose — incorporation-readiness framing for consultation.
 */
export function buildFoundationIntendedPurposeSections() {
  return Object.freeze([
    {
      id: 'intended-purpose',
      heading: 'Intended public purpose (draft)',
      paragraphs: [
        'The sections below describe draft public purpose for consultation while incorporation is prepared.',
        `${FOUNDATION_MISSION} ${FOUNDATION_MISSION_SUPPORT}`,
        FOUNDATION_SCALE_INFRASTRUCTURE,
        `In the interim the Foundation is stewarded and powered by The Landscape Vault Pty Ltd; correspondence and commercial operations are through The Landscape Archive Pty Ltd. Open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar and the ${TLAVIS_DISPLAY_ID} visualisation grammar remain published here.`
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
        'The Landscape Archive grew from landscape architectural practice and research: a question of how ecological knowledge, design intent, and project claims remain legible in lasting records. Authorship, botanical evidence, and living-systems claims are treated with the same documentary care as the drawing.',
        'Intellectual property is held by The Landscape Vault Pty Ltd and commercially licensed by The Landscape Archive Pty Ltd. It is not the property of any professional institute, association, or working group.',
        'The public work is the archive and plant library, together with teaching how a plant reads. Claims, methods, and evidence are intended to remain readable across decades of growth, maintenance, and institutional memory.'
      ],
      actions: [
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH }
      ]
    },
    {
      id: 'draft-mission',
      heading: 'Mission',
      paragraphs: [
        FOUNDATION_MISSION,
        FOUNDATION_MISSION_SUPPORT,
        'It does not register, license, or accredit landscape architects. It is not a social-care remit, and not a membership institute.'
      ],
      bullets: [
        LICENSING_PRODUCT_COPY_HELD
          ? `Archive and plant library — field grammar and citation on this site. ${LICENSING_ENQUIRY_LINE}`
          : 'Archive and plant library — field grammar and citation on this site; filled Library on the Archive site',
        `Visualisation learning — ${TLAVIS_DISPLAY_ID}, ${TLAVIS_TERM_COUNT} terms across ${TLAVIS_MODULE_COUNT} modules, ${TLAVIS_LICENCE_LABEL}, no membership`,
        'Teaching and Teaching Studio',
        LICENSING_PRODUCT_COPY_HELD
          ? `${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} field grammar remains published here for citation. ${LICENSING_ENQUIRY_LINE}`
          : `${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} field grammar remains published here for citation; populated inventories stay licensed separately`
      ]
    },
    {
      id: 'draft-mission-boundaries',
      heading: 'Mission boundaries',
      paragraphs: [
        ARCHIVE_RECORD_UTILITY_LINE,
        ARCHIVE_FOUNDATION_INTERIM_STEWARDSHIP,
        'This site does not offer shares, equity, options, or other investment products in The Landscape Archive Pty Ltd, The Landscape Vault Pty Ltd, or the Foundation.',
        LICENSING_PRODUCT_COPY_HELD
          ? `Open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar remains published here under interim stewardship. ${LICENSING_ENQUIRY_LINE}`
          : `Open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar remains published here under interim stewardship. Commercial seats and Archive Seal renewals on the Australian hub fund product labour separately.`,
        'Foundation incorporation, any future endowment, and related capital structures remain matters for counsel and entity formation.'
      ],
      actions: [
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH },
        { label: `${TLAVIS_DISPLAY_ID} grammar`, href: TLAVIS_PATH },
        { label: 'Institutional asks', href: INSTITUTIONAL_ASKS_PATH },
        { label: 'Foundation Approved vs Archive Seal', href: '/foundation-approved' },
        { label: 'Support the standard', href: SUPPORT_PATH },
        { label: 'Adoption / procurement sentence', href: '/adopt#procurement-sentence' }
      ]
    },
    {
      id: 'draft-beneficiaries',
      heading: 'Intended beneficiaries',
      paragraphs: [
        'Intended users of this infrastructure are landscape architecture communities that need a shared, vendor-neutral reference: practices, educators, agencies, and allied teams. No beneficiary services or enrolment programmes are offered today.'
      ],
      bullets: [
        'Practices, educators, and students who need a citable dictionary and inspectable project records',
        'Researchers and open-data communities supplying taxonomic and environmental evidence behind botanical fields',
        'Indigenous knowledge holders whose protocol governs restricted cultural material and whose authority must remain clear in disclosure',
        'Public agencies and practices that cite open planting metadata in procurement, handover, and digital twin programmes',
        'Institutions that bind the same field IDs through jurisdiction packs rather than forking a national schema'
      ]
    },
    {
      id: 'draft-activities',
      heading: 'Activities',
      paragraphs: [
        'Live work includes the archive and plant-library pages, visualisation grammar, teaching material, and open-specification publishing. Volunteer coordination is in preparation.',
        'Future activities require independent entity formation and Council approval. Grants, paid services, and overseas branch operations are not active.'
      ],
      bullets: [
        'Live: archive and plant-library pages, visualisation grammar, teaching material, open-specification publishing',
        'In preparation: volunteer onboarding, public briefings on dictionary, packs, and evidence tools',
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
        'The Landscape Archive Foundation is not yet incorporated. Voluntary support sustains specification maintenance, catalogue integrity, documentation, hosting, and governance preparation.',
        `Referencing ${TLA185_DISPLAY_ID} remains free under CC BY-NC-ND 4.0, and implementing ${TLAVIS_DISPLAY_ID} remains free under ${TLAVIS_LICENCE_LABEL} with attribution. Contributions received on an interim basis are processed by The Landscape Archive Pty Ltd and are not tax-deductible today.`
      ],
      bullets: [
        'Today: Foundation enquiry desk (see Support the standard)',
        'Future: donations, grants, and sponsorships when entity structure allows',
        `Commercial implementation of ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} remains licensed through The Landscape Archive Pty Ltd; ${TLAVIS_DISPLAY_ID} does not require that licence`
      ],
      actions: [
        { label: 'Support the standard', href: SUPPORT_PATH },
        {
          label: 'Foundation enquiry',
          href: FOUNDATION_SUPPORT_CONTACT_PATH,
          external: true
        }
      ]
    }
  ])
}
