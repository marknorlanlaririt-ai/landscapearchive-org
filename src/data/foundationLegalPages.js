import {
  ARCHIVE_ORIGIN,
  ARCHIVE_RECORD_UTILITY_LINE,
  LANDSCAPE_ARCHIVE_PRACTISE_NOTICE
} from './site.js'
import {
  FOUNDATION_AUTHOR_NAME,
  FOUNDATION_AUTHORSHIP_NOTICE,
  FOUNDATION_IP_HOLDER,
  FOUNDATION_INTERIM_HOST,
  FOUNDATION_LICENCE_LABEL,
  FOUNDATION_LICENCE_NOT_ASSIGNMENT_NOTICE,
  TLA185_AUTHOR_CREDIT,
  TLA185_DISPLAY_ID,
  TLA169_DISPLAY_ID
} from './foundationWing.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'
import {
  TLAVIS_DISPLAY_ID,
  TLAVIS_LICENCE_LABEL,
  TLAVIS_LICENCE_URL,
  TLAVIS_MODULE_COUNT,
  TLAVIS_PATH,
  TLAVIS_TERM_COUNT,
  TLAVIS_VERSION
} from './tlaVis.js'
import { LICENCE_PATH } from './licenceScopeContent.js'
import { ARCHIVE_COOKIE_POLICY_URL, ORG_SIGN_IN_PATH } from './memberAccess.js'

export const FOUNDATION_PRIVACY_PATH = '/privacy'
export const FOUNDATION_TERMS_PATH = '/terms'
export const FOUNDATION_FAQ_PATH = '/faq'

export const ARCHIVE_PRIVACY_URL = `${ARCHIVE_ORIGIN}/legal?tab=privacy-policy`
export const ARCHIVE_TERMS_URL = `${ARCHIVE_ORIGIN}/legal?tab=terms-of-use`
export const ARCHIVE_LEGAL_URL = `${ARCHIVE_ORIGIN}/legal`
export const ARCHIVE_FAQ_URL = `${ARCHIVE_ORIGIN}/faq`
export const ARCHIVE_CONTACT_URL = `${ARCHIVE_ORIGIN}/contact`
export const ARCHIVE_CONTRIBUTE_URL = `${ARCHIVE_ORIGIN}/contribute`

export const foundationPrivacyPage = Object.freeze({
  title: 'Privacy',
  description:
    `How The Landscape Archive Foundation handles personal information on landscapearchive.org, and how Archive member sessions use the existing identity bridge.`,
  intro: [
    `This page covers landscapearchive.org — the public home of the ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification. Commercial products, billing, and subscriber library access are operated by ${FOUNDATION_INTERIM_HOST}.`,
    'Member sign-in on this site uses the existing Landscape Archive account. There is no second password store for the Foundation site.'
  ],
  sections: [
    {
      id: 'what-we-collect',
      heading: 'What this site collects',
      paragraphs: [
        'Open specification pages, the field registry, draft dictionary, public validator, Evidence Checker, and Field Notes are readable without an account.',
        'When you send a volunteer application, director expression of interest, term proposal, or draft consultation, we receive the name, email, organisation, and written material you submit so the Archive desk can review it.',
        'If you sign in, the Foundation site confirms your existing Landscape Archive session through the identity bridge. That session is the same account used for web Accounts, Landscape Archive Tools, the Revit connector / Hub tray, and organisation seats.'
      ]
    },
    {
      id: 'how-we-use-it',
      heading: 'How information is used',
      paragraphs: [
        'Enquiry forms are review channels. They do not create a commercial licence, a director appointment, or a public listing.',
        'A signed-in session lets the Foundation site show member programme pages that already belong to your Archive account. It does not create a separate Foundation login.',
        `Binding privacy terms for Archive products, billing, and desktop tools are published by ${FOUNDATION_INTERIM_HOST}.`
      ],
      actions: [
        { label: 'Archive Privacy Policy', href: ARCHIVE_PRIVACY_URL, external: true }
      ]
    },
    {
      id: 'who-holds-it',
      heading: 'Who holds the record',
      paragraphs: [
        `${FOUNDATION_IP_HOLDER} holds interim copyright in the public specification. ${FOUNDATION_INTERIM_HOST} operates commercial products and the identity bridge.`,
        FOUNDATION_AUTHORSHIP_NOTICE,
        TLA185_AUTHOR_CREDIT,
        'The intra-group licence between The Landscape Vault Pty Ltd and The Landscape Archive Pty Ltd is in force. Binding customer privacy terms remain those published in the Archive Legal centre.',
        'The Foundation is not yet an independent incorporated entity. Correspondence is handled through the interim Archive desk.'
      ]
    },
    {
      id: 'cookies',
      heading: 'Cookies and the identity bridge',
      paragraphs: [
        'This site uses cookies for sign-in handoffs, security, and service reliability on Landscape Archive properties. Landscape Archive Tools desks store working files on the device.',
        'Binding cookie terms for Archive products are published in the Archive Cookie Policy.'
      ],
      actions: [
        { label: 'Archive Cookie Policy', href: ARCHIVE_COOKIE_POLICY_URL, external: true }
      ]
    }
  ]
})

