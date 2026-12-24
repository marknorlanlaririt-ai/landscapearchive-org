/**
 * Layer-2 TLA-185 jurisdiction packs — HTML catalogue over the published JSON.
 * Machine-readable files remain at /jurisdiction-packs/{id}.json.
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const INDEX_URL = new URL('../../public/jurisdiction-packs/index.json', import.meta.url)

export const JURISDICTION_PACKS_INDEX_PATH = '/jurisdiction-packs'

/**
 * @returns {{ title: string, version: string, honesty: string, packs: Array<{ packId: string, country: string, label: string, status: string, href: string }> }}
 */
export function loadJurisdictionIndex() {
  return JSON.parse(readFileSync(fileURLToPath(INDEX_URL), 'utf8'))
}

/**
 * @param {string} packId
 * @returns {object}
 */
export function loadJurisdictionPack(packId) {
  const id = String(packId || '').trim().toLowerCase()
  const url = new URL(`../../public/jurisdiction-packs/${id}.json`, import.meta.url)
  return JSON.parse(readFileSync(fileURLToPath(url), 'utf8'))
}

/**
 * @param {string} packId
 */
export function jurisdictionPackPagePath(packId) {
  return `${JURISDICTION_PACKS_INDEX_PATH}/${String(packId || '').trim().toLowerCase()}`
}

/**
 * @param {string} packId
 */
export function jurisdictionPackJsonPath(packId) {
  return `${JURISDICTION_PACKS_INDEX_PATH}/${String(packId || '').trim().toLowerCase()}.json`
}
