/**
 * Foundation tools / open downloads — public artefacts only.
 * Never list Hub installers, Revit connectors, commercial `.tla`, or `.lapkg`.
 *
 * Self-serve interactive tools (Evidence Checker upload, schema portal validator)
 * are live. Local inspect ≠ Archive Seal / Foundation Approved / government approval.
 * See Evidence Checker ↔ TLA-EVID wiring notes.
 */

import {
  ADOPT_PATH,
  FEDERATION_SCHEMA_PORTAL_URL,
  FOUNDING_CHARTER_PATH,
  REGISTRY_PATH,
  REGISTRY_INTEGRITY_PATH,
  REGISTRY_INTEGRITY_JSON_PATH,
  TLA185_DISPLAY_ID
} from './foundationWing.js'
import { TLAVIS_DISPLAY_ID, TLAVIS_PATH, TLAVIS_VOCABULARY_HREF } from './tlaVis.js'
import { SCHEMA_PORTAL_URL } from './site.js'

/** Open package inspector (TLA-185 JSON + Archive Audit Pack `.tlaa`). */
export const EVIDENCE_CHECKER_PATH = '/evidence-checker'

/** Optional aggregated downloads landing (footer may deep-link artefacts directly). */
export const DOWNLOADS_PATH = '/downloads'

/**
 * When true, Evidence Checker upload UI, validator “try it” CTAs, and similar
 * self-serve tooling present as paused pending stewardship clarity.
 * Dictionary / registry / draft reference docs remain available.
 */
export const FOUNDATION_SELF_SERVE_TOOLS_PAUSED = false

export const FOUNDATION_TOOLS_PAUSED_NOTICE =
  'Interactive Foundation tools (Evidence Checker upload and validator try-it) are temporarily unavailable while stewardship and incorporation arrangements are clarified. The open TLA-185 specification remains available under CC BY-NC-ND 4.0. Draft dictionary, registry, and draft orbit pages (including TLA-EVID) remain available for citation.'

export const FOUNDATION_TOOLS_FOOTER_LABEL = 'Foundation tools'
export const FOUNDATION_TOOLS_DISCLAIMER =
  'Foundation tools (distinct from Landscape Archive Hub)'

