/**
 * Same-origin Field Note body. Signed-out responses never include sections.
 * Accepts la_foundation_session, and the previous la_org_access token.
 */

import { memberFieldNote } from '../_lib/fieldNoteArticle.js'
import { verifyFoundationSession, verifyLegacyOrgAccess } from '../_lib/foundationSession.js'

const SIGNED_OUT = Object.freeze({
  ok: false,
  signInRequired: true,
  code: 'sign_in_required',
  error: 'Sign in to read this Field Note.'
})

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      vary: 'cookie'
    }
  })
}

export async function onRequestGet(context) {
  const slug = String(new URL(context.request.url).searchParams.get('slug') || '').trim()
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) {
    return json({ error: 'That Field Note is not published.', code: 'not_found' }, 404)
  }

  const article = memberFieldNote(slug)
  if (!article) {
    return json({ error: 'That Field Note is not published.', code: 'not_found' }, 404)
  }

  const session = await verifyFoundationSession(context.request)
  let allowed = Boolean(session.loggedIn)
  if (!allowed) {
    const legacy = await verifyLegacyOrgAccess(
      context.request.headers.get('x-la-org-access'),
      '/sign-in'
    )
    allowed = Boolean(legacy.valid)
  }

  if (!allowed) return json(SIGNED_OUT, 401)

  return json({
    ok: true,
    signInRequired: false,
    article
  })
}
