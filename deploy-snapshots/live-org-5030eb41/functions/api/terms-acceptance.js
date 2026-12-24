import { publicOrigin, readFoundationSession, verifyFoundationSession } from '../_lib/foundationSession.js'

const ARCHIVE_TERMS = 'https://landscapearchive.com.au/api/auth/terms'

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'private, no-store'
    }
  })
}

export async function onRequest(context) {
  const { request } = context
  if (request.method !== 'GET' && request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405)
  }

  const session = await verifyFoundationSession(request)
  if (!session.loggedIn) {
    return json({ ok: false, signedIn: false, accepted: false }, 401)
  }

  const token = readFoundationSession(request)
  const incoming = request.method === 'POST' ? await request.json().catch(() => ({})) : {}
  const response = await fetch(ARCHIVE_TERMS, {
    method: 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify({
      token,
      origin: publicOrigin(request),
      accept: request.method === 'POST' && incoming.accept === true
    })
  }).catch(() => null)

  if (!response) {
    return json({ ok: false, signedIn: true, accepted: false, error: 'The terms could not be checked.' }, 503)
  }

  const body = await response.json().catch(() => ({}))
  if (request.method === 'GET' && body?.accepted === false && response.ok) {
    return json({ ...body, signedIn: true })
  }
  return json(body, response.status)
}
