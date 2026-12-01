/**
 * Public draft orbit pages — Phase-1 consultation shapes only.
 * Do not claim published / normative. Do not open Archive Seal.
 * Spine remains TLA-185 (standardsConstellation.js).
 */

import { TLA185_DISPLAY_ID } from './foundationWing.js'

/** @typedef {'tla-syn' | 'tla-evid' | 'tla-ml' | 'tla-sub' | 'tla-life' | 'tla-care' | 'tla-soil' | 'tla-hydro' | 'tla-perf' | 'tla-lod' | 'tla-truth'} OrbitSlug */

/**
 * @typedef {{
 *   slug: OrbitSlug,
 *   shortName: string,
 *   schemaId: string,
 *   path: string,
 *   title: string,
 *   description: string,
 *   maturityLabel: string,
 *   purpose: string[],
 *   outOfScope: { notThis: string, where: string }[],
 *   enumerations?: { field: string, values: string }[],
 *   sidecarModules?: string[],
 *   normativeIntent: string[],
 *   foundationVsArchive: { foundation: string, archive: string }[],
 *   exampleHref: string,
 *   exampleFilename: string,
 *   schemaHref: string,
 *   schemaFilename: string
 * }} OrbitPage
 */

export const STANDARDS_ORBITS_INDEX_PATH = '/standards'

export const STANDARDS_ORBIT_MATURITY_BANNER =
  'Draft consultation shape. Archive Seal stays a separate commercial attestation.'

