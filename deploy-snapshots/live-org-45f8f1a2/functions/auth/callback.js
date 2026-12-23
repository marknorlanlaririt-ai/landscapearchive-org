/**
 * Exchange a one-time Archive ticket for a host-only Foundation session cookie.
 * The signing secret stays on landscapearchive.com.au.
 */

const ARCHIVE_EXCHANGE = 'https://landscapearchive.com.au/api/auth/handoff/exchange'
const COOKIE = 'la_foundation_session'
const ORG_HOSTS = new Set(['landscapearchive.org', 'www.landscapearchive.org'])

function publicOrigin(request) {
  try {
    const urlHost = new URL(request.url).hostname.toLowerCase()
    if (ORG_HOSTS.has(urlHost)) return `https://${urlHost}`
  } catch {
    // Fall through to the forwarded host.
  }
  const forwarded = String(request.headers.get('x-forwarded-host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')
  const host = ORG_HOSTS.has(forwarded) ? forwarded : 'landscapearchive.org'
  return `https://${host}`
}

function allowedReturn(raw, origin) {
  try {
    const url = new URL(String(raw || ''), `${origin}/`)
    if (url.protocol !== 'https:') return `${origin}/`
    const host = url.hostname.toLowerCase()
    if (!ORG_HOSTS.has(host)) return `${origin}/`
    return url.toString()
  } catch {
    return `${origin}/`
  }
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function handoffResponse({ refresh, heading, detail, actionHref, actionLabel, secondaryHref, secondaryLabel, setCookie }) {
  const action = `<a class="continue" href="${escapeHtml(actionHref)}">${escapeHtml(actionLabel)}</a>`
  const secondary = secondaryHref ? `<a class="quiet" href="${escapeHtml(secondaryHref)}">${escapeHtml(secondaryLabel)}</a>` : ''
  const html = `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
${refresh ? `<meta http-equiv="refresh" content="0;url=${escapeHtml(refresh)}">` : ''}
<title>${escapeHtml(heading)}</title>
<link rel="stylesheet" href="/fonts/poppins.css">
<style>
  html,body{margin:0;background:#131313;color:#f2f2f0;font:400 16px/1.45 Poppins,sans-serif}
  main{min-height:100vh;display:grid;place-items:center;padding:32px 18px;box-sizing:border-box}
  .card{width:100%;max-width:400px;box-sizing:border-box;background:#181818;border:1px solid #2a2a2a;border-radius:12px;padding:32px 24px;text-align:center}
  h1{margin:0;font:600 20px/1.3 Poppins,sans-serif}
  p{margin:10px 0 0;color:#a8a8a4;font-size:14px}
  .bar{height:2px;margin:22px 0 0;background:#2a2a2a;border-radius:999px;overflow:hidden}
  .bar span{display:block;height:100%;width:35%;background:#f2f2f0;animation:run 1.1s ease-in-out infinite}
  @keyframes run{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}
  a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:18px;padding:0 16px;border-radius:8px;text-decoration:none;font:600 14px/1 Poppins,sans-serif}
  a.continue{background:#f2f2f0;color:#131313;opacity:0}
  a.continue.is-on{opacity:1}
  a.quiet{background:transparent;color:#f2f2f0;border:1px solid #2a2a2a;margin-left:8px}
  a:focus-visible{outline:2px solid #f2f2f0;outline-offset:2px}
</style>
</head>
<body>
<main><section class="card">
<h1>${escapeHtml(heading)}</h1>
<p>${escapeHtml(detail)}</p>
${refresh ? '<div class="bar" aria-hidden="true"><span></span></div>' : ''}
<div>${action}${secondary}</div>
</section></main>
<script>setTimeout(function(){var el=document.querySelector('.continue');if(el)el.classList.add('is-on')},2000)</script>
</body></html>`
  const headers = new Headers({
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'private, no-store',
    'referrer-policy': 'no-referrer'
  })
  if (setCookie) headers.append('set-cookie', setCookie)
  return new Response(html, { status: 200, headers })
}

export async function onRequestGet(context) {
  const origin = publicOrigin(context.request)
  const ticket = new URL(context.request.url).searchParams.get('ticket') || ''
  let body = {}
  try {
    const response = await fetch(ARCHIVE_EXCHANGE, {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({ ticket, origin })
    })
    body = await response.json().catch(() => ({}))
    if (!response.ok || !body.ok || !body.sessionToken) body = {}
  } catch {
    body = {}
  }

  if (!body.sessionToken) {
    return handoffResponse({
      heading: 'Sign-in did not finish',
      detail: 'Try again, or contact support if it keeps happening.',
      actionHref: `${origin}/sign-in`,
      actionLabel: 'Try again',
      secondaryHref: `${origin}/contact`,
      secondaryLabel: 'Contact support'
    })
  }

  const next = allowedReturn(body.returnHref, origin)
  return handoffResponse({
    refresh: next,
    heading: 'Signing you in…',
    detail: 'This takes a moment.',
    actionHref: next,
    actionLabel: 'Continue',
    setCookie: `${COOKIE}=${encodeURIComponent(body.sessionToken)}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`
  })
}
