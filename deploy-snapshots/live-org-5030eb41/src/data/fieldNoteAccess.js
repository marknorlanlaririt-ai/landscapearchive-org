/**
 * Field Note titles stay on the public index. Essays are readable without sign-in.
 * Preview helpers remain for internal card text. Do not put essay sections
 * in a public feed.
 */
import { ARCHIVE_ORIGIN } from './site.js'

export const FIELD_NOTE_PREVIEW_WORD_COUNT = 22

export const ARCHIVE_FIELD_NOTES_APP_ORIGIN = 'https://app.landscapearchive.com.au'
export const ARCHIVE_FIELD_NOTES_PATH = '/field-notes'
export const ARCHIVE_MEMBERSHIP_URL = `${ARCHIVE_ORIGIN}/pricing`

export function archiveFieldNoteUrl(slug = '') {
  const key = String(slug || '').trim().replace(/^\/+/, '')
  return `${ARCHIVE_FIELD_NOTES_APP_ORIGIN}${ARCHIVE_FIELD_NOTES_PATH}${key ? `/${key}` : ''}`
}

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

const PROVENANCE_BOILERPLATE = /^this note is an original work of the landscape archive/i

export function fieldNotePreviewSource(article = {}) {
  const paragraphs = (article?.sections || [])
    .flatMap((section) => section?.paragraphs || [])
    .map(stripFieldNoteHtml)
    .filter((text) => text && !PROVENANCE_BOILERPLATE.test(text))
  return paragraphs[0] || stripFieldNoteHtml(article?.dek || '')
}

export function fieldNotePublicPreview(article = {}) {
  return previewFieldNoteWords(fieldNotePreviewSource(article)).preview
}
