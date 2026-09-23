#!/usr/bin/env node
/**
 * Build public TLA-185 integrity manifest for landscapearchive-org.
 * Prefer `la-frontend` `npm run build:tla185-registry` (syncs sibling).
 * This script is a standalone fallback when only the org repo is present.
 */

import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const previewPath = resolve(root, 'public/foundation-wing/tla185-fields-preview.json')
const outPath = resolve(root, 'public/foundation-wing/tla185-fields.integrity.json')

if (!existsSync(previewPath)) {
  console.error(`[build-tla185-integrity] missing ${previewPath}`)
  process.exit(1)
}

const bytes = readFileSync(previewPath)
const contentSha256 = createHash('sha256').update(bytes).digest('hex')
let parsed = {}
try {
  parsed = JSON.parse(bytes.toString('utf8'))
} catch {
  parsed = {}
}

const manifest = {
  ok: true,
  kind: 'tla185-dictionary-integrity',
  standardId: 'TLA-185',
  standardNumericId: '185',
  version: parsed.version || '1.0.0',
  algorithm: 'SHA-256',
  encoding: 'lowercase-hex digest of exact published file bytes (UTF-8)',
  licence: 'CC-BY-NC-ND-4.0',
  steward: 'The Landscape Archive Foundation',
  honesty:
    'Dictionary integrity snapshot for the open TLA-185 field registry. '
    + 'Not Archive Seal, not Foundation Approved, not a commercial pack attestation. '
    + 'Licence: CC BY-NC-ND 4.0.',
  generatedAt: new Date().toISOString(),
  snapshots: [
    {
      id: 'tla185-fields-preview',
      path: '/foundation-wing/tla185-fields-preview.json',
      public: true,
      byteLength: bytes.byteLength,
      contentSha256,
      fieldCount: typeof parsed.fieldCount === 'number' ? parsed.fieldCount : undefined,
      standardId: parsed.standardId ? String(parsed.standardId) : undefined,
      preview: true,
      registryGeneratedAt: typeof parsed.generatedAt === 'string' ? parsed.generatedAt : undefined
    }
  ],
  verify: {
    publicMethod: 'sha256-file-bytes',
    steps: [
      'Download /foundation-wing/tla185-fields-preview.json',
      'Compute SHA-256 over the exact file bytes',
      'Compare lowercase hex to contentSha256',
      'Optional: GET https://landscapearchive.com.au/api/foundation/tla185-registry-integrity?snapshot=tla185-fields-preview&sha256=<hex>'
    ]
  },
  hmac: {
    status: 'optional-server-attestation',
    algorithm: 'HMAC-SHA256',
    keyId: 'tla185-registry-v1',
    messageFormat: 'snapshotId|contentSha256',
    registryBindingFormat: 'tla185-registry-v1\\n + sorted snapshotId|contentSha256 lines',
    minSecretLength: 32,
    note:
      'When TLA185_REGISTRY_HMAC_SECRET (≥32 chars) is configured on Archive Pages, the live API may '
      + 'attach hmacSha256 + registryHmacSha256. The secret is never published. Public clients verify with SHA-256.'
  },
  notThis: {
    archiveSeal: 'Commercial pack attestation — see /seal-verifier',
    foundationApproved: 'Separate programme — not claimed here',
    dnsOrStandardsBodyRegistration:
      'In-product cryptographic integrity registry, not ISO / IETF / DNS registration.'
  },
  urls: {
    foundationPage: 'https://landscapearchive.org/registry-integrity',
    foundationManifest: 'https://landscapearchive.org/foundation-wing/tla185-fields.integrity.json',
    archiveApi: 'https://landscapearchive.com.au/api/foundation/tla185-registry-integrity',
    fieldRegistry: 'https://landscapearchive.org/registry',
    archiveFullRegistryNote:
      'Full 185-field snapshot digests are published via landscapearchive.com.au/api/foundation/tla185-registry-integrity.'
  }
}

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
process.stdout.write(`[build-tla185-integrity] wrote ${outPath}\n`)
process.stdout.write(`[build-tla185-integrity] preview sha256=${contentSha256}\n`)
