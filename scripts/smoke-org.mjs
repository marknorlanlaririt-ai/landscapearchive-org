#!/usr/bin/env node
/**
 * Read-only Foundation org soft-launch smoke (landscapearchive.org).
 *
 *   npm run smoke:org
 *   node scripts/smoke-org.mjs --base https://landscapearchive.org
 *
 * Covers FOUR_DEPLOYMENTS_SMOKE.md agent-doable HTTP checks. No secrets.
 * Run before `npm run deploy` (documented; deploy is not gated so emergencies stay simple).
 */

const DEFAULT_BASE = 'https://landscapearchive.org'
const FETCH_TIMEOUT_MS = 15000
const SMOKE_UA = 'LandscapeArchive-OrgSmoke/1.0 (+https://landscapearchive.org)'

/** Ops / commercial leaks that must not appear on soft-launch Foundation marketing pages. */
const FORBIDDEN_OPS_PATTERNS = [
  /DocuSign/i,
  /Partner Center/i,
  /Vault DAM/i,
  /Control room/i,
  /Authenticode/i,
  /Needs attention/i,
  /publish:edge/i,
  /OPERATOR_STATUS/i,
  /SSL\.com/i,
  /Workers AI/i,
  /\bFlux\b/,
  /admin\.landscapearchive\.com\.au/i,
  /Hub Triage/i,
  /BIM Desk/i
]

const WITHDRAWN_ARTICLE_PATHS = [
  '/articles/save-me-save-yourself-and-your-institution',
  '/articles/before-after-conformance-case-study',
  '/articles/messy-metadata-sustainability-appendix-risk',
  '/articles/ai-data-infrastructure-and-landscape-architecture',
  '/articles/from-a-room-to-a-person-founders-parentification-end-game'
]

/** Draft orbit slugs — full page + golden JSON + schema smoke. */
const ORBIT_SLUGS = [
  'tla-syn',
  'tla-evid',
  'tla-ml',
  'tla-sub',
  'tla-life',
  'tla-care',
  'tla-soil',
  'tla-hydro',
  'tla-perf',
  'tla-lod',
  'tla-truth'
]

function parseArgs(argv) {
  const baseIndex = argv.indexOf('--base')
  const base = baseIndex >= 0
    ? String(argv[baseIndex + 1] || '').replace(/\/$/, '')
    : DEFAULT_BASE
  return { base }
}

function withTimeout(ms) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  return { signal: controller.signal, clear: () => clearTimeout(timer) }
}

/**
 * @param {string} url
 * @param {{ redirect?: RequestRedirect, accept?: string }} [opts]
 */
async function probe(url, { redirect = 'follow', accept = 'text/html,application/json;q=0.9,*/*;q=0.8' } = {}) {
  const { signal, clear } = withTimeout(FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { accept, 'user-agent': SMOKE_UA },
      redirect,
      signal
    })
    const contentType = response.headers.get('content-type') || ''
    const bodyText = await response.text()
    let json = null
    if (contentType.includes('application/json') || bodyText.trim().startsWith('{')) {
      try {
        json = JSON.parse(bodyText)
      } catch {
        // ignore
      }
    }
    return {
      url,
      status: response.status,
      finalUrl: response.url,
      location: response.headers.get('location') || '',
      bodyText,
      json,
      error: null
    }
  } catch (error) {
    return {
      url,
      status: 0,
      finalUrl: '',
      location: '',
      bodyText: '',
      json: null,
      error: error?.name === 'AbortError' ? 'timeout' : (error?.message || 'fetch_failed')
    }
  } finally {
    clear()
  }
}

function findForbidden(text) {
  return FORBIDDEN_OPS_PATTERNS.filter((re) => re.test(text)).map((re) => String(re))
}

/**
 * @param {{ id: string, label: string, pass: boolean, detail: string }} check
 */
function printCheck(check) {
  const mark = check.pass ? 'ok' : 'FAIL'
  console.log(`[${mark}] ${check.label} — ${check.detail}`)
}

