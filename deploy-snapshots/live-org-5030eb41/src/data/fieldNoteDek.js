/**
 * Split a Field Note dek on blank lines.
 * Returns an empty list when the note has no italic-paragraph marks,
 * so existing single-block deks keep their current markup.
 *
 * @param {{ dek?: string, dekItalicParagraphs?: number[] }} article
 * @returns {{ text: string, italic: boolean }[]}
 */
export function fieldNoteDekParagraphs(article) {
  const marks = Array.isArray(article?.dekItalicParagraphs) ? article.dekItalicParagraphs : []
  const dek = String(article?.dek || '')
  if (!marks.length || !dek) return []
  const italic = new Set(marks.map((n) => Number(n)))
  return dek.split(/\n\n+/).map((text, index) => ({
    text,
    italic: italic.has(index + 1)
  }))
}
