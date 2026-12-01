/**
 * Quiet Licence & scope copy for Foundation (public, scope-limited).
 * Keep aligned with la-frontend foundationWing CC BY-NC-ND decision.
 * Do not add Vault→Archive commercial grant campaign lines here.
 */

import {
  FOUNDATION_ASSIGNEE,
  FOUNDATION_COMMERCIAL_CONTACT_PATH,
  FOUNDATION_IP_HOLDER,
  FOUNDATION_INTERIM_HOST,
  FOUNDATION_AUTHORSHIP_NOTICE,
  FOUNDATION_LICENCE_LABEL,
  FOUNDATION_LICENCE_URL,
  TLA169_DISPLAY_ID,
  TLA185_AUTHOR_CREDIT,
  TLA185_DISPLAY_ID
} from './foundationWing.js'
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_LICENCE_URL,
  TLAVIS_PATH
} from './tlaVis.js'
import { CC_INHERITANCE_PATH } from './creativeCommonsInheritance.js'
import {
  LANDSCAPE_ARCHIVE_SOFTWARE_ROSTER,
  SOFTWARE_ROSTER_DISTRIBUTION_NOTE,
  SOFTWARE_ROSTER_LOCAL_FILES_NOTE
} from './softwareRoster.js'
import {
  LICENSING_ENQUIRY_ACTION,
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'

export const LICENCE_PATH = '/licence'

export const LICENCE_PAGE_TITLE = 'Licence & scope'

export const LICENCE_PAGE_DESCRIPTION = LICENSING_PRODUCT_COPY_HELD
  ? `Public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification under ${FOUNDATION_LICENCE_LABEL}. ${TLAVIS_DISPLAY_ID} visualisation grammar under ${TLAVIS_LICENCE_LABEL}. ${LICENSING_ENQUIRY_LINE}`
  : `Public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification under ${FOUNDATION_LICENCE_LABEL}. ${TLAVIS_DISPLAY_ID} visualisation grammar under ${TLAVIS_LICENCE_LABEL}. Commercial products, desktop tools, Archive Seal, and populated datasets are licensed separately.`

export function buildLicenceScopeSections() {
  return Object.freeze([
    {
      id: 'public-specification',
      heading: 'Public specification',
      paragraphs: [
        `Public ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification and schema documentation are published under ${FOUNDATION_LICENCE_LABEL}.`,
        'Attribution is required. Non-commercial reference use is permitted without modification under that licence. Commercial implementation requires a separate Archive licence. Unauthorised commercial use infringes copyright and is unlawful.'
      ],
      actions: [
        { label: FOUNDATION_LICENCE_LABEL, href: FOUNDATION_LICENCE_URL, external: true }
      ]
    },
    {
      id: 'visualisation-grammar',
      heading: 'Visualisation grammar',
      paragraphs: [
        `${TLAVIS_DISPLAY_ID} is a published sibling, not an orbit of ${TLA185_DISPLAY_ID}. The vocabulary and specification are published under ${TLAVIS_LICENCE_LABEL}: attribution required; commercial implementation and derivative profiles are permitted.`,
        `The “${TLAVIS_DISPLAY_ID}” name and conformance mark stay with the steward. Curated species records, meshes, stills, and the Archive engine are not covered by that grant. ${TLA185_DISPLAY_ID} remains ${FOUNDATION_LICENCE_LABEL} — cite it freely; commercial use of the records grammar still needs an Archive licence.`
      ],
      actions: [
        { label: `${TLAVIS_DISPLAY_ID} page`, href: TLAVIS_PATH },
        { label: TLAVIS_LICENCE_LABEL, href: TLAVIS_LICENCE_URL, external: true }
      ]
    },
    {
      id: 'copyright',
      heading: 'Copyright',
      paragraphs: [
        `Copyright in the public specification is held by ${FOUNDATION_IP_HOLDER}.`,
        FOUNDATION_AUTHORSHIP_NOTICE,
        TLA185_AUTHOR_CREDIT,
        `Copyright is intended for assignment to ${FOUNDATION_ASSIGNEE} when a suitable independent entity is established. Until then, the Foundation is stewarded and powered by ${FOUNDATION_IP_HOLDER}; commercial products and support are operated by ${FOUNDATION_INTERIM_HOST}. The intra-group licence between The Landscape Vault Pty Ltd and The Landscape Archive Pty Ltd is in force. Binding customer terms remain those published in the Archive Legal centre.`,
        LICENSING_PRODUCT_COPY_HELD
          ? `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar is by licence. Citation, contribution, or institutional interest does not assign ownership. ${LICENSING_ENQUIRY_LINE}`
          : `Use of ${TLA185_DISPLAY_ID} beyond the published Creative Commons citation of the open grammar, and use of compiled plant kits, Library fill, and Studio+ catalogue models, is by licence or purchase. Citation, contribution, or institutional interest does not assign ownership.`
      ],
      actions: [
        { label: 'Creative Commons inheritance', href: CC_INHERITANCE_PATH }
      ]
    },
    {
      id: 'inheritance',
      heading: 'Inheritance horizon',
      paragraphs: [
        'The Foundation heralds Creative Commons so landscape architecture seventy years from now can still cite and check the open grammar. That horizon is stewardship succession.',
        `${FOUNDATION_LICENCE_LABEL} remains the ongoing public licence for ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID}. Formal wills, assignments, and succession instruments remain matters for counsel; the governance page states the public intention.`,
        `The succession frame does not transfer to ${TLAVIS_DISPLAY_ID} unchanged. A ${TLAVIS_LICENCE_LABEL} grant carries no non-commercial or no-derivatives condition to fall away and is irrevocable, so the right to implement the grammar does not depend on the Foundation incorporating. Succession there governs the retained name and conformance mark, and the unfinished per-term botanical definitions.`
      ],
      actions: [
        { label: 'Creative Commons inheritance', href: CC_INHERITANCE_PATH },
        { label: 'Interim stewardship', href: '/governance#interim-stewardship' }
      ]
    },
    {
      id: 'open-grammar-vs-commercial',
      heading: 'Open grammar vs commercial tools',
      paragraphs: [
        LICENSING_PRODUCT_COPY_HELD
          ? `Citing the open ${TLA185_DISPLAY_ID} field dictionary and conformance rules under ${FOUNDATION_LICENCE_LABEL} is free. ${LICENSING_ENQUIRY_LINE}`
          : `Citing the open ${TLA185_DISPLAY_ID} field dictionary and conformance rules under ${FOUNDATION_LICENCE_LABEL} is free. That Creative Commons notice does not licence Landscape Archive Tools desktop applications — including TLA-Institute, Veritas, Landscape Archive ML Hub, Plant Workbench, Plant Studio, and Plant Engine — filled Library depth, Hub / Revit delivery, Data API, Archive Seal attestation, or other commercial products of ${FOUNDATION_INTERIM_HOST}.`,
        LICENSING_PRODUCT_COPY_HELD
          ? 'Public validator and Evidence Checker inspect files locally. They do not issue Foundation Approved or government approval.'
          : 'Public validator and Evidence Checker inspect files locally. They are not Archive Seal, Foundation Approved, or government approval. Local desktop Evidence checks and admin-operated Seal verification are Archive product surfaces. Binding Archive terms are published on the commercial site.'
      ],
      actions: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_ACTION]
        : [
            { label: 'Archive Terms of Use', href: 'https://landscapearchive.com.au/legal?tab=terms-of-use', external: true },
            { label: 'Commercial licensing', href: FOUNDATION_COMMERCIAL_CONTACT_PATH, external: true }
          ]
    },
    {
      id: 'commercial-products',
      heading: 'Commercial products',
      paragraphs: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_LINE]
        : [
            `Commercial products, populated datasets, and software — including the Landscape Library, The Landscape Archive Hub, Landscape Archive Tools desktop applications, connectors, Studio+™ materials, Data API, Archive Seal, and related delivery tooling — are licensed separately by ${FOUNDATION_INTERIM_HOST}.`,
            'Those products are not offered under Creative Commons.'
          ],
      actions: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_ACTION]
        : [
            { label: 'Commercial licensing', href: FOUNDATION_COMMERCIAL_CONTACT_PATH, external: true },
            { label: 'Archive legal centre', href: 'https://landscapearchive.com.au/legal', external: true }
          ]
    },
    {
      id: 'software-we-provide',
      heading: 'Software we provide',
      paragraphs: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_LINE]
        : [
            SOFTWARE_ROSTER_DISTRIBUTION_NOTE,
            SOFTWARE_ROSTER_LOCAL_FILES_NOTE,
            `Binding Archive terms, including the EULA and Privacy Policy, are published by ${FOUNDATION_INTERIM_HOST} on the commercial site.`
          ],
      bullets: LICENSING_PRODUCT_COPY_HELD
        ? []
        : LANDSCAPE_ARCHIVE_SOFTWARE_ROSTER.map(
            (item) => `<strong>${item.name}</strong> — ${item.blurb}`
          ),
      actions: LICENSING_PRODUCT_COPY_HELD
        ? [LICENSING_ENQUIRY_ACTION]
        : [
            { label: 'Archive Terms of Use', href: 'https://landscapearchive.com.au/legal?tab=terms-of-use', external: true },
            { label: 'Archive Privacy Policy', href: 'https://landscapearchive.com.au/legal?tab=privacy-policy', external: true },
            { label: 'Archive legal centre', href: 'https://landscapearchive.com.au/legal', external: true }
          ]
    }
  ])
}
