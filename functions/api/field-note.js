/**
 * Same-origin Field Note body. Readable without a session.
 */

import { memberFieldNote } from '../_lib/fieldNoteArticle.js'

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=60'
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

  return json({
    ok: true,
    signInRequired: false,
    article
  })
}
