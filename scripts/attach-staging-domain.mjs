#!/usr/bin/env node
/**
 * Attach staging.landscapearchive.org to landscapearchive-org Pages
 * and ensure a proxied CNAME in the landscapearchive.org zone.
 *
 *   node scripts/attach-staging-domain.mjs
 */

import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'

const ACCOUNT_ID = '1abc6a37d5ea871fbb8e422d4bd79869'
const PROJECT = 'landscapearchive-org'
const HOST = 'staging.landscapearchive.org'
const ZONE_NAME = 'landscapearchive.org'
const TARGET = 'landscapearchive-org.pages.dev'

function resolveToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN
  const candidates = [
    path.join(homedir(), '.wrangler', 'config', 'default.toml'),
    path.join(process.env.APPDATA || '', 'xdg.config', '.wrangler', 'config', 'default.toml')
  ]
  for (const configPath of candidates) {
    try {
      const raw = readFileSync(configPath, 'utf8')
      const match = raw.match(/oauth_token\s*=\s*"([^"]+)"/)
      if (match) return match[1]
    } catch {
      /* continue */
    }
  }
  throw new Error('No CLOUDFLARE_API_TOKEN and no wrangler oauth_token found')
}

async function cf(method, uri, body) {
  const headers = {
    Authorization: `Bearer ${resolveToken()}`,
    'Content-Type': 'application/json'
  }
  const res = await fetch(uri, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  })
  const payload = await res.json().catch(() => ({}))
  if (!res.ok || payload.success === false) {
    const detail = payload.errors?.map((e) => e.message).join('; ') || res.statusText
    throw new Error(`${method} ${uri} → ${detail}`)
  }
  return payload
}

async function main() {
  const domainsUri = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/pages/projects/${PROJECT}/domains`
  const listed = await cf('GET', domainsUri)
  const existing = (listed.result || []).map((row) => row.name)
  console.log(`Pages domains on ${PROJECT}:`, existing.join(', ') || '(none)')

  if (!existing.includes(HOST)) {
    const created = await cf('POST', domainsUri, { name: HOST })
    console.log(`ADD Pages domain ${HOST} [${created.result?.status || 'unknown'}]`)
  } else {
    console.log(`OK Pages domain ${HOST}`)
  }

  const zones = await cf(
    'GET',
    `https://api.cloudflare.com/client/v4/zones?name=${encodeURIComponent(ZONE_NAME)}`
  )
  const zoneId = zones.result?.[0]?.id
  if (!zoneId) throw new Error(`Zone not found: ${ZONE_NAME}`)

  const dnsList = await cf(
    'GET',
    `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records?name=${encodeURIComponent(HOST)}`
  )
  const record = (dnsList.result || [])[0]
  if (!record) {
    const created = await cf('POST', `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`, {
      type: 'CNAME',
      name: HOST,
      content: TARGET,
      proxied: true,
      ttl: 1
    })
    console.log(`ADD DNS CNAME ${HOST} → ${TARGET} [${created.result?.id}]`)
  } else if (record.type === 'CNAME' && record.content === TARGET && record.proxied) {
    console.log(`OK DNS ${HOST} → ${TARGET} (proxied)`)
  } else {
    const updated = await cf(
      'PUT',
      `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records/${record.id}`,
      {
        type: 'CNAME',
        name: HOST,
        content: TARGET,
        proxied: true,
        ttl: 1
      }
    )
    console.log(`UPD DNS ${HOST} → ${TARGET} [${updated.result?.id}]`)
  }

  console.log(`\nStaging URL: https://${HOST}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
