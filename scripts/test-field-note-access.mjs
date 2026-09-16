/**
 * Field Note preview helper — guests see a few words, not the essay.
 *   node scripts/test-field-note-access.mjs
 */
import assert from 'node:assert/strict'
import { PUBLISHED_FIELD_NOTES } from '../src/data/articles.js'
import {
  fieldNotePublicPreview,
  previewFieldNoteWords
} from '../src/data/fieldNoteAccess.js'

const sample = previewFieldNoteWords('We keep returning to four words: land, art, technology, data. They are easy to print.', 6)
assert.equal(sample.preview, 'We keep returning to four words:…')
assert.equal(sample.hasMore, true)

assert.ok(PUBLISHED_FIELD_NOTES.length > 0, 'published notes required')
for (const article of PUBLISHED_FIELD_NOTES) {
  const preview = fieldNotePublicPreview(article)
  assert.ok(preview, `${article.slug} needs a preview`)
  assert.ok(preview.split(/\s+/).length <= 23, `${article.slug} preview is too long`)
}

console.log(`[test-field-note-access] ok · ${PUBLISHED_FIELD_NOTES.length} notes`)