/** @type {readonly OrbitPage[]} */
export const STANDARDS_ORBITS = Object.freeze([
  {
    slug: 'tla-syn',
    shortName: 'TLA-SYN',
    schemaId: 'la.archive.synthetic-nature.v1',
    path: '/standards/tla-syn',
    title: 'TLA-SYN — Synthetic nature provenance',
    description:
      'Draft orbit: portable provenance pack for surveyed, modelled, generative, and composite landscape assets.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable provenance pack so project interchange can state whether an asset is surveyed, modelled, generative, or composite; who created or transformed it; which tools and recipes participated at a metadata level; and how the claim sits beside ${TLA185_DISPLAY_ID} botanical and site fields.`,
      `${TLA185_DISPLAY_ID} remains the single field grammar. This orbit profiles lineage — it does not add a rival dictionary. Taxon claims stay on the spine.`
    ],
    outOfScope: [
      { notThis: 'Archive Seal issue / crypto / Stripe', where: 'Commercial Archive product docs' },
      { notThis: 'Full Workbench recipe binaries', where: 'Proprietary product depth' },
      { notThis: 'Training weights / model checkpoints', where: 'Separate ML / commercial licences' },
      { notThis: 'A second plant field registry', where: `Forbidden — use ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'nature_class',
        values: 'surveyed | modelled | synthetic | composite | unknown'
      },
      {
        field: 'generation.method',
        values: 'none | procedural | photogrammetry | generative_ai | manual_sculpt | mixed | other'
      },
      {
        field: 'lineage.parents[].role',
        values: 'source_mesh | recipe | photograph | survey | composite_layer | other'
      },
      {
        field: 'disclosure.viewer_facing_label',
        values: 'required when nature_class is synthetic or composite'
      }
    ],
    sidecarModules: ['identity', 'instances', 'views'],
    normativeIntent: [
      'When elevated from draft: any exchange bundle that presents render-ready vegetation as if surveyed without nature_class / disclosure is non-conformant to this orbit.',
      `${TLA185_DISPLAY_ID} taxon and site fields remain authoritative for botanical and climate claims; this orbit only adds provenance.`,
      'Commercial products may embed richer private lineage; the open pack is the portable subset.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open provenance shape for teaching and citation.',
        archive: 'May implement richer tooling and paid workflows.'
      },
      {
        foundation: 'Does not issue Archive Seal.',
        archive: 'Archive Seal remains a separate commercial attestation.'
      }
    ],
    exampleHref: '/examples/orbits/tla-syn-example.json',
    exampleFilename: 'tla-syn-example.json',
    schemaHref: '/schemas/orbits/tla-syn.required.schema.json',
    schemaFilename: 'tla-syn.required.schema.json'
  },
  {
    slug: 'tla-evid',
    shortName: 'TLA-EVID',
    schemaId: 'la.archive.audit-pack.v1',
    path: '/standards/tla-evid',
    title: 'TLA-EVID — Landscape evidence / audit pack',
    description:
      'Draft orbit: open evidence and audit pack shape for sustainability, climate, and botanical claims.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable audit / evidence pack so a project handover can answer which sustainability, climate, or botanical claims were made; which ${TLA185_DISPLAY_ID} fields those claims sit on; what evidence URIs or method notes support them; and what remains professional judgement versus documented evidence.`,
      'This orbit packages how claims point at evidence. It does not replace Archive Seal, Foundation Approved criteria (when published), or a second field dictionary.'
    ],
    outOfScope: [
      { notThis: 'GHG inventory methodology', where: 'Specialist carbon protocols' },
      { notThis: 'Legal / statutory filings', where: 'Jurisdiction-specific compliance' },
      { notThis: 'Archive Seal issue or crypto manifests', where: 'Commercial Archive attestation' },
      { notThis: 'World flora dump', where: 'Forbidden expansion path' }
    ],
    enumerations: [
      {
        field: 'claims[].topic',
        values: 'botanical | climate | sustainability | risk | cultural | synthetic | other'
      },
      {
        field: 'claims[].evidence[].kind',
        values: 'method_note | dataset | report | photo | survey | standard_ref | measurement | other'
      },
      {
        field: 'claims[].confidence',
        values: 'documented | partial | asserted_without_uri | unknown'
      },
      {
        field: 'pack.scope',
        values: 'taxon | site | project | composition | other'
      }
    ],
    sidecarModules: ['identity', 'instances'],
    normativeIntent: [
      `When elevated from draft: claims that appear in ${TLA185_DISPLAY_ID} sustainability / climate fields should be linkable from an audit pack via tla185.field_id or json_path.`,
      'Missing evidence is expressible (confidence, residual_judgement) — silence is worse than “asserted without URI”.',
      'Cultural restricted material may be flagged and excluded from the open pack; do not dump sensitive content into a public evidence URI list.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open evidence structure — free to cite when elevated.',
        archive: 'May implement richer audit tooling and paid attestation products.'
      },
      {
        foundation: 'Foundation Approved (when criteria published) is open-spec conformance assessment.',
        archive: 'Archive Seal is commercial period-bound attestation.'
      }
    ],
    exampleHref: '/examples/orbits/tla-evid-example.json',
    exampleFilename: 'tla-evid-example.json',
    schemaHref: '/schemas/orbits/tla-evid.required.schema.json',
    schemaFilename: 'tla-evid.required.schema.json'
  },
  {
    slug: 'tla-ml',
    shortName: 'TLA-ML',
    schemaId: 'la.archive.ml-label.v1',
    path: '/standards/tla-ml',
    title: 'TLA-ML — Plant-form label standard',
    description:
      'Draft orbit: Foundation-facing name for the existing plant-form ML label schema (la.archive.ml-label.v1).',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      'Elevate the public short name TLA-ML for the existing machine schema la.archive.ml-label.v1 so institutes can cite a Foundation-readable orbit beside the spine.',
      `In scope: per-asset sidecar shape, dataset manifest compatibility, part / modality / quality / training_role / taxonomy hints / rights, and optional id-only links to recipes. Out of scope: ${TLA185_DISPLAY_ID} field registry, regional flora inventories, model weights, Archive Seal, and world flora dumps.`
    ],
    outOfScope: [
      { notThis: `${TLA185_DISPLAY_ID} field registry`, where: 'Spine — labels may point at taxon fields only' },
      { notThis: 'Regional flora inventories', where: 'TLA-185 content, not a new TLA' },
      { notThis: 'Model weights / trainers', where: 'Product / research systems' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' }
    ],
    enumerations: [
      {
        field: 'modality',
        values: 'mesh | photo | silhouette | other'
      },
      {
        field: 'part',
        values:
          'whole_plant | leaf | flower | fruit | twig | branch | trunk | bark | root | seed | stem | cluster | foliage_spray | other'
      },
      {
        field: 'quality',
        values: 'gold | good | ok | reject'
      },
      {
        field: 'training_role',
        values: 'train | val | test | holdout | unassigned'
      },
      {
        field: 'form_label',
        values: 'habit | leaf | bark | flower | fruit | crown | other'
      }
    ],
    sidecarModules: ['identity', 'instances', 'views'],
    normativeIntent: [
      'schema_id remains la.archive.ml-label.v1 for new labels — do not invent a second id.',
      'schema_version stays integer 1 while Hub asserts === 1.',
      'Public short name TLA-ML always carries Draft until elevated. Do not fork into la.foundation.ml-label.v1.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes TLA-ML orbit docs for teaching and RFQ language.',
        archive: 'Runs Hub labeller, R2 pack pipelines, and paid datasets.'
      },
      {
        foundation: 'Does not claim training performance.',
        archive: 'Moat = filled data and tools, not the open label shape.'
      }
    ],
    exampleHref: '/examples/orbits/tla-ml-example.json',
    exampleFilename: 'tla-ml-example.json',
    schemaHref: '/schemas/orbits/tla-ml.required.schema.json',
    schemaFilename: 'tla-ml.required.schema.json'
  },
  {
    slug: 'tla-sub',
    shortName: 'TLA-Sub',
    schemaId: 'la.archive.substitution.v1',
    path: '/standards/tla-sub',
    title: 'TLA-Sub — Plant substitution / equivalency',
    description:
      'Draft orbit: portable pack for documenting plant substitutions and equivalency claims beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable substitution pack so phase handovers can record which plant was specified, what replaced it, on what equivalency basis, and which ${TLA185_DISPLAY_ID} taxon fields the claim sits on.`,
      `${TLA185_DISPLAY_ID} remains the botanical authority. This orbit profiles substitution lineage and reviewer-readable equivalency notes.`
    ],
    outOfScope: [
      { notThis: 'Archive Seal issue / crypto', where: 'Commercial Archive attestation' },
      { notThis: 'Procurement approval workflow', where: 'Project / ERP systems' },
      { notThis: 'A second plant field registry', where: `Spine — ${TLA185_DISPLAY_ID}` },
      { notThis: 'World flora dump', where: 'Forbidden expansion path' }
    ],
    enumerations: [
      {
        field: 'phase',
        values: 'design | tender | construction | maintenance | as_built | other'
      },
      {
        field: 'equivalency.basis',
        values: 'botanical | functional | aesthetic | cost | availability | other'
      },
      {
        field: 'equivalency.confidence',
        values: 'documented | partial | asserted | unknown'
      }
    ],
    sidecarModules: ['identity', 'instances'],
    normativeIntent: [
      'When elevated from draft: substitutions that affect botanical or sustainability claims should be linkable from this pack via tla185_refs.',
      'Equivalency basis and confidence must be expressible. Silence is worse than asserted without documentation.',
      'Commercial products may embed richer approval workflows; the open pack is the portable audit subset.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open substitution shape for teaching, RFQ language, and phase handover.',
        archive: 'May implement richer substitution tooling and paid attestation products.'
      },
      {
        foundation: 'Does not issue Archive Seal.',
        archive: 'Archive Seal remains a separate commercial attestation.'
      }
    ],
    exampleHref: '/examples/orbits/tla-sub-example.json',
    exampleFilename: 'tla-sub-example.json',
    schemaHref: '/schemas/orbits/tla-sub.required.schema.json',
    schemaFilename: 'tla-sub.required.schema.json'
  },
  {
    slug: 'tla-life',
    shortName: 'TLA-Life',
    schemaId: 'la.archive.lifecycle-states.v1',
    path: '/standards/tla-life',
    title: 'TLA-Life — Lifecycle states (intent / installed / established)',
    description:
      'Draft orbit: phase-labelled lifecycle states for softscape instances beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable lifecycle profile so a plant instance can be tagged intent, installed, established, or removed with an as-of date and ${TLA185_DISPLAY_ID} field pointers.`,
      'This orbit names delivery and establishment posture. It does not replace instance identity systems or a rival botanical dictionary.'
    ],
    outOfScope: [
      { notThis: 'Global plant-instance UUID registry', where: 'Deferred instance-identity orbit' },
      { notThis: 'Phenology / temporal succession modelling', where: 'Separate research / product depth' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: `${TLA185_DISPLAY_ID} field registry`, where: 'Spine' }
    ],
    enumerations: [
      {
        field: 'lifecycle.state',
        values: 'intent | installed | established | removed | unknown'
      }
    ],
    sidecarModules: ['identity', 'instances', 'spatial'],
    normativeIntent: [
      'When elevated from draft: lifecycle state changes that affect performance or maintenance claims should be traceable in interchange metadata.',
      'State transitions carry as_of timestamps. Unknown is explicit.',
      'Intent versus as-built divergence is a first-class consultation topic for this orbit.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open lifecycle state shape for teaching and asset-register language.',
        archive: 'May implement richer CMMS / GIS integration and paid workflows.'
      },
      {
        foundation: 'Does not claim continuous site monitoring.',
        archive: 'Operational telemetry stays in product systems.'
      }
    ],
    exampleHref: '/examples/orbits/tla-life-example.json',
    exampleFilename: 'tla-life-example.json',
    schemaHref: '/schemas/orbits/tla-life.required.schema.json',
    schemaFilename: 'tla-life.required.schema.json'
  },
  {
    slug: 'tla-care',
    shortName: 'TLA-Care',
    schemaId: 'la.archive.care-obligations.v1',
    path: '/standards/tla-care',
    title: 'TLA-Care — Establishment & maintenance obligations',
    description:
      'Draft orbit: structured establishment and maintenance obligation packs beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable care-obligation pack so handovers can list establishment windows, maintenance regimes, inspection cadence, and replacement assumptions with ${TLA185_DISPLAY_ID} field links.`,
      'This orbit packages maintainer-facing duties encoded in the project archive. Contract law and jurisdictional compliance stay outside the open shape.'
    ],
    outOfScope: [
      { notThis: 'Legal warranty text', where: 'Contract / jurisdiction-specific counsel' },
      { notThis: 'CMMS work-order execution', where: 'Operations systems' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'obligations[].kind',
        values: 'establishment | maintenance | inspection | replacement | other'
      },
      {
        field: 'obligations[].cadence',
        values: 'once | weekly | monthly | seasonal | annual | event_driven | other'
      }
    ],
    sidecarModules: ['identity', 'instances', 'spatial'],
    normativeIntent: [
      'When elevated from draft: care obligations referenced in sustainability or performance claims should be linkable from this pack.',
      'Obligation records carry human-readable descriptions plus optional period bounds.',
      'Missing obligations are worse than explicit unknown cadence on critical establishment windows.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open obligation shape for teaching and maintenance handover language.',
        archive: 'May implement richer scheduling tools and paid maintenance products.'
      },
      {
        foundation: 'Does not enforce contractual performance.',
        archive: 'Enforcement stays in project agreements and operations.'
      }
    ],
    exampleHref: '/examples/orbits/tla-care-example.json',
    exampleFilename: 'tla-care-example.json',
    schemaHref: '/schemas/orbits/tla-care.required.schema.json',
    schemaFilename: 'tla-care.required.schema.json'
  },
  {
    slug: 'tla-soil',
    shortName: 'TLA-Soil',
    schemaId: 'la.archive.soil-media.v1',
    path: '/standards/tla-soil',
    title: 'TLA-Soil — Soil / growing media asset pack',
    description:
      'Draft orbit: portable growing-media profile for softscape delivery beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable soil / growing-media pack so projects can declare profile name, depth, composition notes, and ${TLA185_DISPLAY_ID} site-field pointers for planting zones.`,
      'This orbit profiles substrate assets that planting intent depends on. Geotechnical investigation reports and lab certificates stay as evidence URIs in TLA-EVID where needed.'
    ],
    outOfScope: [
      { notThis: 'Full geotechnical investigation schema', where: 'Specialist engineering protocols' },
      { notThis: 'Contamination remediation workflow', where: 'Regulatory / environmental compliance' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'media.profile_class',
        values: 'native | engineered | imported | container | green_roof | other | unknown'
      }
    ],
    sidecarModules: ['identity', 'spatial'],
    normativeIntent: [
      'When elevated from draft: planting claims that assume a specific media profile should be linkable from this pack.',
      'Depth and composition may be partial at early LOD gates; unknown is explicit.',
      'Commercial products may embed richer lab-result binaries; the open pack is the portable subset.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open media profile shape for teaching and specification language.',
        archive: 'May implement richer substrate libraries and paid datasets.'
      },
      {
        foundation: 'Does not certify soil suitability.',
        archive: 'Professional judgement and local standards remain with practitioners.'
      }
    ],
    exampleHref: '/examples/orbits/tla-soil-example.json',
    exampleFilename: 'tla-soil-example.json',
    schemaHref: '/schemas/orbits/tla-soil.required.schema.json',
    schemaFilename: 'tla-soil.required.schema.json'
  },
  {
    slug: 'tla-hydro',
    shortName: 'TLA-Hydro',
    schemaId: 'la.archive.hydrozone.v1',
    path: '/standards/tla-hydro',
    title: 'TLA-Hydro — Hydrozone / water budget',
    description:
      'Draft orbit: hydrozone identity and water-budget metadata beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable hydrozone pack so projects can declare zone identity, annual water budget, irrigation method, and ${TLA185_DISPLAY_ID} climate / site field links.`,
      'This orbit packages water-demand assumptions for living performance review. Detailed hydraulic engineering models stay in specialist tools and evidence packs.'
    ],
    outOfScope: [
      { notThis: 'Hydraulic pipe network BIM', where: 'Engineering authoring environments' },
      { notThis: 'Utility billing / meter integration', where: 'Operations systems' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'hydrozone.irrigation_method',
        values: 'none | drip | spray | subsurface | passive | mixed | other'
      },
      {
        field: 'hydrozone.water_source',
        values: 'municipal | harvested | recycled | groundwater | other | unknown'
      }
    ],
    sidecarModules: ['identity', 'spatial'],
    normativeIntent: [
      'When elevated from draft: sustainability or performance claims that assume a water budget should be linkable from this pack.',
      'Budget figures carry method notes and reporting period where available.',
      'Passive and mixed irrigation methods are first-class enum values.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open hydrozone shape for teaching and water-stewardship language.',
        archive: 'May implement richer irrigation design tools and paid workflows.'
      },
      {
        foundation: 'Does not guarantee water savings outcomes.',
        archive: 'Measured performance stays in operations and evidence packs.'
      }
    ],
    exampleHref: '/examples/orbits/tla-hydro-example.json',
    exampleFilename: 'tla-hydro-example.json',
    schemaHref: '/schemas/orbits/tla-hydro.required.schema.json',
    schemaFilename: 'tla-hydro.required.schema.json'
  },
  {
    slug: 'tla-perf',
    shortName: 'TLA-Perf',
    schemaId: 'la.archive.living-performance.v1',
    path: '/standards/tla-perf',
    title: 'TLA-Perf — Living performance KPIs',
    description:
      'Draft orbit: living-system performance KPIs with measurement method beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable living-performance pack so projects can declare KPI targets, units, measurement method, reporting period, and ${TLA185_DISPLAY_ID} field links for sustainability claims.`,
      'This orbit packages how living performance is stated and measured. Carbon accounting methodologies and statutory filings stay in specialist protocols and TLA-EVID evidence.'
    ],
    outOfScope: [
      { notThis: 'GHG inventory methodology', where: 'Specialist carbon protocols' },
      { notThis: 'Legal / statutory filings', where: 'Jurisdiction-specific compliance' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'kpis[].metric_class',
        values: 'canopy_cover | survival_rate | water_use | biodiversity_proxy | heat_mitigation | other'
      },
      {
        field: 'measurement.method_class',
        values: 'survey | sensor | model | professional_judgement | mixed | other'
      }
    ],
    sidecarModules: ['identity', 'spatial', 'instances'],
    normativeIntent: [
      'When elevated from draft: performance claims in interchange metadata should be linkable to KPI rows and measurement method notes.',
      'Targets without measurement method must carry explicit professional_judgement or unknown posture.',
      'Reporting period bounds accompany KPI rows where a time window applies.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open KPI shape for teaching and sustainability disclosure language.',
        archive: 'May implement richer monitoring integrations and paid analytics.'
      },
      {
        foundation: 'Does not certify outcome achievement.',
        archive: 'Verified performance stays in evidence packs and operations.'
      }
    ],
    exampleHref: '/examples/orbits/tla-perf-example.json',
    exampleFilename: 'tla-perf-example.json',
    schemaHref: '/schemas/orbits/tla-perf.required.schema.json',
    schemaFilename: 'tla-perf.required.schema.json'
  },
  {
    slug: 'tla-lod',
    shortName: 'TLA-LOD',
    schemaId: 'la.archive.softscape-lod.v1',
    path: '/standards/tla-lod',
    title: 'TLA-LOD — Softscape delivery maturity gates',
    description:
      'Draft orbit: softscape level-of-development gates for phase handover beside the spine.',
    maturityLabel: 'Draft consultation shape',
    purpose: [
      `Define a portable softscape LOD pack so deliverables can declare maturity gate, delivery phase, completeness posture, and ${TLA185_DISPLAY_ID} field coverage notes.`,
      'This orbit names what is sufficiently specified at each gate. Hardscape / civil LOD frameworks stay in parallel BIM conventions.'
    ],
    outOfScope: [
      { notThis: 'Full BIM LOD 100–500 hardscape spec', where: 'Parallel BIM / IFC conventions' },
      { notThis: 'Authoring-tool native LOD objects', where: 'Proprietary product depth' },
      { notThis: 'Archive Seal', where: 'Commercial attestation' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'lod.gate',
        values: 'concept | design_intent | tender | construction_issue | as_built | maintenance'
      },
      {
        field: 'lod.completeness',
        values: 'skeletal | partial | detailed | verified | unknown'
      }
    ],
    sidecarModules: ['identity', 'instances', 'views'],
    normativeIntent: [
      'When elevated from draft: interchange bundles should declare softscape LOD gate at handover.',
      'Completeness unknown is explicit rather than implied by missing metadata.',
      'Gate transitions should be traceable across project phases.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open softscape LOD shape for teaching and procurement language.',
        archive: 'May implement richer validation tooling and paid conformance products.'
      },
      {
        foundation: 'Does not replace Foundation Approved criteria when published.',
        archive: 'Foundation Approved and Archive Seal remain separate programmes.'
      }
    ],
    exampleHref: '/examples/orbits/tla-lod-example.json',
    exampleFilename: 'tla-lod-example.json',
    schemaHref: '/schemas/orbits/tla-lod.required.schema.json',
    schemaFilename: 'tla-lod.required.schema.json'
  },
  {
    slug: 'tla-truth',
    shortName: 'TLA-Truth',
    schemaId: 'la.archive.site-truth.v1',
    path: '/standards/tla-truth',
    title: 'TLA-Truth — Site-ground truth verification status',
    description:
      'Draft ask: verification status profile for site and survey claims beside TLA-EVID. Status enums only.',
    maturityLabel: 'Draft ask',
    purpose: [
      `Define a thin verification-status profile so site and survey claims can declare draft, conformance_checked, human_accepted, seal_attested, or rejected posture with method notes pointing at TLA-EVID URIs and optional Veritas run ids.`,
      'This orbit names verification posture over existing evidence packs. It records status and pointers. It does not assert continuous or absolute ground truth.'
    ],
    outOfScope: [
      { notThis: 'Continuous ground-truth telemetry', where: 'Explicitly forbidden posture for this orbit' },
      { notThis: 'Drone capture product schema', where: 'Separate product / research depth' },
      { notThis: 'Archive Seal crypto requirement', where: 'Optional pointer only; Seal stays commercial' },
      { notThis: 'Second field dictionary', where: `Spine — ${TLA185_DISPLAY_ID}` }
    ],
    enumerations: [
      {
        field: 'verification.status',
        values: 'draft | conformance_checked | human_accepted | seal_attested | rejected'
      },
      {
        field: 'verification.method',
        values: 'desk_review | field_visit | survey | photo | mixed | other'
      },
      {
        field: 'site_ground.scope',
        values: 'taxon | bed | site | composition | other'
      }
    ],
    sidecarModules: ['identity', 'spatial', 'instances'],
    normativeIntent: [
      'When elevated from draft: verification status must be one of the enumerated values. continuous_ground_truth is not a valid status.',
      'Method notes and evid_pack_ref link to TLA-EVID packs; this orbit does not duplicate evidence URIs.',
      'seal_attested is a pointer posture only. This pack does not issue Archive Seal.'
    ],
    foundationVsArchive: [
      {
        foundation: 'Publishes the open verification-status shape as an institutional ask for consultation.',
        archive: 'May implement Veritas runs, richer audit tooling, and paid attestation.'
      },
      {
        foundation: 'Does not claim absolute site truth.',
        archive: 'Operational sensing and seal products stay separately licensed.'
      }
    ],
    exampleHref: '/examples/orbits/tla-truth-example.json',
    exampleFilename: 'tla-truth-example.json',
    schemaHref: '/schemas/orbits/tla-truth.required.schema.json',
    schemaFilename: 'tla-truth.required.schema.json'
  }
])

/** @param {string} slug */
export function getOrbitBySlug(slug) {
  return STANDARDS_ORBITS.find((orbit) => orbit.slug === slug) ?? null
}

/** @param {string} constellationId */
export function getOrbitPathForConstellationId(constellationId) {
  const match = STANDARDS_ORBITS.find((orbit) => orbit.slug === constellationId)
  return match?.path ?? null
}