export const foundationTermsPage = Object.freeze({
  title: 'Terms',
  description:
    `Terms for using landscapearchive.org, the published ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification, and the ${TLAVIS_DISPLAY_ID} visualisation grammar.`,
  intro: [
    `These terms cover the public Foundation site, the open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar, and the ${TLAVIS_DISPLAY_ID} visualisation grammar. They sit beside the Archive Terms of Use, which govern commercial products, subscriptions, and desktop tools.`,
    LICENSING_PRODUCT_COPY_HELD
      ? `The ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification is published under ${FOUNDATION_LICENCE_LABEL}. ${TLAVIS_DISPLAY_ID} is published under ${TLAVIS_LICENCE_LABEL}. ${LICENSING_ENQUIRY_LINE}`
      : `The ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} specification is published under ${FOUNDATION_LICENCE_LABEL}. ${TLAVIS_DISPLAY_ID} is published under ${TLAVIS_LICENCE_LABEL}. Filled Archive packages, the plant engine, and Archive Seal are licensed separately.`
  ],
  sections: [
    {
      id: 'authorship-and-holding',
      heading: 'Authorship and holding',
      paragraphs: [
        LICENSING_PRODUCT_COPY_HELD
          ? `${TLA185_DISPLAY_ID} and The Landscape Archive are authored by ${FOUNDATION_AUTHOR_NAME}. ${LICENSING_ENQUIRY_LINE}`
          : `${TLA185_DISPLAY_ID}, The Landscape Archive, Archive Studio+, the plant catalogue, and Landscape Archive Planting Factory are authored by ${FOUNDATION_AUTHOR_NAME}.`,
        TLA185_AUTHOR_CREDIT,
        `Intellectual property in this work is held by ${FOUNDATION_IP_HOLDER} and commercially licensed by ${FOUNDATION_INTERIM_HOST}. It is not the property of any professional institute, association, or working group.`,
        FOUNDATION_LICENCE_NOT_ASSIGNMENT_NOTICE
      ]
    },
    {
      id: 'public-specification',
      heading: 'Public specification',
      paragraphs: [
        `${TLA185_DISPLAY_ID} is the published plant-metadata spine. Anyone may read and cite the open grammar under ${FOUNDATION_LICENCE_LABEL}.`,
        `Attribution is required. Non-commercial reference use is permitted without modification under that licence. A written Archive licence is required to implement ${TLA185_DISPLAY_ID} or ${TLA169_DISPLAY_ID} in commercial products and workflows.`
      ],
      actions: [
        { label: 'Licence & scope', href: LICENCE_PATH },
        { label: 'Archive Terms of Use', href: ARCHIVE_TERMS_URL, external: true }
      ]
    },
    {
      id: 'visualisation-grammar',
      heading: 'Visualisation grammar',
      paragraphs: [
        `${TLAVIS_DISPLAY_ID} is the published plant visualisation grammar: ${TLAVIS_TERM_COUNT} terms across ${TLAVIS_MODULE_COUNT} modules, version ${TLAVIS_VERSION}, ratified 7 September 2026. It names how a plant reads; ${TLA185_DISPLAY_ID} records what is cited. They are siblings, not substitutes.`,
        `The vocabulary and specification are published under ${TLAVIS_LICENCE_LABEL}. Attribution is required. Commercial implementation, translation, and derivative profiles are permitted. The reference implementation is published under Apache-2.0.`,
        `The “${TLAVIS_DISPLAY_ID}” name and the conformance mark are retained. Anyone may implement the grammar; only conformant implementations may claim the mark.`,
        LICENSING_PRODUCT_COPY_HELD
          ? `Implementing ${TLAVIS_DISPLAY_ID} licences nothing beyond that grammar. ${LICENSING_ENQUIRY_LINE}`
          : `Implementing ${TLAVIS_DISPLAY_ID} licences nothing of the Archive’s data or software. The plant engine, Studio+, compiled plant kits, Library fill, curated species records, meshes, and stills remain held by ${FOUNDATION_IP_HOLDER} and commercially licensed by ${FOUNDATION_INTERIM_HOST}. ${TLA185_DISPLAY_ID} and ${TLA169_DISPLAY_ID} remain ${FOUNDATION_LICENCE_LABEL}.`,
        `Term names are published; per-term botanical definitions remain outstanding work. ${TLAVIS_DISPLAY_ID} is not an ISO standard and is not governed by an independent board.`
      ],
      actions: [
        { label: `${TLAVIS_DISPLAY_ID} page`, href: TLAVIS_PATH },
        { label: TLAVIS_LICENCE_LABEL, href: TLAVIS_LICENCE_URL, external: true },
        { label: 'Licence & scope', href: LICENCE_PATH }
      ]
    },
    {
      id: 'archive-seal',
      heading: 'Archive Seal and commercial products',
      paragraphs: [
        'Archive Seal is a commercial attestation issued by The Landscape Archive Pty Ltd. It records that a named organisation pack or output was sealed under the Archive’s published workflow at a stated time.',
        'Foundation Approved is a Foundation recognition path. TLA-185 is the published spine. Citing the open grammar is not a Seal, a Foundation Approved mark, or a licence to a filled Archive package.'
      ]
    },
    {
      id: 'accounts',
      heading: 'Accounts and sign-in',
      paragraphs: [
        'Foundation member programme pages use your existing Landscape Archive account through the identity bridge. People join organisations; there is no separate company login.',
        'Open specification, registry, governance, awards, and volunteer pages remain public.'
      ],
      actions: [
        { label: 'Sign in', href: ORG_SIGN_IN_PATH }
      ]
    },
    {
      id: 'professional-use',
      heading: 'Professional use',
      paragraphs: [
        ARCHIVE_RECORD_UTILITY_LINE,
        LANDSCAPE_ARCHIVE_PRACTISE_NOTICE,
        `${TLA185_DISPLAY_ID} is the published plant-metadata spine. Open grammar and draft living-system orbits are reference material for studio and teaching work. Field Notes are public Foundation essays under CC BY-NC-ND 4.0. A registered professional remains responsible for site investigation, statutory approvals, and design judgment.`,
        `Archive Seal is a commercial attestation issued by The Landscape Archive Pty Ltd. Foundation Approved is a Foundation recognition path when criteria are published. The ${TLAVIS_DISPLAY_ID} conformance mark records a claim of conformance to the published grammar. A local inspect on this site records a workstation step. None of those marks is a statutory accreditation, government endorsement, or ISO certification.`
      ]
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      paragraphs: [
        `Readers may cite the open ${TLA185_DISPLAY_ID} / ${TLA169_DISPLAY_ID} grammar under the published Creative Commons notice; commercial implementation of that records grammar, filled Archive packages, and Archive Seal remain separately licensed. ${TLAVIS_DISPLAY_ID} may be implemented commercially under ${TLAVIS_LICENCE_LABEL} with attribution.`,
        'Use this site in a way that respects the published licence, the identity bridge, and other readers. Binding Archive acceptable-use terms sit in the Archive Terms of Use.'
      ],
      actions: [
        { label: 'Archive Terms of Use', href: ARCHIVE_TERMS_URL, external: true }
      ]
    },
    {
      id: 'intra-group',
      heading: 'Intra-group licence',
      paragraphs: [
        'The intra-group licence between The Landscape Vault Pty Ltd and The Landscape Archive Pty Ltd is in force. Binding customer terms remain those published in the Archive Legal centre. The open-specification licence for this site is recorded on Licence & scope.'
      ],
      actions: [
        { label: 'Licence & scope', href: LICENCE_PATH },
        { label: 'Archive legal centre', href: ARCHIVE_LEGAL_URL, external: true }
      ]
    },
    {
      id: 'credentials',
      heading: 'Credentials',
      paragraphs: [
        'Academic qualifications held by the founder may be confirmed with the awarding institution through that institution’s standard verification or alumni-verification process. This site does not publish student numbers, transcripts, or other private identifiers.',
        'Legal notices for the Foundation site may be sent to admin@landscapearchive.com.au. These terms are governed by the laws of Victoria, Australia, in the same lane as the Archive Terms of Use.'
      ]
    }
  ]
})

