import { FOUNDATION_AUTHOR_NAME } from './foundationWing.js'

/**
 * Field Note. Title is italic.
 * Multi-line description (dek). Paragraphs 3 and 4 render in italics.
 * No body sections. No Next Steps close. No credit line.
 */
export const FATHER_AND_SON_NOTE = {
  slug: 'father-and-son',
  status: 'published',
  title: 'Father and Son',
  titleItalic: true,
  dek: [
    'Two people, one table, the same hour read differently.',
    'He thinks there is still time. He has already spent his. Happiness, for him, is a settled room and a life that no longer argues with itself.',
    'I grew up inside the quiet he calls wisdom. Staying would keep the story he prefers. It would also be a lie I have already outgrown.',
    'So I go while the going is still mine. He can keep the house. I am taking the rest of the day.'
  ].join('\n\n'),
  dekItalicParagraphs: [3, 4],
  author: FOUNDATION_AUTHOR_NAME,
  date: '2026-12-04',
  readingTime: '',
  topics: ['Culture'],
  omitNextSteps: true,
  sections: []
}
