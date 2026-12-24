/**
 * Same-origin Turnstile gate config for Foundation sign-in pages.
 * Mirrors https://landscapearchive.com.au/api/auth/turnstile-gate, which does not
 * send CORS headers for the landscapearchive.org origin.
 */
const UPSTREAM = 'https://landscapearchive.com.au/api/auth/turnstile-gate'

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  })
}

export async function onRequestGet() {
  try {
    const upstream = await fetch(UPSTREAM, { headers: { accept: 'application/json' } })
    if (!upstream.ok) return json({ enabled: false, siteKey: '' })
    const data = await upstream.json()
    return json({
      enabled: Boolean(data && data.enabled),
      siteKey: data && typeof data.siteKey === 'string' ? data.siteKey : ''
    })
  } catch {
    return json({ enabled: false, siteKey: '' })
  }
}

export const onRequestHead = onRequestGet