export const foundationFaqPage = Object.freeze({
  title: 'FAQ',
  description:
    `Answers about TLA-185, TLA-VIS, Archive Seal, Foundation pages, and how Archive members sign in on landscapearchive.org.`,
  intro: [
    'Short answers for the open specification site. Commercial plans, library access, and billing are published on the Archive site.'
  ],
  sections: [
    {
      id: 'authorship',
      heading: 'Who authors and holds this work?',
      paragraphs: [
        FOUNDATION_AUTHORSHIP_NOTICE,
        `Intellectual property is held by ${FOUNDATION_IP_HOLDER} and commercially licensed by ${FOUNDATION_INTERIM_HOST}. It is not the property of any professional institute, association, or working group. Use beyond Creative Commons citation of the open grammar is by licence or purchase.`
      ]
    },
    {
      id: 'tla-185',
      heading: 'What is TLA-185?',
      paragraphs: [
        `${TLA185_DISPLAY_ID} is the published plant-metadata spine stewarded here. The field registry, schema documentation, and open grammar are the public reference path.`,
        LICENSING_PRODUCT_COPY_HELD
          ? LICENSING_ENQUIRY_LINE
          : 'Filled Archive packages, Library holdings, desktop tools, and sealed outputs are licensed separately through The Landscape Archive Pty Ltd.'
      ]
    },
    {
      id: 'tla-vis',
      heading: 'What is TLA-VIS?',
      paragraphs: [
        `${TLAVIS_DISPLAY_ID} is the published plant visualisation grammar: 330 terms across eight modules. It names how a plant reads. ${TLA185_DISPLAY_ID} records what is cited. They are siblings, not substitutes.`,
        LICENSING_PRODUCT_COPY_HELD
          ? `The vocabulary and specification are published under ${TLAVIS_LICENCE_LABEL}. The name and conformance mark stay with the steward. ${LICENSING_ENQUIRY_LINE}`
          : `The vocabulary and specification are published under ${TLAVIS_LICENCE_LABEL}. The name and conformance mark stay with the steward. Meshes, stills, species records, and the Archive engine are not covered by that grant.`
      ],
      actions: [
        { label: `${TLAVIS_DISPLAY_ID} page`, href: TLAVIS_PATH }
      ]
    },
    {
      id: 'archive-seal',
      heading: 'What is Archive Seal?',
      paragraphs: [
        'Archive Seal is a commercial attestation. It sits beside Foundation Approved and the open TLA-185 grammar: one is a paid attestation, one is a Foundation recognition path, and TLA-185 is the published spine.'
      ],
      actions: [
        { label: 'Archive Seal verifier', href: '/seal-verifier' },
        { label: 'Foundation Approved', href: '/foundation-approved' }
      ]
    },
    {
      id: 'sign-in',
      heading: 'How do Archive members sign in here?',
      paragraphs: [
        'Use Sign in on this site with the same Landscape Archive account you use for web Accounts, Landscape Archive Tools, the Revit connector / Hub tray, and organisation seats.',
        'The Foundation sign-in page posts to the Archive identity bridge. It does not create a second password store.'
      ],
      actions: [
        { label: 'Sign in', href: ORG_SIGN_IN_PATH },
        { label: 'Archive FAQ', href: ARCHIVE_FAQ_URL, external: true }
      ]
    },
    {
      id: 'public-pages',
      heading: 'What can I read without signing in?',
      paragraphs: [
        'The open specification, registry, draft dictionary, public validator, Evidence Checker, governance, awards, volunteer programme, and Field Notes remain public.',
        'Member programme pages that already belong to an Archive account open after sign-in.'
      ]
    },
    {
      id: 'intra-group',
      heading: 'Is there a licence between Vault and Archive?',
      paragraphs: [
        'The intra-group licence between The Landscape Vault Pty Ltd and The Landscape Archive Pty Ltd is in force. Binding customer terms remain those published in the Archive Legal centre. The open-specification licence for this site is recorded on Licence & scope.'
      ],
      actions: [
        { label: 'Licence & scope', href: LICENCE_PATH },
        { label: 'Archive legal centre', href: ARCHIVE_LEGAL_URL, external: true }
      ]
    },
    {
      id: 'professional-use',
      heading: 'Do these pages warrant on-site performance?',
      paragraphs: [
        ARCHIVE_RECORD_UTILITY_LINE,
        'TLA-185 records and draft living-system orbits are published-spine and consultation material. They support a registered professional’s judgment. Site investigation, statutory approvals, and design responsibility remain with the practitioner and the project team.',
        'Archive Seal records that a named pack or output was sealed under the Archive’s published workflow at a stated time. Foundation Approved is a Foundation recognition path. Neither mark is a statutory accreditation.'
      ]
    },
    {
      id: 'contribute',
      heading: 'Can I contribute corrections or source advice?',
      paragraphs: [
        'Yes. The Archive accepts proposed edits as versioned notes against a taxon, attributed to a named member or organisation seat. A curator reviews each proposal; accepted material can then enter the Archive’s human-gated merge path toward a published Library record.',
        'The public pathway today is the Archive Contact form. Signed-in members who have completed the Contributor Agreement may also use Contribute intake, including Submit for review from Species Note on Landscape Archive Tools. Empty measurements stay empty until they are measured. Contact remains the working channel for source advice and corrections.',
        'This is a curated, versioned record — not an open wiki. Members propose; the Archive accepts. A live Wikipedia-style overwrite of the Library is not available.'
      ],
      actions: [
        { label: 'Contact the Archive', href: ARCHIVE_CONTACT_URL, external: true },
        { label: 'Contribute intake', href: ARCHIVE_CONTRIBUTE_URL, external: true }
      ]
    },
    {
      id: 'species-notes',
      heading: 'How are Species Notes reviewed?',
      paragraphs: [
        'A Species Note is a versioned desk record for one taxon, attributed to a named member or organisation seat. Empty measurements stay empty until they are measured. Notes drafted in Landscape Archive Tools remain on that workstation until they are submitted.',
        'Submission is Contact, Contribute intake after the Contributor Agreement, or Submit for review from the Species Note desk while signed in. Administrators then inspect the proposed note on Contribution intake. A curator accept is required before any merge toward the Library. Review does not invent measurements and does not grant Archive Seal.'
      ],
      actions: [
        { label: 'Archive FAQ', href: ARCHIVE_FAQ_URL, external: true },
        { label: 'Contact the Archive', href: ARCHIVE_CONTACT_URL, external: true },
        { label: 'Contribute intake', href: ARCHIVE_CONTRIBUTE_URL, external: true }
      ]
    },
    {
      id: 'credentials',
      heading: 'How can a third party verify the founder’s academic qualifications?',
      paragraphs: [
        'Interested parties may confirm academic qualifications with the awarding institution through that institution’s standard verification or alumni-verification process.',
        'This site does not publish student numbers, transcripts, or other private identifiers. A written request to admin@landscapearchive.com.au can be directed to the appropriate verification channel.'
      ]
    }
  ]
})
