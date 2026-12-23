/**
 * Member forms post here so the host cookie can be checked. Archive still
 * stores the application. The session token is attached server-side.
 */

import {
  publicOrigin,
  readFoundationSession,
  verifyFoundationSession,
  verifyLegacyOrgAccess
} from './foundationSession.js'

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  })
}

export async function forwardSignedApplication(request, { archiveUrl, legacyPath, signInError }) {
  let payload = null
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'Invalid application payload.' }, 400)
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return json({ error: 'Invalid application payload.' }, 400)
  }

  const session = await verifyFoundationSession(request)
  const legacy = await verifyLegacyOrgAccess(payload.orgAccessToken, legacyPath)
  if (!session.loggedIn && !legacy.valid) {
    return json({ error: signInError }, 401)
  }

  const forward = { ...payload }
  if (session.loggedIn) {
    const token = readFoundationSession(request)
    if (token) forward.foundationSessionToken = token
    const sessionEmail = String(session.user?.email || '').trim().toLowerCase()
    const formEmail = String(payload.email || '').trim().toLowerCase()
    if (sessionEmail && formEmail && sessionEmail !== formEmail) {
      return json({ error: 'Use the email address on your signed-in Landscape Archive account.' }, 400)
    }
  }

  let upstream
  try {
    upstream = await fetch(archiveUrl, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        origin: publicOrigin(request)
      },
      body: JSON.stringify(forward)
    })
  } catch {
    return json({ error: 'Unable to submit right now. Try again shortly.' }, 502)
  }

  const body = await upstream.json().catch(() => ({}))
  return json(body && typeof body === 'object' ? body : { error: 'Unable to submit right now.' }, upstream.status || 502)
}
