import { ARCHIVE_ORIGIN } from './site.js'
import {
  FOUNDATION_COMMERCIAL_CONTACT_PATH,
  FOUNDATION_SUPPORT_CONTACT_PATH,
  FEDERATION_SCHEMA_PORTAL_URL,
  GOVERNANCE_PATH,
  ADOPT_PATH,
  OPEN_STANDARD_GITHUB_TAG_URL,
  OPEN_STANDARD_GITHUB_URL,
  OPEN_STANDARD_GITHUB_UNAVAILABLE_NOTICE,
  TLA169_DISPLAY_ID,
  TLA185_DISPLAY_ID,
  TLA185_FIELD_COUNT,
  TLA185_REGISTRY_PREVIEW_FIELD_LIMIT,
  isOpenStandardGithubPubliclyAvailable
} from './foundationWing.js'
import { DIGITAL_TWIN_FOUNDATION_PATH } from './digitalTwinFoundation.js'

const ARCHIVE_SEAL_URL = `${ARCHIVE_ORIGIN}/archive-seal`
const ARCHIVE_AUTHORISED_URL = `${ARCHIVE_ORIGIN}/authorised`

export function buildFoundationHomeSections({
  fieldCount = TLA185_FIELD_COUNT,
  previewFieldLimit = TLA185_REGISTRY_PREVIEW_FIELD_LIMIT
} = {}) {
  return Object.freeze([
    {
      id: 'archive-seal',
      heading: 'Archive Seal',
      paragraphs: [
        `Open ${TLA185_DISPLAY_ID} grammar stays free to cite. Where a brief requires Landscape Archive–attested deliverables, ask for a licensed Archive package from an authorised organisation — and an Archive Seal when the brief specifies one.`,
        'Archive Seal is a renewable commercial attestation from The Landscape Archive Pty Ltd (period-bound marks and manifests). Authenticity checks are performed by Landscape Archive administrators on the commercial Archive site. Foundation Approved / Evidence Checker remain separate from Archive licensing.'
      ],
      bullets: [
        'Purchase Seal and compare plans on the Archive site',
        'Authorised organisations directory lists who may deliver licensed packages',
        'Founding member applications follow Archive pricing status (currently closed on the commercial site)',
        'Seal authenticity is admin-verified by Landscape Archive'
      ],
      actions: [
        { label: 'Purchase Archive Seal', href: ARCHIVE_SEAL_URL, external: true },
        { label: 'Seal information', href: '/seal-verifier' },
        { label: 'Authorised directory', href: ARCHIVE_AUTHORISED_URL, external: true }
      ]
    },
    {
      id: 'mission-draft',
      heading: 'Mission',
      paragraphs: [
        'The Landscape Archive Foundation is a digital infrastructure provider for landscape architecture communities.',
        'Draft public purpose: publish shared digital infrastructure — a field dictionary, Library-facing grammar, TLA-185 tools and packs, and evidence shapes — so living systems, design intent, and provenance remain citable across time.',
        'Mark Norlan Laririt founded this work from studio and research practice: botanical and ecological knowledge given the same documentary care as the drawing; digital methods that can be tested and improved; and educational pathways in which students and practitioners learn to bind representation to claim. The Archive grew from wanting authorship, evidence, and living systems to travel together.',
        'Landscape architecture already works at the intersection of land science, design judgement, technology, and public accountability. The Foundation’s draft mission therefore holds several layers at once: a shared dictionary; Library-facing grammar; tools and jurisdiction packs; evidence that can be inspected locally; and twin-ready interchange that improves through documented use.',
        'The Foundation is assembling and seeking funds toward a programme of work: a citable library of high-quality, artistic-grade three-dimensional plant models for landscape architecture communities. Those models are intended to support representation, teaching, and documented design intent, alongside the shared dictionary, Library-facing grammar, and evidence shapes.'
      ],
      bullets: [
        'Shared dictionary — one international field grammar that communities can cite without forking national schemas',
        'Library-facing grammar — structural definitions for taxon, site context, climate, and provenance; populated inventories stay licensed separately',
        'Tools and evidence — public validator, Evidence Checker, and open packs for local inspect',
        'Jurisdiction packs — bind the same field IDs to local codes, climate products, and disclosure regimes',
        'Digital advancement — testable schemas, integrity digests, and twin-ready interchange that improve through use',
        'Education — studio, university, and continuing pathways that teach records as part of design literacy'
      ],
      actions: [
        { label: 'Full mission (governance)', href: `${GOVERNANCE_PATH}#draft-mission` },
        { label: 'Adopt the standard', href: ADOPT_PATH }
      ]
    },
    {
      id: 'about-us',
      heading: 'About',
      paragraphs: [
        'The Landscape Archive Foundation provides digital infrastructure for landscape architecture communities: a shared dictionary, Library-facing grammar, tools, jurisdiction packs, and evidence. Landscape project records must remain legible across time — species, site context, evidence, restricted cultural material, and custody of synthetic assets.',
        `The Landscape Vault holds proprietary IP and, in the interim, stewards and powers the Foundation; The Landscape Archive Pty Ltd is the commercial operator (products, subscriptions, support), with landscapearchive.com.au as the Australian commercial hub. The Foundation — still unincorporated — may, upon incorporation, help steward the open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} commons under CC BY-NC-ND 4.0. EBDA and ELDX remain two further, separate institutional asks.`
      ],
      actions: [
        { label: 'Governance', href: GOVERNANCE_PATH },
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH }
      ]
    },
    {
      id: 'truth-telling',
      heading: 'Truth-telling',
      paragraphs: [
        'Implicit claims — “native,” “climate resilient,” “sustainable,” “culturally appropriate” — are stated precisely through documented fields: taxon IDs, banded climate context, evidence links, sensitivity classes, and synthetic-asset lineage.',
        'The Foundation defines how disclosure is encoded. Substantive verification remains with project teams and the institutions that govern them.'
      ],
      actions: [{ label: 'Truth-telling charter', href: `${GOVERNANCE_PATH}#truth-telling` }]
    },
    {
      id: 'use-the-standard',
      heading: 'Specification',
      paragraphs: [
        `${TLA185_DISPLAY_ID} documents ${fieldCount} elements across taxonomy, site context, climate screening, risk, sustainability, cultural sensitivity, and BIM interchange. ${TLA169_DISPLAY_ID} remains supported for legacy exchange. The open field dictionary is the gravity well: free public grammar under CC BY-NC-ND 4.0; populated inventories and client records stay in licensed datasets.`,
        'The public validator and Evidence Checker inspect files locally in the browser. They do not issue Archive Seal, Foundation Approved, or government approval. Draft dictionary and registry remain available for citation.',
        ...(isOpenStandardGithubPubliclyAvailable()
          ? [
              'Canonical specification, JSON Schema modules, and examples are on GitHub and the schema portal. GitHub is authoritative.'
            ]
          : [OPEN_STANDARD_GITHUB_UNAVAILABLE_NOTICE])
      ],
      actions: [
        ...(isOpenStandardGithubPubliclyAvailable()
          ? [
              { label: 'Canonical specification', href: OPEN_STANDARD_GITHUB_TAG_URL, external: true },
              { label: 'Repository', href: OPEN_STANDARD_GITHUB_URL, external: true }
            ]
          : []),
        { label: 'Open field dictionary', href: `${FEDERATION_SCHEMA_PORTAL_URL}/dictionary`, external: true },
        { label: 'Field registry', href: '/registry' },
        { label: 'Adopt the standard', href: ADOPT_PATH },
        { label: 'Licence & scope', href: '/licence' }
      ]
    },
    {
      id: 'governance',
      heading: 'Governance and licence',
      paragraphs: [
        'The Landscape Archive Foundation is intended as an independent digital-infrastructure steward that may, upon incorporation, help hold a digital twin commons for landscape architecture. In the interim the open grammar remains published here, stewarded and powered by The Landscape Vault Pty Ltd.',
        'Public specification and schema documentation: CC BY-NC-ND 4.0. Library, Hub, Landscape Archive Tools desktop apps, Archive Seal, Studio+™, Data API, and populated datasets are licensed separately and are not under Creative Commons.'
      ],
      actions: [
        { label: 'Governance', href: GOVERNANCE_PATH },
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH },
        { label: 'Licence & scope', href: '/licence' }
      ]
    },
    {
      id: 'commercial',
      heading: 'Commercial implementation',
      paragraphs: [
        'The field dictionary stays free to cite. Seats, Library depth, Landscape Archive Tools desktop apps, BIM / Hub delivery, Seal attestation, Evidence/compliance paths, and (when cleared) Data API / OEM redistribution are licensed through The Landscape Archive Pty Ltd under Archive Terms. See Archive Terms for free vs paid posture.',
        'Foundation Approved will denote open-specification conformance when criteria and validators are published — not a live self-serve product today. It remains distinct from Archive Certified, a paid vendor credential, and from Archive Seal.'
      ],
      actions: [
        { label: 'Commercial licensing', href: FOUNDATION_COMMERCIAL_CONTACT_PATH, external: true },
        { label: 'Licence & scope', href: '/licence' },
        { label: 'Responsibility split', href: GOVERNANCE_PATH }
      ]
    },
    {
      id: 'support',
      heading: 'Support the standard',
      paragraphs: [
        'Due to our incorporation status, voluntary contribution intake has been taken down.',
        'The Foundation is not yet an independent incorporated entity. We are not accepting bank transfers, donations, or public fundraising on this site until that structure is in place.',
        `Referencing ${TLA185_DISPLAY_ID} or ${TLA169_DISPLAY_ID} under CC BY-NC-ND 4.0 remains free and requires no payment.`
      ],
      bullets: [
        'Donation and bank-transfer details are withdrawn for now.',
        'Tax-deductible treatment, if any, would apply only after independent entity formation and any applicable DGR registration.',
        'For institutional partnerships or funding conversations after incorporation, use a foundation enquiry.'
      ],
      actions: [
        { label: 'Status on Support page', href: '/support' },
        { label: 'Foundation enquiry', href: FOUNDATION_SUPPORT_CONTACT_PATH, external: true }
      ]
    }
  ])
}
