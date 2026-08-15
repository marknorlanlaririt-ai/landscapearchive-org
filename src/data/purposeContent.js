/**
 * Draft intended public purpose — The Landscape Archive Foundation.
 * Digital infrastructure for landscape architecture communities; proposed
 * twin-commons steward upon incorporation. EBDA/ELDX remain separate instruments.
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
        'The sections below describe draft public purpose for consultation while incorporation is prepared.',
        'The Landscape Archive Foundation is a digital infrastructure provider for landscape architecture communities: a shared field dictionary, Library-facing grammar, TLA-185 / TLA-169 interchange, tools, jurisdiction packs, and evidence shapes. In the interim it is stewarded and powered by The Landscape Vault Pty Ltd; correspondence and commercial operations are through The Landscape Archive Pty Ltd.'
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
        'Mark Norlan Laririt founded this work from years in landscape architectural practice and research, asking how ecological knowledge, design intent, and project claims can remain legible in lasting records. The Archive grew from a wish that authorship, botanical evidence, and living-systems claims travel with the same documentary care as the drawing.',
        'He built toward an archive so meaning could keep a trace — so claims, methods, and evidence stay readable across decades of growth, maintenance, and institutional memory. That history is the warrant. The public purpose is larger than one life: shared digital infrastructure so the discipline can advance ecological literacy, digital method, and education while keeping its records inspectable for those who inherit the work.',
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
        'The Landscape Archive Foundation is a digital infrastructure provider for landscape architecture communities.',
        'Intended mission: publish and maintain open, citable digital infrastructure so practices, educators, agencies, and allied teams can share one dictionary, cite Library and project records, inspect evidence, and bind local codes through jurisdiction packs. The Foundation holds grammar, tools, and packs — not a social-care remit, and not a membership institute.',
        `Landscape architecture interprets living systems under uncertainty. Draft ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} fields exist so botanical identity, site context, climate screening, cultural protocol, and synthetic lineage can be stated with method notes — knowledge that can be taught, tested, and revised in public.`,
        'Draft public commitments for consultation:'
      ],
      bullets: [
        'Shared dictionary — one international field grammar (TLA-185 / TLA-169) that communities can cite without forking national schemas',
        'Library-facing grammar — structural definitions for botanical, site, climate, and provenance claims; populated inventories stay licensed separately',
        'Tools and evidence — public validator, Evidence Checker, and open packs for local inspect; not Archive Seal or Foundation Approved',
        'Jurisdiction packs — bind the same field IDs to local codes, climate products, and disclosure regimes',
        'Digital testing and advancement — renew schemas, integrity digests, and twin-ready interchange through documented use and open critique',
        'Education — studio, university, and continuing pathways that treat metadata and representation as part of design literacy',
        'Digital twin potential — upon incorporation, help hold open grammar, Creative Commons inheritance, and twin-ready interchange as shared public infrastructure',
        'Continuity — keep the open grammar and citation path available so later project teams can still read, teach, and check records'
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
        'Intended users of this infrastructure are landscape architecture communities that need a shared, vendor-neutral reference — practices, educators, agencies, and allied teams. No beneficiary services or enrolment programmes are offered today.'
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
        'Live work includes publishing the open specification, governance pages, and adoption language. Awards and volunteer coordination are in preparation.',
        'Future activities require independent entity formation and Council approval. Grants, paid services, and overseas branch operations are not active.'
      ],
      bullets: [
        'Live: digital-infrastructure mission pages, open-specification publishing, adoption and citation language',
        'In preparation: awards, volunteer onboarding, public briefings on dictionary, packs, and evidence tools',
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
