/**
 * Clear the Foundation cookie, then clear the Archive cookie on the auth host.
 */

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

async function onRequest(context) {
  const origin = publicOrigin(context.request)
  const next = new URL('https://landscapearchive.com.au/auth/sign-out')
  next.searchParams.set('return', `${origin}/`)
  const headers = new Headers({
    location: next.toString(),
    'cache-control': 'no-store',
    'referrer-policy': 'no-referrer'
  })
  headers.append('set-cookie', 'la_foundation_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax')
  return new Response(null, { status: 302, headers })
}

export const onRequestGet = onRequest
export const onRequestPost = onRequest
