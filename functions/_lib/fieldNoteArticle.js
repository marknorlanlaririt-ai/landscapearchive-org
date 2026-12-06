/**
 * Signed-in Field Note body. Published essays only. Callers must withhold
 * this object until the host session (or the previous access token) is valid.
 */

import { FIELD_NOTES_NEXT_STEPS, getArticle } from '../../src/data/articles.js'

function mapSection(section) {
  if (!section || typeof section !== 'object') return null
  return {
    id: String(section.id || ''),
    heading: String(section.heading || ''),
    paragraphs: Array.isArray(section.paragraphs) ? section.paragraphs.map((item) => String(item || '')) : [],
    bullets: Array.isArray(section.bullets) ? section.bullets.map((item) => String(item || '')) : [],
    actions: Array.isArray(section.actions)
      ? section.actions
          .map((action) => ({
            label: String(action?.label || ''),
            href: String(action?.href || ''),
            ...(action?.external ? { external: true } : {})
          }))
          .filter((action) => action.label && action.href)
      : []
  }
}

export function memberFieldNote(slug) {
  const article = getArticle(slug)
  if (!article) return null
  const nextSteps = article.omitNextSteps
    ? null
    : mapSection(article.nextSteps || FIELD_NOTES_NEXT_STEPS)
  return {
    legalNote: String(article.legalNote || ''),
    sections: (Array.isArray(article.sections) ? article.sections : []).map(mapSection).filter(Boolean),
    ...(nextSteps ? { nextSteps } : {})
  }
}
