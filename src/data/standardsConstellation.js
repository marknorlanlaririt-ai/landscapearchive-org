/**
 * Standards constellation — TLA-185 spine + named orbits.
 * Honest maturity only: published / draft / in development.
 * Draft orbits link to public HTML stubs under /standards/* (consultation shapes).
 * Seal is commercial Archive — keep it off the Foundation open-standard list.
 */

import { TLA185_DISPLAY_ID, TLA185_FIELD_COUNT, REGISTRY_PATH } from './foundationWing.js'
import { getOrbitPathForConstellationId } from './standardsOrbits.js'
import { TLAVIS_DISPLAY_ID, TLAVIS_PATH, TLAVIS_TERM_COUNT } from './tlaVis.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'

/** @typedef {'published' | 'draft' | 'in-development'} ConstellationMaturity */

/**
 * @typedef {{
 *   id: string,
 *   shortName: string,
 *   schemaId: string | null,
 *   role: 'spine' | 'sibling' | 'orbit',
 *   maturity: ConstellationMaturity,
 *   maturityLabel: string,
 *   summary: string,
 *   href?: string | null
 * }} ConstellationItem
 */

export const STANDARDS_CONSTELLATION_TITLE = 'Standards constellation'

export const STANDARDS_CONSTELLATION_INTRO =
  `${TLA185_DISPLAY_ID} is the records spine (${TLA185_FIELD_COUNT} documented elements). ` +
  `${TLAVIS_DISPLAY_ID} is the published visualisation sibling (${TLAVIS_TERM_COUNT} terms). ` +
  'Named orbits extend provenance, evidence packaging, plant-form labelling, living-system delivery, and verification posture without creating a rival records dictionary. ' +
  'Draft orbit HTML stubs are linked below as consultation shapes.'

/** @type {readonly ConstellationItem[]} */
export const STANDARDS_CONSTELLATION = Object.freeze([
  {
    id: 'tla-185',
    shortName: TLA185_DISPLAY_ID,
    schemaId: null,
    role: 'spine',
    maturity: 'published',
    maturityLabel: 'Published',
    href: REGISTRY_PATH,
    summary:
      'Open landscape metadata field registry, schemas, and conformance criteria under CC BY-NC-ND 4.0. The gravity well for records orbits.'
  },
  {
    id: 'tla-vis',
    shortName: TLAVIS_DISPLAY_ID,
    schemaId: 'la.planting.tla-vis.v1',
    role: 'sibling',
    maturity: 'published',
    maturityLabel: 'Published',
    href: TLAVIS_PATH,
    summary:
      'Plant visualisation grammar under CC BY 4.0: habit, foliage, lamina, surface, bloom, condition, and provenance. Sibling to the records spine, not a rival dictionary.'
  },
  {
    id: 'tla-syn',
    shortName: 'TLA-SYN',
    schemaId: 'la.archive.synthetic-nature.v1',
    role: 'orbit',
    maturity: 'draft',
    maturityLabel: 'Draft',
    href: getOrbitPathForConstellationId('tla-syn'),
    summary:
      'Synthetic-nature provenance: how surveyed, modelled, generative, and composite assets declare lineage beside the spine.'
  },
  {
    id: 'tla-evid',
    shortName: 'TLA-EVID',
    schemaId: 'la.archive.audit-pack.v1',
    role: 'orbit',
    maturity: 'draft',
    maturityLabel: 'Draft',
    href: getOrbitPathForConstellationId('tla-evid'),
    summary:
      'Open landscape evidence / audit pack shape. Archive Seal remains a separate commercial attestation.'
  },
  {
    id: 'tla-ml',
    shortName: 'TLA-ML',
    schemaId: 'la.archive.ml-label.v1',
    role: 'orbit',
    maturity: 'draft',
    maturityLabel: 'Draft',
    href: getOrbitPathForConstellationId('tla-ml'),
    summary:
      'Plant-form label standard for ML Hub sidecars and dataset manifests. Foundation-facing name for the existing la.archive.ml-label.v1 schema.'
  },
  {
    id: 'tla-sub',
    shortName: 'TLA-Sub',
    schemaId: 'la.archive.substitution.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-sub'),
    summary:
      'Plant substitution and equivalency pack beside the spine. Consultation stub for phase-to-phase botanical change records.'
  },
  {
    id: 'tla-life',
    shortName: 'TLA-Life',
    schemaId: 'la.archive.lifecycle-states.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-life'),
    summary:
      'Lifecycle states for softscape instances: intent, installed, established, and removed with as-of dating.'
  },
  {
    id: 'tla-care',
    shortName: 'TLA-Care',
    schemaId: 'la.archive.care-obligations.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-care'),
    summary:
      'Establishment and maintenance obligation packs for maintainer handover beside the spine.'
  },
  {
    id: 'tla-soil',
    shortName: 'TLA-Soil',
    schemaId: 'la.archive.soil-media.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-soil'),
    summary:
      'Soil and growing-media asset profiles for planting zones beside the spine.'
  },
  {
    id: 'tla-hydro',
    shortName: 'TLA-Hydro',
    schemaId: 'la.archive.hydrozone.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-hydro'),
    summary:
      'Hydrozone identity and water-budget metadata for living-system stewardship.'
  },
  {
    id: 'tla-perf',
    shortName: 'TLA-Perf',
    schemaId: 'la.archive.living-performance.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-perf'),
    summary:
      'Living performance KPIs with measurement method and reporting period beside sustainability claims.'
  },
  {
    id: 'tla-lod',
    shortName: 'TLA-LOD',
    schemaId: 'la.archive.softscape-lod.v1',
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'In development',
    href: getOrbitPathForConstellationId('tla-lod'),
    summary:
      'Softscape delivery maturity gates for phase handover and procurement language.'
  },
  {
    id: 'tla-truth',
    shortName: 'TLA-Truth',
    schemaId: 'la.archive.site-truth.v1',
    role: 'orbit',
    maturity: 'draft',
    maturityLabel: 'Draft ask',
    href: getOrbitPathForConstellationId('tla-truth'),
    summary:
      'Site-ground truth verification status profile over TLA-EVID evidence. Status enums only; no continuous absolute ground truth.'
  },
  {
    id: 'regional-flora',
    shortName: 'Regional flora',
    schemaId: null,
    role: 'content',
    maturity: 'in-development',
    maturityLabel: 'Content under TLA-185',
    href: null,
    summary:
      'Region-scoped Library content under the same TLA-185 grammar. Not a new TLA. Australia is the sold fill; other hubs remain research packs until counsel-cleared.'
  },
  {
    id: 'deferred-orbits',
    shortName: 'Further orbits',
    schemaId: null,
    role: 'orbit',
    maturity: 'in-development',
    maturityLabel: 'Named and deferred',
    href: null,
    summary:
      'Cultural-protocol and plant-recipe stay named and deferred. Plant-instance identity stays named with them. Do not mint numbers for these yet.'
  }
])

export const STANDARDS_CONSTELLATION_FOOTNOTE =
  'Draft and in-development items are consultation shapes. ' +
  'Public draft pages live under /standards. ' +
  'Beside the constellation, the Foundation names institutional asks EBDA and ELDX ' +
  '(proposed stewardship instruments); see Governance. ' +
  (LICENSING_PRODUCT_COPY_HELD
    ? LICENSING_ENQUIRY_LINE
    : 'Commercial Library, Hub, Studio+™, populated datasets, and Archive Seal stay separately licensed.')