async function main() {
  const { base } = parseArgs(process.argv.slice(2))
  /** @type {{ id: string, label: string, pass: boolean, detail: string }[]} */
  const checks = []

  // 1. Home
  {
    const home = await probe(`${base}/`)
    const pass = !home.error && home.status === 200 && /Landscape Archive|Foundation/i.test(home.bodyText)
    checks.push({
      id: 'home',
      label: 'GET /',
      pass,
      detail: home.error
        ? home.error
        : pass
          ? `HTTP ${home.status}`
          : `Expected 200 Foundation home, got HTTP ${home.status || 0}`
    })
    if (pass) {
      const hits = findForbidden(home.bodyText)
      checks.push({
        id: 'home-ops-leak',
        label: 'Home soft-launch honesty (no Hub ops leaks)',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }
  }

  // 2. Adopt + Studio Pilot Kit + outreach pack anchors
  {
    const adopt = await probe(`${base}/adopt`)
    const hasAnchor =
      /id=["']studio-pilot["']|#studio-pilot|Studio Pilot Kit/i.test(adopt.bodyText)
    const hasOutreach =
      /id=["']studio-pilot-outreach["']|Studio Pilot outreach pack/i.test(adopt.bodyText)
    const pass = !adopt.error && adopt.status === 200 && hasAnchor
    checks.push({
      id: 'adopt-studio-pilot',
      label: 'GET /adopt#studio-pilot',
      pass,
      detail: adopt.error
        ? adopt.error
        : pass
          ? 'HTTP 200 · Studio Pilot Kit present'
          : `Expected Studio Pilot Kit on /adopt, got HTTP ${adopt.status || 0}`
    })
    checks.push({
      id: 'adopt-studio-pilot-outreach',
      label: 'GET /adopt#studio-pilot-outreach',
      pass: !adopt.error && adopt.status === 200 && hasOutreach,
      detail: adopt.error
        ? adopt.error
        : hasOutreach
          ? 'HTTP 200 · outreach pack present'
          : `Expected Studio Pilot outreach pack on /adopt, got HTTP ${adopt.status || 0}`
    })
    if (adopt.status === 200 && !adopt.error) {
      const hits = findForbidden(adopt.bodyText)
      checks.push({
        id: 'adopt-ops-leak',
        label: 'Adopt soft-launch honesty (no Hub ops leaks)',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }
  }

  // 3. Withdrawn Field Notes → 301 /articles
  for (const path of WITHDRAWN_ARTICLE_PATHS) {
    const result = await probe(`${base}${path}`, { redirect: 'manual' })
    const loc = String(result.location || '')
    const pass =
      !result.error
      && result.status === 301
      && (/\/articles\/?$/i.test(loc) || loc.endsWith('/articles'))
    checks.push({
      id: `withdrawn-${path.split('/').pop()}`,
      label: `Withdrawn ${path} → 301 /articles`,
      pass,
      detail: result.error
        ? result.error
        : pass
          ? `HTTP 301 → ${loc}`
          : `Expected 301 → /articles, got HTTP ${result.status || 0} Location=${loc || '(none)'}`
    })
  }

  // 3b. Field Notes — the essay is on the page, with no read gate
  {
    const sample = await probe(`${base}/articles/four-things-land-art-technology-data`, {
      redirect: 'manual'
    })
    const loc = String(sample.location || '')
    const body = sample.bodyText || ''
    const hasTitle = /Four things/i.test(body)
    const hasEssay = /None of the four is enough alone/i.test(body)
      || /We keep returning to four words/i.test(body)
    const readGate = /Sign in to read/i.test(body)
    const redirectedAway = /app\.landscapearchive\.com\.au\/field-notes/i.test(loc)
    const pass =
      !sample.error
      && sample.status === 200
      && hasTitle
      && hasEssay
      && !readGate
      && !redirectedAway
    checks.push({
      id: 'field-notes-public-essay',
      label: 'GET /articles/:slug shows the essay without a sign-in gate',
      pass,
      detail: sample.error
        ? sample.error
        : pass
          ? `HTTP 200 · title and essay present`
          : `Expected HTTP 200 with title and essay, got HTTP ${sample.status || 0} Location=${loc || '(none)'} title=${hasTitle} essay=${hasEssay} gate=${readGate}`
    })
  }

  {
    const note = await probe(
      `${base}/api/field-note?slug=four-things-land-art-technology-data`,
      { accept: 'application/json' }
    )
    const sections = note.json?.article?.sections
    const hasSections = Array.isArray(sections) && sections.length > 0
    const gated = note.status === 401 || note.json?.signInRequired === true
    const pass = !note.error && note.status === 200 && note.json?.ok === true && hasSections && !gated
    checks.push({
      id: 'field-note-api-public',
      label: 'GET /api/field-note returns the essay without a session',
      pass,
      detail: note.error
        ? note.error
        : pass
          ? `HTTP 200 · ${sections.length} sections`
          : `HTTP ${note.status || 0} · ok=${note.json?.ok} · sections=${hasSections} · gated=${gated}`
    })
  }

  {
    const feed = await probe(`${base}/field-notes.json`, { accept: 'application/json' })
    const count = Number(feed.json?.count ?? -1)
    const articles = Array.isArray(feed.json?.articles) ? feed.json.articles : null
    const leaksEssay = Boolean(
      articles?.some((article) => Array.isArray(article?.sections) && article.sections.some((section) =>
        (section?.paragraphs || []).length || (section?.bullets || []).length
      ))
    )
    const hasTitles = Boolean(articles?.length && articles.every((article) => article?.title))
    const withdrawn = Boolean(
      articles?.some((article) => article?.slug === 'oops-i-did-it-again' || article?.slug === 'father-and-son')
    )
    const unlistedSlugs = new Set([
      'the-12-days-of-christmas',
      'secrets-and-variables-part-two',
      'evermore',
      'fearless',
      'the-impossible-dream',
      'the-prayer',
      'secrets-and-variables'
    ])
    const hasUnlisted = Boolean(articles?.some((article) => unlistedSlugs.has(article?.slug)))
    const pass =
      !feed.error
      && feed.status === 200
      && count === 24
      && Array.isArray(articles)
      && articles.length === 24
      && hasTitles
      && !leaksEssay
      && !withdrawn
      && !hasUnlisted
    checks.push({
      id: 'field-notes-json-public',
      label: 'GET /field-notes.json lists titles without essay bodies',
      pass,
      detail: feed.error
        ? feed.error
        : pass
          ? `HTTP 200 · count ${count}`
          : `HTTP ${feed.status || 0} · count=${count} · articles=${articles ? articles.length : 'missing'} · titles=${hasTitles} · leak=${leaksEssay} · withdrawn=${withdrawn} · unlisted=${hasUnlisted}`
    })
  }

  // 3c. October address opens the original article. Part two is its own page.
  {
    const line = 'TOKEN_QX_0S=A12Q5WKHsfSmB8jnVCaR3LmsFJrcv9ap'
    const replica = await probe(`${base}/field-notes/secrets-and-variables/`, { redirect: 'manual' })
    const loc = String(replica.location || '')
    const sentToArticle = /\/articles\/secrets-and-variables\/?$/i.test(loc)
    const pass =
      !replica.error
      && (replica.status === 301 || replica.status === 302)
      && sentToArticle
    checks.push({
      id: 'secrets-field-notes-original',
      label: 'GET /field-notes/secrets-and-variables/ opens the October article',
      pass,
      detail: replica.error
        ? replica.error
        : pass
          ? `HTTP ${replica.status} · ${loc}`
          : `Expected redirect to the October article, got HTTP ${replica.status || 0} Location=${loc || '(none)'}`
    })
    const partTwo = await probe(`${base}/field-notes/secrets-and-variables-part-two/`, { redirect: 'manual' })
    const partBody = partTwo.bodyText || ''
    const partPass =
      !partTwo.error
      && partTwo.status === 200
      && !partTwo.location
      && /Secrets and variables, part two/.test(partBody)
      && /Part one/.test(partBody)
      && /This Field Note is Foundation commentary\. It is not legal commentary\./.test(partBody)
      && /Next Steps/.test(partBody)
      && !partBody.includes(line)
    checks.push({
      id: 'secrets-part-two',
      label: 'GET /field-notes/secrets-and-variables-part-two/ renders part two',
      pass: partPass,
      detail: partTwo.error
        ? partTwo.error
        : partPass
          ? 'HTTP 200 · part two, Part one link, Next Steps'
          : `Expected HTTP 200 part two, got HTTP ${partTwo.status || 0} Location=${partTwo.location || '(none)'}`
    })
    const original = await probe(`${base}/articles/secrets-and-variables`, { redirect: 'manual' })
    const originalBody = original.bodyText || ''
    const originalPass =
      !original.error
      && original.status === 200
      && originalBody.includes(line)
      && /Next Steps/.test(originalBody)
    checks.push({
      id: 'secrets-october-article',
      label: 'GET /articles/secrets-and-variables still serves the October note',
      pass: originalPass,
      detail: original.error
        ? original.error
        : originalPass
          ? `HTTP 200 · October body unchanged`
          : `Expected HTTP 200 with the October body, got HTTP ${original.status || 0}`
    })
  }

  // 4. recent-updates.json
  {
    const feed = await probe(`${base}/recent-updates.json`, {
      accept: 'application/json'
    })
    const updates = Array.isArray(feed.json?.updates) ? feed.json.updates : []
    const titles = updates.map((u) => String(u?.title || ''))
    const hasStudioPilot = titles.some((t) => /Studio Pilot Kit/i.test(t))
    const hasIndustryPractice = titles.some((t) => /Industry\s*&\s*practice/i.test(t))
    const hasWithdrawn =
      titles.some((t) => /messy.?metadata.?sustainability/i.test(t))
      || updates.some((u) =>
        /\/articles\/(save-me-save-yourself-and-your-institution|before-after-conformance-case-study|messy-metadata-sustainability-appendix-risk|ai-data-infrastructure-and-landscape-architecture|from-a-room-to-a-person-founders-parentification-end-game)/i.test(
          String(u?.href || '')
        )
      )
    const hasFieldNoteListing = updates.some((u) =>
      u?.kind === 'field-note' || /\/articles\/[a-z0-9-]+\/?$/i.test(String(u?.href || ''))
    )
    const pass =
      !feed.error
      && feed.status === 200
      && updates.length > 0
      && hasStudioPilot
      && hasIndustryPractice
      && !hasWithdrawn
      && hasFieldNoteListing
    checks.push({
      id: 'recent-updates-json',
      label: 'GET /recent-updates.json',
      pass,
      detail: feed.error
        ? feed.error
        : pass
          ? `HTTP 200 · ${updates.length} items · Studio Pilot + Industry & practice + iceberg Field Note present`
          : `HTTP ${feed.status || 0} · studioPilot=${hasStudioPilot} · industryPractice=${hasIndustryPractice} · withdrawnLeak=${hasWithdrawn} · fieldNoteListing=${hasFieldNoteListing} · count=${updates.length}`
    })
  }

  // 4b. TLA-185 registry integrity (dictionary fingerprints — not Archive Seal)
  {
    const page = await probe(`${base}/registry-integrity`)
    const looksLikeIntegrity =
      /dictionary integrity|contentSha256|SHA-256|not Archive Seal/i.test(page.bodyText)
    const pass = !page.error && page.status === 200 && looksLikeIntegrity
    checks.push({
      id: 'registry-integrity-page',
      label: 'GET /registry-integrity',
      pass,
      detail: page.error
        ? page.error
        : pass
          ? `HTTP ${page.status}`
          : `Expected registry integrity page, got HTTP ${page.status || 0}`
    })

    const manifest = await probe(`${base}/foundation-wing/tla185-fields.integrity.json`, {
      accept: 'application/json'
    })
    const snapshots = Array.isArray(manifest.json?.snapshots) ? manifest.json.snapshots : []
    const preview = snapshots.find((row) => row?.id === 'tla185-fields-preview')
    const digestOk = typeof preview?.contentSha256 === 'string' && /^[0-9a-f]{64}$/i.test(preview.contentSha256)
    const kindOk = manifest.json?.kind === 'tla185-dictionary-integrity'
    const manifestPass = !manifest.error && manifest.status === 200 && kindOk && digestOk
    checks.push({
      id: 'registry-integrity-json',
      label: 'GET /foundation-wing/tla185-fields.integrity.json',
      pass: manifestPass,
      detail: manifest.error
        ? manifest.error
        : manifestPass
          ? `HTTP 200 · kind ok · preview digest ${String(preview.contentSha256).slice(0, 12)}…`
          : `HTTP ${manifest.status || 0} · kind=${manifest.json?.kind || '(none)'} · digestOk=${digestOk}`
    })
  }

  // 5. Evidence Checker
  {
    const page = await probe(`${base}/evidence-checker`)
    const looksLikeChecker =
      /Evidence Checker|TLA-185|\.tlaa/i.test(page.bodyText)
    const pass = !page.error && page.status === 200 && looksLikeChecker
    checks.push({
      id: 'evidence-checker',
      label: 'GET /evidence-checker',
      pass,
      detail: page.error
        ? page.error
        : pass
          ? `HTTP ${page.status}`
          : `Expected Evidence Checker page, got HTTP ${page.status || 0}`
    })
    if (page.status === 200 && !page.error) {
      const hits = findForbidden(page.bodyText)
      checks.push({
        id: 'evidence-checker-ops-leak',
        label: 'Evidence Checker soft-launch honesty',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }
  }

  // 6. Industry & practice (education-adjacent)
  {
    const page = await probe(`${base}/industry-practice`)
    const looksLikeBrief =
      /Industry\s*&\s*practice|In plain language|open field dictionary|Studio Pilot Kit|Evidence Checker|free grammar|RFQ checklist|Procurement \/ RFQ checklist/i.test(
        page.bodyText
      )
    const pass = !page.error && page.status === 200 && looksLikeBrief
    checks.push({
      id: 'industry-practice',
      label: 'GET /industry-practice',
      pass,
      detail: page.error
        ? page.error
        : pass
          ? `HTTP ${page.status}`
          : `Expected Industry & practice brief, got HTTP ${page.status || 0}`
    })
    if (page.status === 200 && !page.error) {
      const hits = findForbidden(page.bodyText)
      checks.push({
        id: 'industry-practice-ops-leak',
        label: 'Industry & practice soft-launch honesty',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }
  }

  // 7. Draft standards orbits (Phase-1 HTML — consultation shapes)
  {
    const index = await probe(`${base}/standards`)
    const hasDraft =
      /Draft consultation shape|Draft ask|TLA-SYN|TLA-EVID|TLA-ML|TLA-Sub|TLA-Life|TLA-Care|TLA-Soil|TLA-Hydro|TLA-Perf|TLA-LOD|TLA-Truth/i.test(index.bodyText)
    const pass = !index.error && index.status === 200 && hasDraft
    checks.push({
      id: 'standards-index',
      label: 'GET /standards',
      pass,
      detail: index.error
        ? index.error
        : pass
          ? 'HTTP 200 · draft orbit index'
          : `Expected draft orbits index, got HTTP ${index.status || 0}`
    })
  }
  for (const slug of ORBIT_SLUGS) {
    const page = await probe(`${base}/standards/${slug}`)
    const hasBanner = /Draft consultation shape|Draft ask/i.test(page.bodyText)
    const hasSchema = /la\.archive\./i.test(page.bodyText)
    const pass = !page.error && page.status === 200 && hasBanner && hasSchema
    checks.push({
      id: `standards-${slug}`,
      label: `GET /standards/${slug}`,
      pass,
      detail: page.error
        ? page.error
        : pass
          ? 'HTTP 200 · Draft banner + schema id'
          : `HTTP ${page.status || 0} · banner=${hasBanner} · schema=${hasSchema}`
    })
    const example = await probe(`${base}/examples/orbits/${slug}-example.json`, {
      accept: 'application/json'
    })
    const examplePass =
      !example.error
      && example.status === 200
      && /"schema_id"\s*:/.test(example.bodyText)
    checks.push({
      id: `orbit-example-${slug}`,
      label: `GET /examples/orbits/${slug}-example.json`,
      pass: examplePass,
      detail: example.error
        ? example.error
        : examplePass
          ? 'HTTP 200 · golden JSON'
          : `Expected golden JSON, got HTTP ${example.status || 0}`
    })
    const schema = await probe(`${base}/schemas/orbits/${slug}.required.schema.json`, {
      accept: 'application/json'
    })
    const schemaPass =
      !schema.error
      && schema.status === 200
      && /"required"\s*:/.test(schema.bodyText)
      && /Draft/i.test(schema.bodyText)
    checks.push({
      id: `orbit-schema-${slug}`,
      label: `GET /schemas/orbits/${slug}.required.schema.json`,
      pass: schemaPass,
      detail: schema.error
        ? schema.error
        : schemaPass
          ? 'HTTP 200 · required-keys schema'
          : `Expected required-keys schema, got HTTP ${schema.status || 0}`
    })
  }

  // 8. Jurisdiction pack HTML catalogue (JSON remains at /jurisdiction-packs/{id}.json)
  {
    const index = await probe(`${base}/jurisdiction-packs`)
    const looksLikeCatalogue =
      /Jurisdiction packs/i.test(index.bodyText)
      && /United Kingdom|Australia/i.test(index.bodyText)
      && /one (international )?dictionary|not a second grammar/i.test(index.bodyText)
    const pass = !index.error && index.status === 200 && looksLikeCatalogue
    checks.push({
      id: 'jurisdiction-packs-index',
      label: 'GET /jurisdiction-packs',
      pass,
      detail: index.error
        ? index.error
        : pass
          ? 'HTTP 200 · HTML catalogue'
          : `Expected jurisdiction pack catalogue, got HTTP ${index.status || 0}`
    })
    const uk = await probe(`${base}/jurisdiction-packs/uk`)
    const ukPass =
      !uk.error && uk.status === 200 && /United Kingdom/i.test(uk.bodyText) && /starter/i.test(uk.bodyText)
    checks.push({
      id: 'jurisdiction-pack-uk',
      label: 'GET /jurisdiction-packs/uk',
      pass: ukPass,
      detail: uk.error
        ? uk.error
        : ukPass
          ? 'HTTP 200 · UK pack HTML'
          : `Expected UK jurisdiction pack page, got HTTP ${uk.status || 0}`
    })
    const json = await probe(`${base}/jurisdiction-packs/uk.json`)
    const jsonPass = !json.error && json.status === 200 && /"packId"\s*:\s*"uk"/.test(json.bodyText)
    checks.push({
      id: 'jurisdiction-pack-uk-json',
      label: 'GET /jurisdiction-packs/uk.json',
      pass: jsonPass,
      detail: json.error
        ? json.error
        : jsonPass
          ? 'HTTP 200 · UK pack JSON'
          : `Expected UK pack JSON, got HTTP ${json.status || 0}`
    })
  }

  // 8b. Teaching 50% loops (schedule remap + LOD 100 synthetic provenance)
  {
    const remap = await probe(`${base}/examples/before-after-conformance/`)
    const remapLooks =
      /TLA-185|empty|candidate-not-specified|Evidence Checker/i.test(remap.bodyText)
    const remapPass = !remap.error && remap.status === 200 && remapLooks
    checks.push({
      id: 'teaching-schedule-remap',
      label: 'GET /examples/before-after-conformance/',
      pass: remapPass,
      detail: remap.error
        ? remap.error
        : remapPass
          ? 'HTTP 200 · schedule remap teaching pack'
          : `Expected schedule remap pack, got HTTP ${remap.status || 0}`
    })
    if (remap.status === 200 && !remap.error) {
      const hits = findForbidden(remap.bodyText)
      checks.push({
        id: 'teaching-schedule-remap-ops-leak',
        label: 'Schedule remap soft-launch honesty',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }

    const evid = await probe(`${base}/examples/before-after-conformance/tla-evid-schedule-qa.json`, {
      accept: 'application/json'
    })
    const evidPass =
      !evid.error
      && evid.status === 200
      && /"schema_id"\s*:\s*"la\.archive\.audit-pack\.v1"/.test(evid.bodyText)
    checks.push({
      id: 'teaching-schedule-evid-json',
      label: 'GET /examples/before-after-conformance/tla-evid-schedule-qa.json',
      pass: evidPass,
      detail: evid.error
        ? evid.error
        : evidPass
          ? 'HTTP 200 · TLA-EVID teaching JSON'
          : `Expected TLA-EVID JSON, got HTTP ${evid.status || 0}`
    })

    const synPage = await probe(`${base}/examples/lod100-synthetic-provenance/`)
    const synLooks = /synthetic|LOD 100|TLA-SYN/i.test(synPage.bodyText)
    const synPass = !synPage.error && synPage.status === 200 && synLooks
    checks.push({
      id: 'teaching-lod100-syn',
      label: 'GET /examples/lod100-synthetic-provenance/',
      pass: synPass,
      detail: synPage.error
        ? synPage.error
        : synPass
          ? 'HTTP 200 · LOD 100 synthetic provenance pack'
          : `Expected LOD 100 teaching pack, got HTTP ${synPage.status || 0}`
    })
    if (synPage.status === 200 && !synPage.error) {
      const hits = findForbidden(synPage.bodyText)
      checks.push({
        id: 'teaching-lod100-syn-ops-leak',
        label: 'LOD 100 pack soft-launch honesty',
        pass: hits.length === 0,
        detail: hits.length ? `Forbidden: ${hits.join(', ')}` : 'no forbidden ops strings'
      })
    }

    const synJson = await probe(
      `${base}/examples/lod100-synthetic-provenance/tla-syn-workbench-lod100.json`,
      { accept: 'application/json' }
    )
    const synJsonPass =
      !synJson.error
      && synJson.status === 200
      && /"schema_id"\s*:\s*"la\.archive\.synthetic-nature\.v1"/.test(synJson.bodyText)
      && /"nature_class"\s*:\s*"synthetic"/.test(synJson.bodyText)
    checks.push({
      id: 'teaching-lod100-syn-json',
      label: 'GET /examples/lod100-synthetic-provenance/tla-syn-workbench-lod100.json',
      pass: synJsonPass,
      detail: synJson.error
        ? synJson.error
        : synJsonPass
          ? 'HTTP 200 · TLA-SYN teaching JSON'
          : `Expected TLA-SYN JSON, got HTTP ${synJson.status || 0}`
    })
  }

  // 8c. One dictionary (international vs AU fill)
  {
    const page = await probe(`${base}/governance`)
    const hasSection =
      /id=["']one-dictionary["']/.test(page.bodyText)
      && /one international dictionary/i.test(page.bodyText)
      && /binding/i.test(page.bodyText)
    const pass = !page.error && page.status === 200 && hasSection
    checks.push({
      id: 'governance-one-dictionary',
      label: 'GET /governance#one-dictionary',
      pass,
      detail: page.error
        ? page.error
        : pass
          ? 'HTTP 200 · one-dictionary section'
          : `Expected one-dictionary section, got HTTP ${page.status || 0}`
    })
  }

  // 9. Foundation Approved vs Archive Seal honesty page
  {
    const page = await probe(`${base}/foundation-approved`)
    const looksHonest =
      /Foundation Approved/i.test(page.bodyText)
      && /Archive Seal/i.test(page.bodyText)
      && /Draft posture|not yet a public machine-checkable/i.test(page.bodyText)
    const pass = !page.error && page.status === 200 && looksHonest
    checks.push({
      id: 'foundation-approved',
      label: 'GET /foundation-approved',
      pass,
      detail: page.error
        ? page.error
        : pass
          ? 'HTTP 200 · Approved ≠ Seal honesty'
          : `Expected honesty page, got HTTP ${page.status || 0}`
    })
  }

  for (const check of checks) printCheck(check)

  const passed = checks.filter((c) => c.pass).length
  const failed = checks.length - passed
  const ok = failed === 0
  console.log(`\n${passed}/${checks.length} passed` + (ok ? '' : ` (${failed} failed)`))
  console.log(`Base: ${base}`)
  if (!ok) process.exitCode = 1
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
