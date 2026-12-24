/**
 * Same-origin session probe. Reads the host cookie and asks Archive to verify it.
 */

import { verifyFoundationSession } from '../_lib/foundationSession.js'

function json(body) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  })
}

export async function onRequestGet(context) {
  const session = await verifyFoundationSession(context.request)
  if (session.loggedIn) return json({ loggedIn: true, user: session.user || null })
  return json({ loggedIn: false, user: null })
}
