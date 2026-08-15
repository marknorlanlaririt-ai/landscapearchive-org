/**
 * Landscape Archive Tools roster for Foundation licence copy.
 * Names and one-liners follow la-desktop/src/profession-apps/tools-manifest.json
 * plus shipped desks that sit beside that manifest (Veritas, ML Hub, Plant LOD Pipeline,
 * Plant Workbench / Plant Studio / Plant Engine). Do not invent partners, public downloads, or licences.
 */

export const SOFTWARE_ROSTER_DISTRIBUTION_NOTE =
  'Landscape Archive Tools and related desks run as local Windows applications. Some are staged to a Landscape Archive Tools folder rather than offered as a public download. The licence still applies when they run.'

export const SOFTWARE_ROSTER_LOCAL_FILES_NOTE =
  'TLA-Institute, TLA-SpeciesNote, and Veritas work on files you open or save on the device. They do not upload botanist notes, survey files, or imagery to Archive unless you separately use a signed-in sync, Hub, or API feature that sends that material.'

/** @type {readonly { name: string, blurb: string }[]} */
export const LANDSCAPE_ARCHIVE_SOFTWARE_ROSTER = Object.freeze([
  { name: 'TLA-Dictionary', blurb: 'Local TLA-185 dictionary browser: search, term detail, and cite export.' },
  { name: 'TLA-Library', blurb: 'Local Library catalogue of entitled plant records. Australia is the live commercial fill.' },
  { name: 'TLA-Authoring', blurb: 'Record and term authoring workbench with local draft packs.' },
  { name: 'TLA-Teaching', blurb: 'Offline teaching modules and student handout export.' },
  { name: 'TLA-Institute', blurb: 'Offline conformance workbench for institutions: join kit, dictionary, gap scan, DRAFT orbit binding, and teaching packs.' },
  { name: 'TLA-Evidence', blurb: 'Local validator for JSON bundles and Archive Audit Packs (.tlaa).' },
  { name: 'TLA-Procurement', blurb: 'RFQ checklist and published procurement sentence, with local export.' },
  { name: 'TLA-Seal', blurb: 'Local Archive Seal workstation: hash, mark, and verify on the device.' },
  { name: 'TLA-DataAPI', blurb: 'Local Data API console for entitled machine access.' },
  { name: 'TLA-RevitBridge', blurb: 'Hub and Revit connector workstation.' },
  { name: 'TLA-PlantAssembler', blurb: 'Desktop craft host for Plant Assembler.' },
  { name: 'Landscape Archive Plant Studio', blurb: 'Preview plants on your computer. Plant Workbench is still the daily modeller.' },
  { name: 'TLA-PlantPilot', blurb: 'Photo to morphology brief to Blender generate, when Blender is installed.' },
  { name: 'TLA-SpeciesNote', blurb: 'Local measured species notes that Veritas can open.' },
  { name: 'TLA-PlantLodPipeline', blurb: 'LOD 100–400 stage tooling toward a Revit import package and entitled Hub ship.' },
  { name: 'Veritas', blurb: 'Practitioner plant modelling desk: job, draft mesh or plan, completeness, and QC.' },
  { name: 'Landscape Archive ML Hub', blurb: 'Local machine-learning desk for Archive plant workflows.' },
  { name: 'Plant Workbench', blurb: 'Modeller host for Archive plant craft.' },
  { name: 'Plant Engine', blurb: 'Blender add-on that shares the Archive plant recipe and export path.' }
])
