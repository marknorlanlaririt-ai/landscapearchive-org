/**
 * Potential commercial Archive holdings beyond the plant record.
 * Named on the public Foundation site. Not published. Not a Foundation standard.
 */

export const FURTHER_HOLDINGS_SECTION_ID = 'further-holdings'
export const FURTHER_HOLDINGS_PATH = `/#${FURTHER_HOLDINGS_SECTION_ID}`
export const FURTHER_HOLDINGS_HEADING = 'Further holdings'
export const FURTHER_HOLDINGS_NOTE_PATH = '/articles/further-holdings'

export const FURTHER_HOLDINGS_STATUS_LINE =
  'Potential products of the commercial Archive. Not published. Not a Foundation standard.'

export const FURTHER_HOLDINGS_PARAGRAPHS = Object.freeze([
  'The record the Archive keeps today is the plant: identity, measured traits, sources, and a model. A further holding would use that same shape for a material, a medium, or a fitting. Nothing in this section is in the Library.',
  'Specification systems and manufacturer catalogues already describe much of this work. They specify a task, or a product as it is sold now.'
])

export const FURTHER_HOLDINGS_BULLETS = Object.freeze([
  'Australia. NATSPEC BUILDING Landscape and AUS-SPEC: paving, concrete pavement, granular surfaces, walling and edging, and decking.',
  'New Zealand. Masterspec Landscapes, a clause library that can cite branded products from miproducts.',
  'United Kingdom. NBS Source keeps structured product data, literature, and digital objects from manufacturers, including paving.',
  'Manufacturer files. CADdetails and ARCAT host CAD and Revit families for exterior improvements, including unit paving.',
  'Pictures and samples. Render libraries store surfaces. Sample services move physical swatches.'
])

export const FURTHER_HOLDINGS_FACTS = Object.freeze([
  {
    label: 'Hardscape materials',
    value:
      'A holding would be the material record: identity, measured performance, provenance, a dated source, and a model, kept beside the plant. The Archive does not hold one today.'
  },
  {
    label: 'Site furniture and fittings',
    value:
      'The same manufacturer catalogues already list benches, edging, drinking fountains, and similar fittings. A record would keep the fitting after the SKU is withdrawn.'
  },
  {
    label: 'Growing media',
    value:
      'Specified blends, structural soils, and green-roof substrates are products. Broad soil maps already exist and stay cited: ISRIC SoilGrids globally, and national surveys such as ASRIS and USDA SSURGO.'
  },
  {
    label: 'Drainage assemblies',
    value:
      'CIRIA’s SuDS guidance and the Benefits of SuDS Tool (United Kingdom), and water-sensitive urban design as written into Australian specification, describe the work. The units, media, and tanks inside an assembly are closer to a product record.'
  },
  {
    label: 'External lighting',
    value:
      'Photometric files and fittings are manufacturer libraries. A record would keep the fitting, the file, and the date it was current.'
  },
  {
    label: 'Drawings and practice papers',
    value:
      'These already have custodians, including the Landscape Institute archive at The MERL (United Kingdom), the Canadian Centre for Architecture, and university collections such as the Environmental Design Archives at Berkeley.'
  },
  {
    label: 'Tree valuation',
    value:
      'Methods already exist: i-Tree (United States Forest Service; used in the United States, Canada, Europe, and Australia) and CAVAT (United Kingdom). A plant record can cite the method. The Archive does not need to become the calculator.'
  },
  {
    label: 'Nursery availability and price',
    value:
      'Lists change by region and season. Keeping them as a durable record would state a fact that has already moved.'
  }
])
