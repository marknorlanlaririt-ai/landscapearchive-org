/**
 * Field Notes stay member-readable. Guests see a short preview only.
 * Apply this helper to current and future notes — do not special-case slugs.
 */

export const FIELD_NOTE_PREVIEW_WORD_COUNT = 22

export function stripFieldNoteHtml(value = '') {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function previewFieldNoteWords(text = '', wordCount = FIELD_NOTE_PREVIEW_WORD_COUNT) {
  const words = stripFieldNoteHtml(text).split(/\s+/).filter(Boolean)
  const limit = Math.max(1, Number(wordCount) || FIELD_NOTE_PREVIEW_WORD_COUNT)
  const preview = words.slice(0, limit).join(' ')
  return {
    preview: preview ? `${preview}${words.length > limit ? '…' : ''}` : '',
    hasMore: words.length > limit
  }
}

export function fieldNotePreviewSource(article = {}) {
  const first = article?.sections?.[0]?.paragraphs?.[0]
  return stripFieldNoteHtml(first || article?.dek || '')
}

export function fieldNotePublicPreview(article = {}) {
  return previewFieldNoteWords(fieldNotePreviewSource(article)).preview
}
