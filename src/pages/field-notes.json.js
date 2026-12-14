import { PUBLISHED_FIELD_NOTES } from '../data/articles.js'
import { SITE_ORIGIN } from '../data/site.js'
import {
  archiveFieldNoteUrl,
  stripFieldNoteHtml
} from '../data/fieldNoteAccess.js'

/**
 * Public Field Notes index at /field-notes.json.
 * Titles, deks, and dates only. Essay sections are served by /api/field-note.
 * The Archive snapshot is synced from src/data/articles.js by
 * la-frontend/scripts/sync-field-notes-articles.mjs.
 */

function mapArticle(article) {
  const path = article.slug === 'the-12-days-of-christmas'
    ? '/field-notes/the-12-days-of-christmas'
    : `/articles/${article.slug}`
  return {
    slug: article.slug,
    title: article.title,
    dek: stripFieldNoteHtml(article.dek),
    author: article.author || '',
    date: article.date || '',
    readingTime: article.readingTime || '',
    topics: article.topics || [],
    path,
    url: `${SITE_ORIGIN}${path}`,
    archiveUrl: archiveFieldNoteUrl(article.slug),
    membersOnly: article.slug === 'the-12-days-of-christmas',
    paidMembersOnly: article.slug === 'the-12-days-of-christmas',
    signInRequired: article.slug === 'the-12-days-of-christmas'
  }
}

export async function GET() {
  const articles = PUBLISHED_FIELD_NOTES.map(mapArticle)
  const body = {
    version: 3,
    generatedAt: new Date().toISOString(),
    source: SITE_ORIGIN,
    membersOnly: false,
    signInRequired: false,
    count: articles.length,
    articles
  }

  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=60, must-revalidate'
    }
  })
}
