/**
 * Clear the Foundation cookie, then clear the other two sites.
 */

const ORG_HOSTS = new Set(['landscapearchive.org', 'www.landscapearchive.org'])
const ALLOWED = new Set([
  'https://landscapearchive.com.au',
  'https://www.landscapearchive.com.au',
  'https://landscapearchive.org',
  'https://www.landscapearchive.org',
  'https://archivestudioplus.com',
  'https://www.archivestudioplus.com'
])
const CHAIN = [
  ['studio', 'https://archivestudioplus.com/auth/sign-out'],
  ['org', 'https://landscapearchive.org/auth/sign-out'],
  ['comau', 'https://landscapearchive.com.au/auth/sign-out']
]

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

function safeReturn(raw, fallback) {
  try {
    const url = new URL(String(raw || ''))
    if (url.protocol === 'https:' && ALLOWED.has(url.origin)) return url.toString()
  } catch {
    // Use the fallback.
  }
  return fallback
}

async function onRequest(context) {
  const origin = publicOrigin(context.request)
  const url = new URL(context.request.url)
  const via = new Set(
    String(url.searchParams.get('via') || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  )
  via.add('org')
  const returnHref = safeReturn(url.searchParams.get('return') || '', `${origin}/`)
  const next = CHAIN.find(([id]) => !via.has(id))
  let location = returnHref
  if (next) {
    const dest = new URL(next[1])
    dest.searchParams.set('return', returnHref)
    dest.searchParams.set('via', [...via].join(','))
    location = dest.toString()
  }
  const headers = new Headers({
    location,
    'cache-control': 'no-store',
    'referrer-policy': 'no-referrer'
  })
  headers.append('set-cookie', 'la_foundation_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax')
  return new Response(null, { status: 302, headers })
}

export const onRequestGet = onRequest
export const onRequestPost = onRequest
