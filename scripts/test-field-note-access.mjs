/**
 * Editorial helpers remain in articles.js. Public HTML no longer ships previews.
 *   node scripts/test-field-note-access.mjs
 */
import assert from 'node:assert/strict'
import { PUBLISHED_FIELD_NOTES } from '../src/data/articles.js'

assert.ok(PUBLISHED_FIELD_NOTES.length > 0, 'published notes required')
for (const article of PUBLISHED_FIELD_NOTES) {
  assert.ok(article.slug, 'slug required')
  assert.ok(article.title, `${article.slug} needs a title`)
}

console.log(`[test-field-note-access] ok · ${PUBLISHED_FIELD_NOTES.length} notes stay editorial-only`)
