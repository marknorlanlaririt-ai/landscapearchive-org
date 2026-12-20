import {
  ADOPT_PATH,
  FOUNDATION_SUPPORT_CONTACT_PATH,
  GOVERNANCE_PATH,
  OPEN_STANDARD_GITHUB_URL,
  OPEN_STANDARD_GITHUB_UNAVAILABLE_NOTICE,
  REGISTRY_PATH,
  TLA185_DISPLAY_ID,
  FEDERATION_SCHEMA_PORTAL_URL,
  isOpenStandardGithubPubliclyAvailable
} from './foundationWing.js'
import { SCHEMA_PORTAL_URL } from './site.js'
import { buildFoundationAwardsTopicPage } from './foundationAwardsProgramme.js'
import { ADOPT_PROCUREMENT_SENTENCE } from './adoptContent.js'

const placeholderLead =
  'This section is in preparation. Check back as the Foundation publishes interim working-group material, or contact us if you would like early access or to contribute.'

const DICTIONARY_URL = `${SCHEMA_PORTAL_URL}/dictionary`
const VALIDATE_URL = `${SCHEMA_PORTAL_URL}/validate`
const EVIDENCE_CHECKER_PATH = '/evidence-checker'

/** Printable RFQ / tender hygiene checklist — Evidence Checker → procurement (I-2). */
export function formatProcurementRfqChecklistPlainText() {
  return [
    'PROCUREMENT / RFQ CHECKLIST — open TLA-185 reference',
    'The Landscape Archive Foundation (interim stewardship pending incorporation)',
    '',
    'PURPOSE',
    'Use this one-pager when writing or reviewing an RFQ, studio brief, or methods',
    'appendix that cites the open landscape metadata specification. Empty or draft',
    'schema modules are acceptable — document gaps; use published registry field keys only.',
    '',
    'BEFORE YOU CITE',
    '☐ Confirm you are citing the open field dictionary URL.',
    `  Dictionary: ${DICTIONARY_URL}`,
    '☐ Confirm the procurement sentence references schema.landscapearchive.org.',
    '',
    'DELIVERABLE CHECKS (tick at least one)',
    '☐ Cite the open field dictionary URL in the RFQ / brief.',
    `  Dictionary: ${DICTIONARY_URL}`,
    '☐ Paste or adapt the published procurement reference language into the RFQ / brief.',
    '☐ Document one mapping gap and route it to draft consultation.',
    '',
    'OPTIONAL LOCAL INSPECT',
    `☐ Public validator: ${VALIDATE_URL}`,
    `☐ Evidence Checker: https://landscapearchive.org${EVIDENCE_CHECKER_PATH}`,
    '  Local inspect only — not Archive Seal, Foundation Approved, or government approval.',
    '',
    'WHEN THE BRIEF REQUIRES ARCHIVE-ATTESTED DELIVERABLES',
    '☐ Require a licensed Landscape Archive package from an authorised organisation',
    '  (not merely open TLA-185 JSON). Directory: https://landscapearchive.com.au/authorised',
    '☐ Where seals are specified, require an Archive Seal mark / seal manifest',
    '  that is within its valid period (Seals renew monthly; expired seals are invalid).',
    '  Seal: https://landscapearchive.com.au/archive-seal',
    '☐ Authenticity of seals is checked by Landscape Archive administrators',
    '  (not a public self-serve tool). Directory: https://landscapearchive.com.au/authorised',
    '☐ Do not treat Foundation Approved / Evidence Checker as an Archive licence',
    '  or as government approval.',
    '',
    'PROCUREMENT REFERENCE LANGUAGE',
    ADOPT_PROCUREMENT_SENTENCE,
    '',
    'NOTES',
    '• Empty modules / missing fields → note the gap and send to draft consultation.',
    '• Open TLA-185 grammar is free to cite — citing the dictionary does not require a purchase.',
    '• Commercial Library, Hub, Studio+™, Data API, licensed packages, and Archive Seal',
    '  are separate Archive products (not Creative Commons).',
    '',
    'NEXT LINKS',
    '• Industry & practice: https://landscapearchive.org/industry-practice',
    '• Licence & scope: https://landscapearchive.org/licence',
    '• Which door: https://landscapearchive.org/adopt#start-here',
    '• Studio Pilot Kit: https://landscapearchive.org/adopt#studio-pilot',
    '• Draft consultation: https://landscapearchive.org/governance#draft-consultation',
    '• Authorised organisations: https://landscapearchive.com.au/authorised',
    '',
    'Checklist page: https://landscapearchive.org/industry-practice#rfq-checklist'
  ].join('\n')
}

