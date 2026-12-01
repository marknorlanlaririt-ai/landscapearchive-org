import {
  ARCHIVE_FOUNDATION_INTERIM_STEWARDSHIP,
  ARCHIVE_ORIGIN,
  ARCHIVE_RECORD_UTILITY_LINE,
  FOUNDATION_MISSION,
  FOUNDATION_MISSION_SUPPORT,
  FOUNDATION_SCALE_INFRASTRUCTURE
} from './site.js'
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
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_PATH
} from './tlaVis.js'
import { DIGITAL_TWIN_FOUNDATION_PATH } from './digitalTwinFoundation.js'
import {
  LICENSING_ENQUIRY_ACTION,
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'
import {
  FURTHER_HOLDINGS_BULLETS,
  FURTHER_HOLDINGS_FACTS,
  FURTHER_HOLDINGS_HEADING,
  FURTHER_HOLDINGS_NOTE_PATH,
  FURTHER_HOLDINGS_PARAGRAPHS,
  FURTHER_HOLDINGS_SECTION_ID,
  FURTHER_HOLDINGS_STATUS_LINE
} from './furtherHoldings.js'

const ARCHIVE_SEAL_URL = `${ARCHIVE_ORIGIN}/archive-seal`
const ARCHIVE_AUTHORISED_URL = `${ARCHIVE_ORIGIN}/authorised`

export function buildFoundationHomeSections({
  fieldCount = TLA185_FIELD_COUNT,
  previewFieldLimit = TLA185_REGISTRY_PREVIEW_FIELD_LIMIT
} = {}) {
  return Object.freeze([
    {
      id: 'archive-seal',
      heading: LICENSING_PRODUCT_COPY_HELD ? 'Licensing enquiries' : 'Archive Seal',
      paragraphs: LICENSING_PRODUCT_COPY_HELD
        ? [
            `Open ${TLA185_DISPLAY_ID} grammar stays free to cite.`,
            LICENSING_ENQUIRY_LINE
          ]
        : [
            `Open ${TLA185_DISPLAY_ID} grammar stays free to cite. Where a brief requires Landscape Archive attested deliverables, ask for a licensed Archive package from an authorised organisation, and an Archive Seal when the brief specifies one.`,
            'Archive Seal is a renewable commercial attestation from The Landscape Archive Pty Ltd (period-bound marks and manifests). Authenticity checks are performed by Landscape Archive administrators on the commercial Archive site. Foundation Approved and Evidence Checker remain separate from Archive licensing.'
          ],
      bullets: LICENSING_PRODUCT_COPY_HELD
        ? []
        : [
            'Purchase Seal and compare plans on the Archive site',
            'Authorised organisations directory lists who may deliver licensed packages',
            'Founding member applications follow Archive pricing status (currently closed on the commercial site)',
            'Seal authenticity is admin-verified by Landscape Archive'
          ],
      actions: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_ACTION]
        : [
            { label: 'Purchase Archive Seal', href: ARCHIVE_SEAL_URL, external: true },
            { label: 'Seal information', href: '/seal-verifier' },
            { label: 'Authorised directory', href: ARCHIVE_AUTHORISED_URL, external: true }
          ]
    },
    {
      id: 'mission-draft',
      heading: 'Mission',
      paragraphs: [FOUNDATION_MISSION, FOUNDATION_MISSION_SUPPORT, FOUNDATION_SCALE_INFRASTRUCTURE],
      bullets: [
        'Archive and plant library — field grammar and citation on this site; filled Library on the Archive site',
        'Visualisation learning — TLA-VIS under CC BY 4.0, no membership required',
        'Teaching and Teaching Studio'
      ],
      actions: [
        { label: 'Mission on Governance', href: `${GOVERNANCE_PATH}#draft-mission` },
        { label: 'Adopt the standard', href: ADOPT_PATH }
      ]
    },
    {
      id: 'about-us',
      heading: 'About',
      paragraphs: [
        FOUNDATION_MISSION,
        FOUNDATION_MISSION_SUPPORT,
        ARCHIVE_RECORD_UTILITY_LINE,
        ARCHIVE_FOUNDATION_INTERIM_STEWARDSHIP,
        `The Landscape Vault holds proprietary IP and, in the interim, stewards and powers the Foundation. The Landscape Archive Pty Ltd is the commercial operator (products, subscriptions, support), with landscapearchive.com.au as the Australian commercial hub. The Foundation is not yet incorporated. EBDA and ELDX remain two further, separate institutional asks.`,
        'This work is authored by The Landscape Archive. Intellectual property is held by The Landscape Vault Pty Ltd and commercially licensed by The Landscape Archive Pty Ltd. It is not the property of any professional institute, association, or working group.',
        FOUNDATION_SCALE_INFRASTRUCTURE,
        LICENSING_PRODUCT_COPY_HELD
          ? `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar is by licence. Citation, contribution, or institutional interest does not assign ownership. ${LICENSING_ENQUIRY_LINE}`
          : `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar, and use of compiled plant kits, Library fill, and Studio+ catalogue models, is by licence or purchase. Citation, contribution, or institutional interest does not assign ownership.`
      ],
      actions: [
        { label: 'Governance', href: GOVERNANCE_PATH },
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH },
        { label: 'Further holdings', href: `#${FURTHER_HOLDINGS_SECTION_ID}` }
      ]
    },
    {
      id: FURTHER_HOLDINGS_SECTION_ID,
      heading: FURTHER_HOLDINGS_HEADING,
      paragraphs: [...FURTHER_HOLDINGS_PARAGRAPHS, FURTHER_HOLDINGS_STATUS_LINE],
      facts: [...FURTHER_HOLDINGS_FACTS],
      bullets: [...FURTHER_HOLDINGS_BULLETS],
      actions: [
        { label: 'Field Note', href: FURTHER_HOLDINGS_NOTE_PATH },
        { label: 'Governance', href: GOVERNANCE_PATH },
        { label: 'Licence & scope', href: '/licence' }
      ]
    },
    {
      id: 'truth-telling',
      heading: 'Truth-telling',
      paragraphs: [
        'Implicit claims such as “native,” “climate resilient,” “sustainable,” and “culturally appropriate” are stated precisely through documented fields: taxon IDs, banded climate context, evidence links, sensitivity classes, and synthetic-asset lineage.',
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
        LICENSING_PRODUCT_COPY_HELD
          ? `${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification and schema documentation: CC BY-NC-ND 4.0. ${TLAVIS_DISPLAY_ID}, the plant visualisation grammar: ${TLAVIS_LICENCE_LABEL}, with the name and conformance mark retained. ${LICENSING_ENQUIRY_LINE}`
          : `${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification and schema documentation: CC BY-NC-ND 4.0. ${TLAVIS_DISPLAY_ID}, the plant visualisation grammar: ${TLAVIS_LICENCE_LABEL}, with the name and conformance mark retained. Library, Hub, Landscape Archive Tools desktop apps, Archive Seal, Studio+™, Data API, the plant engine, and populated datasets are licensed separately and are not under Creative Commons.`
      ],
      actions: [
        { label: 'Governance', href: GOVERNANCE_PATH },
        { label: `${TLAVIS_DISPLAY_ID} grammar`, href: TLAVIS_PATH },
        { label: 'Digital twin potential', href: DIGITAL_TWIN_FOUNDATION_PATH },
        { label: 'Licence & scope', href: '/licence' }
      ]
    },
    {
      id: 'commercial',
      heading: 'Commercial implementation',
      paragraphs: LICENSING_PRODUCT_COPY_HELD
        ? [
            'The field dictionary stays free to cite.',
            'Foundation Approved will denote open-specification conformance when criteria and validators are published.',
            LICENSING_ENQUIRY_LINE
          ]
        : [
            'The field dictionary stays free to cite. Seats, Library depth, Landscape Archive Tools desktop apps, BIM / Hub delivery, Seal attestation, Evidence and compliance paths, and (when cleared) Data API / OEM redistribution are licensed through The Landscape Archive Pty Ltd under Archive Terms. See Archive Terms for free versus paid posture.',
            'Foundation Approved will denote open-specification conformance when criteria and validators are published. It is not a live self-serve product today. It remains distinct from Archive Certified, a paid vendor credential, and from Archive Seal.'
          ],
      actions: LICENSING_PRODUCT_COPY_HELD
        ? [
            LICENSING_ENQUIRY_ACTION,
            { label: 'Licence & scope', href: '/licence' },
            { label: 'Responsibility split', href: GOVERNANCE_PATH }
          ]
        : [
            { label: 'Commercial licensing', href: FOUNDATION_COMMERCIAL_CONTACT_PATH, external: true },
            { label: 'Licence & scope', href: '/licence' },
            { label: 'Responsibility split', href: GOVERNANCE_PATH }
          ]
    },
    {
      id: 'support',
      heading: 'Support the standard',
      paragraphs: [
        'The Landscape Archive Foundation publishes and stewards an open plant-model, BIM, and landscape digital-twin standard: a public specification and catalogue grammar for inspectable landscape records. The Foundation is not yet incorporated as an independent entity.',
        `Voluntary support sustains specification maintenance, catalogue integrity, documentation, hosting, and governance preparation. Support is optional. It is not required to reference ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} under CC BY-NC-ND 4.0, or to implement ${TLAVIS_DISPLAY_ID} under ${TLAVIS_LICENCE_LABEL}.`,
        LICENSING_PRODUCT_COPY_HELD
          ? `Contributions do not transfer ownership of ${TLA185_DISPLAY_ID} or ${TLAVIS_DISPLAY_ID}. ${LICENSING_ENQUIRY_LINE}`
          : `Contributions do not transfer ownership of ${TLA185_DISPLAY_ID}, ${TLAVIS_DISPLAY_ID}, Studio+, the plant catalogue, or related Archive work. Those assets remain held by The Landscape Vault Pty Ltd and licensed by The Landscape Archive Pty Ltd.`,
        'Financial contributions, invoicing, and institutional sponsorship are arranged through the Foundation enquiry desk. Contributions received on an interim basis are processed by The Landscape Archive Pty Ltd and are not tax-deductible unless and until an independent Foundation entity is established and any applicable deductible gift recipient registration is obtained.',
        'Professional and technical contributions to specification stewardship may be offered through the same enquiry route.'
      ],
      actions: [
        { label: 'Support page', href: '/support' },
        { label: 'Foundation enquiry', href: FOUNDATION_SUPPORT_CONTACT_PATH, external: true }
      ]
    }
  ])
}
