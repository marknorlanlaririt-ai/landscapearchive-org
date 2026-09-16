import { PUBLISHED_FIELD_NOTES } from '../data/articles.js'
import { fieldNotePublicPreview, previewFieldNoteWords } from '../data/fieldNoteAccess.js'
import { SITE_ORIGIN } from '../data/site.js'

/**
 * Public Field Notes index for Admin Ad Studio and other consumers.
 * Titles + short preview only. Full essays stay members-only on /articles/:slug.
 */

function mapArticle(article) {
  const path = `/articles/${article.slug}`
  const url = `${SITE_ORIGIN}${path}`
  const dekPreview = previewFieldNoteWords(article.dek, 18).preview
  return {
    slug: article.slug,
    title: article.title,
    dek: dekPreview,
    preview: fieldNotePublicPreview(article),
    membersOnly: true,
    author: article.author || '',
    date: article.date || '',
    readingTime: article.readingTime || '',
    topics: article.topics || [],
    path,
    url
  }
}

export async function GET() {
  const articles = PUBLISHED_FIELD_NOTES.map(mapArticle)
  const body = {
    version: 1,
    generatedAt: new Date().toISOString(),
    source: SITE_ORIGIN,
    count: articles.length,
    articles
  }

  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600'
    }
  })
}
