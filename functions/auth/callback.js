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
    return Response.redirect(`${origin}/sign-in`, 302)
  }

  const headers = new Headers({
    location: allowedReturn(body.returnHref, origin),
    'cache-control': 'no-store',
    'referrer-policy': 'no-referrer'
  })
  headers.append('set-cookie', `${COOKIE}=${encodeURIComponent(body.sessionToken)}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`)
  return new Response(null, { status: 302, headers })
}
