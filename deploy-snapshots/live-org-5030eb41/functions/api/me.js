import { verifyFoundationSession } from '../_lib/foundationSession.js'

function json(body) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'private, no-store',
      'cdn-cache-control': 'no-store'
    }
  })
}

function httpsUrl(value) {
  try {
    const url = new URL(String(value || ''))
    return url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

export async function onRequestGet(context) {
  const session = await verifyFoundationSession(context.request)
  if (!session.loggedIn) return json({ signedIn: false })
  const user = session.user || {}
  return json({
    signedIn: true,
    name: String(user.name || user.displayName || '').trim(),
    email: String(user.email || '').trim(),
    avatar: httpsUrl(user.avatar || user.avatarUrl || ''),
    provider: String(user.provider || '').trim().toLowerCase()
  })
}

export const onRequestHead = onRequestGet