export const FOUNDATION_DOWNLOAD_LINKS = Object.freeze([
  {
    id: 'schema-pack',
    label: `${TLA185_DISPLAY_ID} schema pack`,
    href: `${SCHEMA_PORTAL_URL}/schema/manifest.json`,
    external: true,
    note: 'Draft open JSON Schema modules + manifest',
    kind: 'reference'
  },
  {
    id: 'field-registry-preview',
    label: `${TLA185_DISPLAY_ID} field registry (preview JSON)`,
    href: '/foundation-wing/tla185-fields-preview.json',
    external: false,
    note: 'Public preview fields on this site (draft)',
    kind: 'reference'
  },
  {
    id: 'field-registry-page',
    label: 'Field registry page',
    href: REGISTRY_PATH,
    external: false,
    kind: 'reference'
  },
  {
    id: 'registry-integrity',
    label: `${TLA185_DISPLAY_ID} registry integrity`,
    href: REGISTRY_INTEGRITY_PATH,
    external: false,
    note: 'SHA-256 digests of published dictionary snapshots',
    kind: 'reference'
  },
  {
    id: 'registry-integrity-json',
    label: `${TLA185_DISPLAY_ID} integrity manifest (JSON)`,
    href: REGISTRY_INTEGRITY_JSON_PATH,
    external: false,
    note: 'Public content hashes for the preview registry snapshot',
    kind: 'reference'
  },
  {
    id: 'dictionary',
    label: 'Open field dictionary',
    href: `${FEDERATION_SCHEMA_PORTAL_URL}/dictionary`,
    external: true,
    note: 'Draft public grammar — calm reference',
    kind: 'reference'
  },
  {
    id: 'open-pack-zip',
    label: 'Open artefacts zip',
    href: '/foundation-wing/tla185-open-pack.zip',
    external: false,
    note: 'Preview JSON, crosswalks, draft constitution',
    kind: 'reference'
  },
  {
    id: 'tla-vis-vocabulary',
    label: `${TLAVIS_DISPLAY_ID} vocabulary JSON`,
    href: TLAVIS_VOCABULARY_HREF,
    external: false,
    note: '330 published terms — CC BY 4.0',
    kind: 'reference'
  },
  {
    id: 'tla-vis-page',
    label: `${TLAVIS_DISPLAY_ID} specification page`,
    href: TLAVIS_PATH,
    external: false,
    note: 'Published visualisation grammar — sibling to TLA-185',
    kind: 'reference'
  },
  {
    id: 'rfq-clause',
    label: 'RFQ / studio brief clause (.txt)',
    href: '/examples/tla185-rfq-clause.txt',
    external: false,
    note: 'Paste-ready TLA-185 procurement language for one real brief',
    kind: 'reference'
  },
  {
    id: 'conference-one-pager',
    label: 'Conference one-pager (.txt)',
    href: '/examples/tla185-conference-one-pager.txt',
    external: false,
    note: 'Front and back clarity lines — no institute logos; Seal distinct from Approved',
    kind: 'reference'
  },
  {
    id: 'schedule-remap',
    label: 'Schedule remap loop (teaching)',
    href: '/examples/before-after-conformance/',
    external: false,
    note: 'Messy planting schedule → TLA-185; empty fields stay empty',
    kind: 'reference'
  },
  {
    id: 'lod100-syn',
    label: 'LOD 100 + TLA-SYN (teaching)',
    href: '/examples/lod100-synthetic-provenance/',
    external: false,
    note: 'Procedural massing marked synthetic — not a surveyed taxon',
    kind: 'reference'
  },
  {
    id: 'schema-portal',
    label: 'Schema portal',
    href: FEDERATION_SCHEMA_PORTAL_URL,
    external: true,
    note: FOUNDATION_SELF_SERVE_TOOLS_PAUSED
      ? 'Dictionary and draft schemas — validator paused'
      : 'Schema portal',
    kind: 'reference'
  },
  {
    id: 'validator',
    label: 'Schema portal validator',
    href: `${SCHEMA_PORTAL_URL}/validate`,
    external: true,
    note: 'Local schema check — not Archive Seal, Foundation Approved, or government approval',
    kind: 'tool',
    paused: false
  },
  {
    id: 'adopt',
    label: 'Adopt kit (practitioner guide)',
    href: ADOPT_PATH,
    external: false,
    kind: 'reference'
  },
  {
    id: 'studio-pilot',
    label: 'Studio Pilot Kit',
    href: `${ADOPT_PATH}#studio-pilot`,
    external: false,
    note: FOUNDATION_SELF_SERVE_TOOLS_PAUSED
      ? 'Draft citation path — interactive validation paused'
      : 'Copy-paste studio brief',
    kind: 'reference'
  },
  {
    id: 'charter',
    label: 'Draft constitution / charter',
    href: FOUNDING_CHARTER_PATH,
    external: false,
    kind: 'reference'
  },
  {
    id: 'charter-md',
    label: 'Draft constitution (Markdown)',
    href: '/docs/FOUNDATION_DRAFT_CONSTITUTION.md',
    external: false,
    kind: 'reference'
  },
  {
    id: 'jurisdiction-packs',
    label: 'Jurisdiction packs (AU · UK · US)',
    href: '/jurisdiction-packs',
    external: false,
    note: 'Layer-2 jurisdiction bindings',
    kind: 'reference'
  },
  {
    id: 'jurisdiction-pack-schema',
    label: 'Jurisdiction pack schema',
    href: '/jurisdiction-packs/schema.json',
    external: false,
    kind: 'reference'
  },
  {
    id: 'crosswalk-uk',
    label: 'UK IFRS S2 crosswalk',
    href: '/crosswalk/uk-ifrs-s2',
    external: false,
    kind: 'reference'
  },
  {
    id: 'crosswalk-aasb',
    label: 'AASB S2 crosswalk',
    href: '/crosswalk/aasb-s2',
    external: false,
    kind: 'reference'
  },
  {
    id: 'crosswalk-eu',
    label: 'EU CSRD / ESRS crosswalk',
    href: '/crosswalk/eu-csrd-esrs',
    external: false,
    kind: 'reference'
  },
  {
    id: 'crosswalk-us',
    label: 'US SEC climate crosswalk',
    href: '/crosswalk/us-sec-climate',
    external: false,
    kind: 'reference'
  },
  {
    id: 'evidence-checker',
    label: 'Foundation Evidence Checker',
    href: EVIDENCE_CHECKER_PATH,
    external: false,
    note: 'Browser-local inspect of open TLA-185 JSON and Archive Audit Packs (.tlaa)',
    kind: 'tool',
    paused: false
  }
])

/** Compact footer subset — keep the column scannable. */
export const FOUNDATION_DOWNLOAD_FOOTER_LINKS = Object.freeze(
  [
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'dictionary'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'field-registry-preview'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'registry-integrity'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'open-pack-zip'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'adopt'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'charter'),
    FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'crosswalk-uk'),
    !FOUNDATION_SELF_SERVE_TOOLS_PAUSED && FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'validator'),
    !FOUNDATION_SELF_SERVE_TOOLS_PAUSED && FOUNDATION_DOWNLOAD_LINKS.find((l) => l.id === 'evidence-checker'),
    { id: 'all-downloads', label: 'All Foundation downloads', href: DOWNLOADS_PATH, external: false },
    { id: 'licence-scope', label: 'Licence & scope', href: '/licence', external: false }
  ].filter(Boolean)
)
