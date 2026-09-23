#!/usr/bin/env node
/**
 * Fail-closed messy-schedule → TLA-185 teaching remap.
 *
 * Automates hygiene only. Does not invent GBIF taxon IDs, native status,
 * climate fitness, or sustainability claims. Candidate Archive speciesKeys
 * are labelled candidate-not-specified — not construction issue.
 *
 *   node scripts/remap-messy-schedule.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'public/examples/before-after-conformance')
const generatedAt = '2026-08-13T00:00:00.000Z'

const SLOGAN_RE = /\b(native|local|resilient|sustainable|eco|climate.?positive)\b/i

/** @param {string} qty */
function parseQuantity(qty) {
  const text = String(qty || '').trim()
  if (/^\d+$/.test(text)) {
    return { quantity: Number(text), quantityState: 'exact', quantityAsWritten: text }
  }
  return { quantity: null, quantityState: 'unparsed', quantityAsWritten: text }
}

/**
 * Fail-closed botanical resolve. Only a named genus+species candidate is allowed,
 * and even then it is not specified for construction issue.
 * @param {string} plant
 */
function resolvePlant(plant) {
  const text = String(plant || '').trim()
  const lower = text.toLowerCase()

  if (lower.includes('lomandra') || lower.includes('mat rush')) {
    return {
      specificationState: 'candidate-not-specified',
      speciesKey: 'lomandra-longifolia',
      scientificName: 'Lomandra longifolia',
      preferredCommonName: 'Spiny-headed mat-rush',
      taxonID: null,
      growthForm: 'graminoid',
      resolveNote:
        'Schedule said “mat rush / lomandra”. Mapped to Archive speciesKey lomandra-longifolia as a candidate only. Confirm nursery list before CD. taxonID (185-002) left empty — do not invent a GBIF id.'
    }
  }

  if (lower.includes('banksia')) {
    return {
      specificationState: 'genus-only',
      speciesKey: null,
      scientificName: null,
      preferredCommonName: null,
      taxonID: null,
      growthForm: 'unknown',
      resolveNote:
        '“Banksia spp.” is a genus, not a taxon. Left 185-001 / 185-002 empty. Do not promote a slogan (“resilient / coastal”) into native or climate fields.'
    }
  }

  if (lower.includes('wattle') || lower.includes('acacia')) {
    return {
      specificationState: 'common-name-only',
      speciesKey: null,
      scientificName: null,
      preferredCommonName: null,
      taxonID: null,
      growthForm: 'unknown',
      resolveNote:
        '“Wattle — yellow” is a common-name fragment. No binomial, no speciesKey, no taxonID. “local?” is not nativeStatus.'
    }
  }

  return {
    specificationState: 'unresolved',
    speciesKey: null,
    scientificName: null,
    preferredCommonName: null,
    taxonID: null,
    growthForm: 'unknown',
    resolveNote: `No stable taxon in “${text}”. Mixes, hedges, and TBC rows stay empty rather than filled.`
  }
}

function parseCsv(source) {
  const lines = source.trim().split(/\r?\n/)
  const header = lines[0].split(',').map((cell) => cell.replace(/^"|"$/g, ''))
  return lines.slice(1).map((line) => {
    const cells = []
    let current = ''
    let inQuotes = false
    for (const char of line) {
      if (char === '"') {
        inQuotes = !inQuotes
        continue
      }
      if (char === ',' && !inQuotes) {
        cells.push(current)
        current = ''
        continue
      }
      current += char
    }
    cells.push(current)
    const row = {}
    header.forEach((key, index) => {
      row[key] = cells[index] || ''
    })
    return row
  })
}

