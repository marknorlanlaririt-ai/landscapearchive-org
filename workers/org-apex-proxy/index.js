/**
 * Emergency edge proxy: landscapearchive.org → landscapearchive-org Pages.
 * Used while Pages custom-domain verification is pending / DNS is mis-pointed.
 *
 * Temporary public hold: apex + www show the shared opening door (grammar links,
 * Registered Companies at 0, register-your-company) — except allowlisted paths
 * which still proxy through. Staging (staging.landscapearchive.org) is not on
 * these Worker routes; it hits Pages directly and stays full.
 *
 * Restore the full site: set PUBLIC_BLANK_HOLD_ENABLED = false and redeploy.
 */

const PUBLIC_BLANK_HOLD_ENABLED = false

const UPSTREAM_ORIGIN = 'https://landscapearchive-org.pages.dev'
const LICENSING_EMAIL = 'admin@landscapearchive.com.au'
const REGISTER_HREF = 'https://landscapearchive.com.au/organisations/register'

/** Paths that remain fully accessible during the blank hold. */
const HOLD_ALLOW_PREFIXES = [
  '/licence',
  '/registry',
  '/downloads',
  '/foundation-wing/',
  '/_astro/',
  '/docs/',
  '/crosswalk/',
  '/examples/',
  '/scripts/',
  '/fonts/',
  '/brand/'
]

const HOLD_ALLOW_EXACT = new Set([
  '/licence',
  '/registry',
  '/downloads',
  '/tla-foundation-mark.svg',
  '/foundation-mark.svg',
  '/favicon.ico',
  '/robots.txt',
  '/sitemap-index.xml',
  '/sitemap-0.xml'
])

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function isHoldAllowlisted(pathname) {
  const path = normalizePath(pathname)
  if (HOLD_ALLOW_EXACT.has(path)) return true
  if (HOLD_ALLOW_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true
  if (/\.(?:css|js|mjs|map|svg|png|jpg|jpeg|webp|gif|ico|woff2?|ttf|otf|json|zip|md|txt|pdf|xml)$/i.test(pathname)) {
    return true
  }
  return false
}

function blankHoldHtml() {
  const year = new Date().getUTCFullYear()
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="description" content="Registered companies and open grammar contacts." />
  <title>\u00a0</title>
  <style>
    html, body { margin: 0; min-height: 100%; background: #ffffff; color: #1c1f22; }
    main {
      box-sizing: border-box;
      min-height: 100vh;
      max-width: 36rem;
      margin: 0 auto;
      padding: 18vh 1.5rem 4rem;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 1.05rem;
      line-height: 1.55;
    }
    p { margin: 0 0 1rem; }
    .meta {
      margin-top: 2.5rem;
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      font-size: 0.85rem;
      letter-spacing: 0.02em;
      color: #444;
    }
    a { color: #1c1f22; }
    .block { margin-top: 2.75rem; }
    .block h2 {
      margin: 0 0 0.75rem;
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #1c1f22;
    }
    .empty, .list {
      margin: 0;
      padding: 0;
      list-style: none;
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      font-size: 0.95rem;
      color: #333;
    }
    .cta {
      display: inline-block;
      margin-top: 0.35rem;
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      font-size: 0.95rem;
      font-weight: 560;
      text-decoration: underline;
      text-underline-offset: 0.18em;
    }
  </style>
</head>
<body>
  <main>
    <p class="meta">© ${year} The Landscape Archive</p>
    <p>
      TLA-185 / TLA-169 open grammar:
      <a href="/registry">field registry</a>
      ·
      <a href="/licence">licence &amp; scope</a>
      ·
      <a href="/downloads">downloads</a>
      (CC BY-NC-ND 4.0).
    </p>
    <p class="meta">
      Licensing enquiries:
      <a href="mailto:${LICENSING_EMAIL}">${LICENSING_EMAIL}</a>
    </p>
    <section class="block" aria-labelledby="registered-title">
      <h2 id="registered-title">Registered Companies</h2>
      <p class="empty">0 registered companies.</p>
    </section>
    <section class="block" aria-labelledby="register-title">
      <h2 id="register-title">Register your company</h2>
      <p>Apply to register your practice for organisation roles review.</p>
      <p><a class="cta" href="${REGISTER_HREF}">Register your company</a></p>
    </section>
  </main>
</body>
</html>`
}

async function proxyToPages(request, inbound) {
  const upstream = new URL(inbound.pathname + inbound.search, UPSTREAM_ORIGIN)

  const headers = new Headers(request.headers)
  headers.delete('host')
  headers.set('x-forwarded-host', inbound.host)
  headers.set('x-la-org-proxy', '1')

  const init = {
    method: request.method,
    headers,
    redirect: 'manual'
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body
  }

  const response = await fetch(upstream, init)
  const outHeaders = new Headers(response.headers)
  outHeaders.set('x-la-org-proxy', 'pages')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: outHeaders
  })
}

export default {
  async fetch(request) {
    const inbound = new URL(request.url)

    if (
      PUBLIC_BLANK_HOLD_ENABLED
      && (request.method === 'GET' || request.method === 'HEAD')
      && !isHoldAllowlisted(inbound.pathname)
    ) {
      return new Response(request.method === 'HEAD' ? null : blankHoldHtml(), {
        status: 200,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-la-org-proxy': 'blank-hold',
          'x-robots-tag': 'noindex, nofollow',
          'content-security-policy': "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; form-action 'self'",
          'x-content-type-options': 'nosniff',
          'x-frame-options': 'DENY',
          'referrer-policy': 'strict-origin-when-cross-origin',
          'cross-origin-opener-policy': 'same-origin',
          'strict-transport-security': 'max-age=31536000; includeSubDomains; preload'
        }
      })
    }

    return proxyToPages(request, inbound)
  }
}
