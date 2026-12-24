/**
 * Same-origin Field Note body.
 * The 12 days note is returned only to a paid Archive member.
 */

import { memberFieldNote } from '../_lib/fieldNoteArticle.js'
import { verifyFoundationSession } from '../_lib/foundationSession.js'

const PAID_MEMBER_NOTE = 'the-12-days-of-christmas'

function json(body, status = 200, cacheControl = 'public, max-age=60') {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cacheControl
    }
  })
}

export async function onRequestGet(context) {
  const slug = String(new URL(context.request.url).searchParams.get('slug') || '').trim()
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) {
    return json({ error: 'That Field Note is not published.', code: 'not_found' }, 404)
  }

  if (slug === PAID_MEMBER_NOTE) {
    const session = await verifyFoundationSession(context.request, { includeMembership: true })
    if (!session.hasPaidMembership) {
      return json({
        ok: false,
        paidMembersOnly: true,
        loggedIn: Boolean(session.loggedIn),
        error: session.loggedIn
          ? 'A paid Archive membership is required to read this note.'
          : 'This note is for paid members.'
      }, 401, 'private, no-store')
    }
  }

  const article = memberFieldNote(slug)
  if (!article) {
    return json({ error: 'That Field Note is not published.', code: 'not_found' }, 404)
  }

  return json({
    ok: true,
    signInRequired: false,
    paidMembersOnly: slug === PAID_MEMBER_NOTE,
    article
  }, 200, slug === PAID_MEMBER_NOTE ? 'private, no-store' : 'public, max-age=60')
}