function remapRow(raw, index) {
  const plant = raw.plant_as_written
  const qty = parseQuantity(raw.qty_as_written)
  const resolved = resolvePlant(plant)
  const slogans = String(raw.notes_in_cell || '').match(SLOGAN_RE)
    ? [String(raw.notes_in_cell)]
    : []
  if (SLOGAN_RE.test(plant)) slogans.push(plant)

  return {
    rowId: raw.row_id || `r${index + 1}`,
    source: {
      plantAsWritten: plant,
      qtyAsWritten: raw.qty_as_written,
      notesInCell: raw.notes_in_cell
    },
    fields: {
      '185-110': { key: 'assetId', value: `ex:asset:${raw.row_id || index + 1}` },
      '185-001': { key: 'speciesKey', value: resolved.speciesKey },
      '185-002': { key: 'taxonID', value: resolved.taxonID },
      '185-111': { key: 'quantity', value: qty.quantity },
      '185-016': { key: 'growthForms', value: resolved.growthForm === 'unknown' ? [] : [resolved.growthForm] }
    },
    specificationState: resolved.specificationState,
    quantityState: qty.quantityState,
    scientificName: resolved.scientificName,
    preferredCommonName: resolved.preferredCommonName,
    resolveNote: resolved.resolveNote,
    refusedClaims: slogans.length
      ? slogans.map((text) => ({
          asWritten: text,
          reason: 'Slogan / unverified adjective — not copied into nativeStatus, climate, or sustainability fields.'
        }))
      : []
  }
}

function buildBundle(rows) {
  return {
    standardId: 'TLA-185',
    federationSchemaVersion: '1.0.0',
    generatedAt,
    disclaimer:
      'Teaching remap only. Fictional schedule. Not a real client record, not Foundation Approved, not Archive Seal, not a statutory certificate.',
    honesty: {
      rule: 'automate-hygiene-never-outsource-truth',
      emptyFieldsAreHonest: true,
      inventedTaxonIds: false,
      sloganWordsCopiedIntoClaims: false
    },
    project: {
      title: 'Coastal precinct pocket park — illustrative handover bundle',
      projectCode: 'EX-DEMO-2026-01',
      phase: 'concept',
      updatedAt: generatedAt,
      jurisdictionNote: 'Fictional coastal AU site context for teaching interchange shape only.'
    },
    culturalContext: {
      sensitivityClass: 'open',
      culturalEngagementLevel: 'none',
      note: 'Teaching default (185-104 open). Not a cultural assessment.'
    },
    sustainability: {
      climatePositiveClaim: null,
      note: '185-095 left null. “sustainable” in the source schedule is not a claim.'
    },
    botanicalAssets: rows.map((row) => ({
      assetId: row.fields['185-110'].value,
      speciesKey: row.fields['185-001'].value,
      taxonID: row.fields['185-002'].value,
      scientificName: row.scientificName,
      preferredCommonName: row.preferredCommonName,
      growthForms: row.fields['185-016'].value,
      quantity: row.fields['185-111'].value,
      quantityAsWritten: row.source.qtyAsWritten,
      quantityState: row.quantityState,
      specificationState: row.specificationState,
      sourceCell: row.source.plantAsWritten,
      evidenceNote: row.resolveNote
    }))
  }
}

const csv = readFileSync(join(dir, 'messy-schedule.csv'), 'utf8')
const mapped = parseCsv(csv).map(remapRow)
const fieldMap = {
  generatedAt,
  source: 'messy-schedule.csv',
  rule: 'Fail-closed remap. Empty is honest. Do not invent 185-002 taxon IDs.',
  fieldIds: {
    '185-001': 'speciesKey',
    '185-002': 'taxonID',
    '185-016': 'growthForms',
    '185-110': 'assetId',
    '185-111': 'quantity',
    '185-095': 'climatePositiveClaim — refused',
    '185-104': 'sensitivityClass — teaching default only'
  },
  rows: mapped
}
const bundle = buildBundle(mapped)

writeFileSync(join(dir, 'field-map.json'), `${JSON.stringify(fieldMap, null, 2)}\n`)
writeFileSync(join(dir, 'sample-open-bundle.json'), `${JSON.stringify(bundle, null, 2)}\n`)
writeFileSync(join(dir, 'tla185-open-bundle.json'), `${JSON.stringify(bundle, null, 2)}\n`)

console.log(`[remap-messy-schedule] ${mapped.length} rows → field-map.json + tla185-open-bundle.json`)
for (const row of mapped) {
  console.log(
    `  ${row.rowId}  ${row.specificationState.padEnd(24)}  qty=${row.fields['185-111'].value ?? '∅'}  key=${row.fields['185-001'].value ?? '∅'}`
  )
}