export const foundationTopicPages = Object.freeze({
  'industry-practice': {
    slug: 'industry-practice',
    title: 'Industry & practice',
    lead: `Studio / practice path: open field dictionary → Studio Pilot Kit (one cited brief) → draft consultation. Institutes use the Institution Join Kit. Public validator and Evidence Checker inspect files locally.`,
    placeholder: false,
    sections: [
      {
        id: 'practice-path',
        heading: 'The practice path (start here)',
        paragraphs: [
          'Studio / practice door. Institutes start from the <a href="/adopt#institution-join">Institution Join Kit</a>. See <a href="/adopt#start-here">which door</a> if you are unsure.',
          'Follow this sequence once. Each step should yield a durable, citeable artefact — a dictionary URL, a cited procurement sentence, or a documented mapping gap — suitable for methods sections, studio assessment, or procurement files.',
          'The public validator and Evidence Checker inspect files locally. They do not issue Archive Seal, Foundation Approved, or government approval. Empty or draft JSON Schema modules are acceptable for a pilot: document gaps and do not invent registry field keys. Mapping gaps belong in draft consultation rather than private schema forks.',
          'Open TLA-185 grammar remains free to read and cite. Where a project brief requires Landscape Archive–attested deliverables, require a licensed Archive package from an authorised organisation (and an Archive Seal when specified). Foundation Approved is not an Archive licence.'
        ],
        bullets: [
          '1. Open field dictionary — free public grammar (preferred labels and structural definitions)',
          '2. Teaching pack — Studio Pilot Kit + RFQ checklist + syllabus / tender paste clauses (one mandated citation deliverable)',
          '3. Draft consultation — send mapping gaps back into the public process',
          'Note: interactive validator / Evidence Checker — local inspect',
          'When briefs require Archive-attested output: licensed package from an authorised org (landscapearchive.com.au/authorised)'
        ],
        actions: [
          { label: 'Adopt — which door', href: `${ADOPT_PATH}#start-here` },
          { label: 'Teaching pack (week-1)', href: '#teaching-pack' },
          { label: 'Draft consultation', href: `${GOVERNANCE_PATH}#draft-consultation` }
        ]
      },
      {
        id: 'teaching-pack',
        heading: 'Teaching pack (week-1 handout)',
        paragraphs: [
          'Printable starting pack for university studios and practice CPD hours: one mandated citation deliverable. The validator and Evidence Checker inspect files locally — citation of the open dictionary and published paste clauses remains the honest path. Worked loop: messy schedule → TLA-185 remap → Evidence Checker; Workbench LOD 100 marked synthetic (TLA-SYN).',
          'Week-1 flow: (1) pick one paste surface below, (2) put it in a real brief / methods line / tender appendix, (3) bring mapping gaps to draft consultation. Pair with the Studio Pilot Kit and the conference one-pager download when handouts help.'
        ],
        bullets: [
          '<strong>Paste into a brief</strong> — primary RFQ / procurement sentence (start here)',
          '<strong>Studio Pilot Kit</strong> — copy-paste brief; one mandated deliverable per cohort',
          '<strong>RFQ checklist</strong> — printable tick list for briefs and methods appendices',
          '<strong>Syllabus / methods line</strong> — short uni week-1 / rubric citation',
          '<strong>Tender micro-clause</strong> — compact municipal / RFQ appendix insert',
          '<strong>Schedule honesty</strong> — messy planting schedule remapped onto TLA-185 (empty fields stay empty)',
          '<strong>LOD 100 + TLA-SYN</strong> — procedural Workbench massing marked synthetic, not surveyed',
          'Success signal: dictionary URL or paste clause appears in a real deliverable — then gaps → draft consultation'
        ],
        actions: [
          { label: 'Paste into a brief', href: `${ADOPT_PATH}#procurement-sentence` },
          { label: 'Studio Pilot Kit', href: `${ADOPT_PATH}#studio-pilot` },
          { label: 'RFQ checklist', href: '#rfq-checklist' },
          { label: 'Syllabus / methods line', href: `${ADOPT_PATH}#syllabus-methods` },
          { label: 'Tender micro-clause', href: `${ADOPT_PATH}#tender-appendix` },
          { label: 'Conference one-pager (.txt)', href: '/examples/tla185-conference-one-pager.txt' },
          { label: 'Schedule remap loop', href: '/examples/before-after-conformance/' },
          { label: 'LOD 100 + TLA-SYN', href: '/examples/lod100-synthetic-provenance/' },
          { label: 'Open field dictionary', href: DICTIONARY_URL, external: true },
          { label: 'Outreach pack (3–5 studios)', href: `${ADOPT_PATH}#studio-pilot-outreach` }
        ]
      },
      {
        id: 'in-plain-language',
        heading: 'In plain language',
        paragraphs: [
          'For landscape architects, students, and procurement readers who want the shape of the system without developer jargon. Status: published Foundation reference under interim stewardship. Empty or draft schema modules remain acceptable while the pack matures.'
        ],
        bullets: [
          '<strong>What the field dictionary is</strong> — A shared vocabulary for planting and landscape records. The dictionary publishes preferred labels and short definitions so schedules, exports, and briefs can align on the same meanings, including where studios previously used ad hoc column names (for example “botanical name”, “Latin”, or “species_id”).',
          '<strong>What a term is</strong> — One published entry in that vocabulary: a human-readable name, a stable id (for example <code>185-004</code>), and a permanent link you can cite in a methods section, studio brief, or RFQ. Citing a term does not require a commercial licence.',
          '<strong>What the schema / pack is</strong> — The structural shape for exchanging data — analogous to a form with named slots. The pack (JSON Schema modules and examples) defines which slots exist and how they nest; project data occupies those slots. Use published keys only; do not invent new registry field keys for a pilot.',
          '<strong>What Evidence Checker and the validator do</strong> — They support local inspection of disclosed claims. Neither instrument is a certificate, accreditation, or government approval.',
          '<strong>Free grammar vs paid Archive fill</strong> — The dictionary and conformance rules remain free to cite under CC BY-NC-ND 4.0. Filled Library depth, Hub, membership seats, Studio+™, Data API, and delivery tooling are commercial products of The Landscape Archive Pty Ltd and are not under Creative Commons.',
          '<strong>Is this Australia only?</strong> TLA-185 is one international dictionary. Australia is origin and live commercial fill. Other countries bind the same field IDs through jurisdiction packs and crosswalks. See <a href="/governance#one-dictionary">One international dictionary</a>.',
          '<strong>What to do next</strong> — If you are an institute, use the Institution Join Kit. If you are a studio, browse the open field dictionary → complete one Studio Pilot citation deliverable → propose a missing term. See <a href="/adopt#start-here">which door</a>.'
        ],
        actions: [
          { label: 'Open field dictionary', href: DICTIONARY_URL, external: true },
          { label: 'One dictionary (not Australia only)', href: `${GOVERNANCE_PATH}#one-dictionary` },
          { label: 'Adopt the standard', href: `${ADOPT_PATH}#start-here` },
          { label: 'Propose a dictionary term', href: '/propose-term' },
          { label: 'Licence & scope', href: '/licence' }
        ]
      },
      {
        id: 'free-grammar-paid-fill',
        heading: 'Why free grammar / paid implementations elsewhere',
        paragraphs: [
          'The Landscape Archive Foundation (interim stewardship pending incorporation) stewards the public grammar: field dictionary, schemas, and draft reference documentation. Citing that grammar does not require a purchase.',
          'Filled Library depth, Hub, membership seats, BIM connector delivery, Studio+™, Evidence/compliance product paths, and metered Data API / OEM redistribution (when clearance gates allow) are commercial products of The Landscape Archive Pty Ltd. Keeping the dictionary publicly citable supports procurement and curriculum reference independent of any single commercial implementation.'
        ],
        actions: [
          { label: 'Open field dictionary', href: DICTIONARY_URL, external: true },
          { label: 'Field registry', href: REGISTRY_PATH },
          { label: 'Licence & scope', href: '/licence' },
          { label: 'Adopt the standard', href: ADOPT_PATH }
        ]
      },
      {
        id: 'rfq-checklist',
        heading: 'Procurement / RFQ checklist',
        paragraphs: [
          'Printable one-pager for RFQ writers, studio briefs, and methods appendices that cite the open specification. Pair with the published procurement sentence. Public validator and Evidence Checker are available for local inspect.',
          'Tick the checks that apply to your deliverable. Empty or draft schema modules remain acceptable when gaps are documented; use published registry field keys only.'
        ],
        facts: [
          {
            label: '1 · Cite dictionary',
            value: 'Confirm the open field dictionary URL appears in the brief or RFQ'
          },
          {
            label: '2 · Procurement sentence',
            value: 'Paste or adapt the published procurement reference language'
          },
          {
            label: '3 · Gaps',
            value: 'Document unmapped fields and route them to draft consultation'
          },
          {
            label: 'Note',
            value: 'Public validator and Evidence Checker — local inspect; not a certificate'
          }
        ],
        plainText: formatProcurementRfqChecklistPlainText(),
        plainTextLabel: 'Procurement / RFQ checklist — copy-paste one-pager',
        actions: [
          { label: 'Open field dictionary', href: DICTIONARY_URL, external: true },
          { label: 'Licence & scope', href: '/licence' },
          { label: 'Procurement sentence', href: `${ADOPT_PATH}#procurement-sentence` },
          { label: 'Adopt the standard', href: ADOPT_PATH },
          { label: 'Draft consultation', href: `${GOVERNANCE_PATH}#draft-consultation` }
        ]
      },
      {
        id: 'learning-modules',
        heading: 'Thin learning modules',
        paragraphs: [
          'Three short modules sized for a studio handout or a CPD-minded practice hour. Reference materials for practice use (not an accredited CPD scheme).'
        ],
        bullets: [
          'Practice brief — copy-paste Studio Pilot Kit; one mandated deliverable per cohort',
          'Outreach pack — invite 3–5 named studios / one uni contact',
          'Schedule honesty — messy planting schedule remapped onto TLA-185 (empty fields stay empty)',
          'LOD 100 + TLA-SYN — procedural massing marked synthetic so it cannot inherit survey authority',
          'Procurement & citation — RFQ checklist + published procurement sentence; gaps → draft consultation'
        ],
        actions: [
          { label: 'Module: Practice brief', href: `${ADOPT_PATH}#studio-pilot` },
          { label: 'Module: Outreach pack', href: `${ADOPT_PATH}#studio-pilot-outreach` },
          { label: 'Module: Schedule honesty', href: '/examples/before-after-conformance/' },
          { label: 'Module: LOD 100 + TLA-SYN', href: '/examples/lod100-synthetic-provenance/' },
          { label: 'Module: RFQ checklist', href: '#rfq-checklist' },
          { label: 'Module: Procurement sentence', href: `${ADOPT_PATH}#procurement-sentence` },
          { label: 'Citation guidance', href: `${GOVERNANCE_PATH}#citation-guidance` }
        ]
      },
      {
        id: 'studios-and-education',
        heading: 'Studios, universities, and CPD-minded practice',
        paragraphs: [
          'Teaching studios and practices can mandate one concrete outcome per cohort: cite the procurement reference language in a methods section or brief, work from a published example bundle, or inspect an open artefact in the Evidence Checker (local inspect — not a certificate).',
          'Foundation Approved will denote open-specification conformance when criteria and validators are published; it is not a live self-serve product today. Archive Certified training, when offered, is a separate paid vendor credential.'
        ],
        bullets: [
          'One mandated deliverable per pilot — a citation, documented mapping-gap, or local inspect of a teaching pack',
          'Prefer published examples and the before/after conformance fixtures; use published registry field keys only',
          'Use the Studio Pilot outreach pack to invite 3–5 named studios (and optionally one uni contact)',
          'Awards and founding-alliance programmes remain in draft until rubrics and incorporation gates clear'
        ],
        actions: [
          { label: 'Studio Pilot Kit brief', href: `${ADOPT_PATH}#studio-pilot` },
          { label: 'Outreach pack (3–5 studios)', href: `${ADOPT_PATH}#studio-pilot-outreach` },
          { label: 'Before/after fixtures', href: '/examples/before-after-conformance/' },
          { label: 'LOD 100 + TLA-SYN', href: '/examples/lod100-synthetic-provenance/' },
          { label: 'Draft consultation', href: `${GOVERNANCE_PATH}#draft-consultation` }
        ]
      },
      {
        id: 'scope-and-limits',
        heading: 'Scope',
        paragraphs: [
          'This page is Foundation reference material for practice and teaching: field dictionary, schemas, and citation guidance. Public validator and Evidence Checker inspect files locally. Commercial products of The Landscape Archive Pty Ltd (Library seats, connectors, Data API) remain optional implementation layers.'
        ],
        actions: [
          { label: 'Governance & licence', href: GOVERNANCE_PATH },
          { label: 'Foundation enquiry', href: FOUNDATION_SUPPORT_CONTACT_PATH, external: true }
        ]
      }
    ]
  },
  stewardship: {
    slug: 'stewardship',
    title: 'Stewardship',
    lead: 'Draft governance under interim stewardship. The Landscape Archive Foundation is stewarded and powered by The Landscape Vault Pty Ltd until an independent Foundation entity is established.',
    placeholder: false,
    sections: [
      {
        id: 'interim-stewardship',
        heading: 'Interim stewardship',
        paragraphs: [
          'The Foundation name reflects intended stewardship once an independent entity exists. In the interim it is stewarded and powered by The Landscape Vault Pty Ltd, which holds copyright in the public specification pending assignment. Commercial operations: The Landscape Archive Pty Ltd.',
          'TLA-185 and related Archive work are authored by The Landscape Archive. They are not the property of any professional institute, association, or working group.',
          'These pages describe draft governance and licence terms for discussion only. Seek qualified legal advice before relying on them.'
        ],
        actions: [
          { label: 'Interim stewardship on Governance', href: `${GOVERNANCE_PATH}#interim-stewardship` }
        ]
      },
      {
        id: 'three-entities',
        heading: 'Three-entity structure',
        paragraphs: [
          'A separation of roles keeps the public specification clean of commercial control. The commercial and IP layers exist today; the Foundation layer is proposed and not yet an independent entity.'
        ],
        bullets: [
          'The Landscape Vault Pty Ltd (IP custodian, today) holds proprietary IP and interim copyright in the public specification, pending assignment. It stewards and powers the Foundation until it incorporates.',
          'The Landscape Archive Pty Ltd (commercial operator, today) runs SaaS, Library, Hub, the Data API, Revit / BIM integrations, subscriptions, contracts and support.',
          'The Landscape Archive Foundation (standards steward, proposed) is the intended independent steward for public specification stewardship, the open RFC / registry process, and First Nations advisory review (proposed). It is not yet incorporated.'
        ],
        actions: [
          { label: 'Three-entity structure on Governance', href: `${GOVERNANCE_PATH}#three-entity-structure` }
        ]
      },
      {
        id: 'what-is-stewarded',
        heading: 'What is stewarded',
        paragraphs: [
          'Until the Foundation incorporates, the open specification remains published here under interim stewardship by The Landscape Vault Pty Ltd, with commercial operations through The Landscape Archive Pty Ltd.'
        ],
        bullets: [
          'TLA-185 / TLA-169 specification under CC BY-NC-ND 4.0',
          'TLA-VIS vocabulary and specification under CC BY 4.0; name and conformance mark retained',
          'Species values, automation, the plant engine, and commercial assets excluded from the open layer'
        ],
        actions: [
          { label: 'Licence', href: '/licence' },
          { label: 'Registry', href: REGISTRY_PATH }
        ]
      },
      {
        id: 'succession-and-incorporation',
        heading: 'Succession and incorporation',
        paragraphs: [
          'Formal wills, assignments, and succession instruments remain matters for counsel and entity formation. Governance pages state the public intention while incorporation is prepared.',
          'Copyright in the public specification is intended for assignment to the Foundation when a suitable independent entity is established.'
        ],
        actions: [
          { label: 'Founding charter', href: '/founding-charter' },
          { label: 'Governance', href: GOVERNANCE_PATH }
        ]
      }
    ]
  },  volunteers: {
    slug: 'volunteers',
    title: 'Volunteers',
    lead: `Practical ways to help steward the open ${TLA185_DISPLAY_ID} specification — documentation, schema review, crosswalks, and community outreach — while the Foundation operates under interim draft governance.`,
    placeholder: false,
    sections: [
      {
        id: 'why-volunteer',
        heading: 'Why volunteer',
        paragraphs: [
          'An open metadata standard only works if practitioners, researchers, and institutions can read, test, and improve it together. Volunteers extend what a small interim working group can maintain on its own.',
          'Contributions are unpaid and optional. They advance documentation, schema review, and community outreach for the public specification. Membership, governance participation, and commercial licensing follow separate published processes.'
        ]
      },
      {
        id: 'technical-reviewers',
        heading: 'Technical reviewers & registry contributors',
        paragraphs: [
          'A curated intake for people who can stress-test field-dictionary corners, conformance notes, and registry clarity.',
          'Public GitHub write access may remain limited while access controls are reviewed. Email critique, annotated pack review, and structured application notes are welcome and sufficient.',
          'Select Technical reviewer or Registry contributor in the application below. We match a small number of applicants to published needs; most expressions of interest will not receive an immediate placement.'
        ],
        bullets: [
          'Technical reviewers — schema pack clarity, examples, Evidence Checker–compatible fixtures, edge-case definitions',
          'Registry contributors — preferred labels, synonyms, regional module notes, citation hygiene',
          'Outside scope for this intake: unpaid product QA for commercial tooling, or unrestricted dumps of proprietary trait engines'
        ],
        actions: [
          { label: 'Apply — curated intake', href: '#apply' },
          { label: 'Truth-tellers programme', href: '/truth-tellers' },
          { label: 'Evidence Checker', href: '/evidence-checker' }
        ]
      },
      {
        id: 'ways-to-contribute',
        heading: 'Ways to contribute',
        bullets: [
          'Schema and documentation review — clarity, examples, and conformance notes on the schema portal',
          'Crosswalk and mapping work — Revit, GIS, nursery, and council exchange profiles',
          'Truth-telling field trials — documenting how claims are evidenced in real project bundles',
          'Translation and accessibility — plain-language summaries and screen-reader-friendly docs',
          'Community outreach — university studios, public-sector briefings, and practitioner roundtables'
        ]
      },
      {
        id: 'how-to-start',
        heading: 'How to start',
        paragraphs: [
          'The schema portal and field dictionary are the published entry points for technical contributions. For structured volunteer onboarding, working-group placement, or institutional partnership, use the application form below so contributions can be matched to published needs.',
          ...(isOpenStandardGithubPubliclyAvailable()
            ? []
            : [OPEN_STANDARD_GITHUB_UNAVAILABLE_NOTICE]),
          'Until a suitable independent entity is established, volunteer coordination runs through The Landscape Archive Pty Ltd as interim implementation partner. Submissions land in private R2 under foundation-volunteer-applications/ with admin email notification when mail is configured.'
        ],
        actions: [
          { label: 'Apply here', href: '#apply' },
          ...(isOpenStandardGithubPubliclyAvailable()
            ? [{ label: 'Open specification repository', href: OPEN_STANDARD_GITHUB_URL, external: true }]
            : [{ label: 'Open schema portal', href: FEDERATION_SCHEMA_PORTAL_URL, external: true }])
        ]
      }
    ]
  },
  'truth-tellers': {
    slug: 'truth-tellers',
    title: 'Truth-tellers',
    lead: 'Practitioners, researchers, Traditional Owner organisations, regulators, and institutions who insist that landscape project metadata states what was claimed and what supports it.',
    placeholder: false,
    sections: [
      {
        id: 'what-we-mean',
        heading: 'What truth-telling means',
        paragraphs: [
          'Implicit claims — “native planting,” “climate resilient,” “sustainable,” “culturally appropriate” — are stated precisely through the field dictionary and conformance rules.',
          'Structural requirements: taxon IDs; banded climate context; evidence links; sensitivity classes; synthetic-asset lineage.'
        ]
      },
      {
        id: 'who-counts',
        heading: 'Who truth-tellers are',
        bullets: [
          'Practitioners who document species, site context, and sustainability claims in exchange bundles',
          'Researchers and herbaria who supply taxonomic and trait evidence',
          'Traditional Owner organisations and cultural advisors who set protocol for restricted metadata',
          'Regulators, certifiers, and client teams who review disclosed claims',
          'Institutions that adopt the open standard as a shared reference'
        ]
      },
      {
        id: 'registry-intake',
        heading: 'Curated registry & technical intake',
        paragraphs: [
          'If you want to help stress-test dictionary corners or registry wording, use the curated Technical reviewers / Registry contributors path on Volunteers. Highly selective; GitHub may be limited — pack review by email is enough.'
        ],
        actions: [
          { label: 'Technical reviewers intake', href: '/volunteers#technical-reviewers' },
          { label: 'Apply to volunteer', href: '/volunteers#apply' }
        ]
      },
      {
        id: 'foundation-role',
        heading: "The Foundation's role",
        paragraphs: [
          'The Foundation defines how honest disclosure is encoded. Substantive verification remains with project teams and governing institutions.'
        ],
        actions: [{ label: 'Truth-telling charter', href: `${GOVERNANCE_PATH}#truth-telling` }]
      }
    ]
  },
  awards: {
    slug: 'awards',
    ...buildFoundationAwardsTopicPage({
      tla185DisplayId: TLA185_DISPLAY_ID,
      governancePath: GOVERNANCE_PATH,
      supportContactPath: FOUNDATION_SUPPORT_CONTACT_PATH,
      supportContactExternal: true
    })
  },
  media: {
    slug: 'media',
    title: 'Media',
    lead: `Press kit, brand assets, spokesperson contacts, and embargoed launch material for journalists covering the open ${TLA185_DISPLAY_ID} standard.`,
    placeholder: true,
    sections: [{ id: 'media-soon', heading: 'Media centre', paragraphs: [placeholderLead] }]
  },
  events: {
    slug: 'events',
    title: 'Events',
    lead: 'Roundtables, RFC sessions, university studios, and public briefings as the interim working group opens the specification for review.',
    placeholder: true,
    sections: [{ id: 'events-soon', heading: 'Events', paragraphs: [placeholderLead] }]
  }
})
