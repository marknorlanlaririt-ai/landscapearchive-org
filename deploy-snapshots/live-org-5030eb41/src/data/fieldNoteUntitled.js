import { FOUNDATION_AUTHOR_NAME } from './foundationWing.js'

/**
 * Field Note. Title is italic.
 * No dek. No Next Steps close. Body is the outbound link.
 */
export const UNTITLED_NOTE = {
  slug: 'untitled',
  status: 'published',
  title: 'untitled',
  titleItalic: true,
  dek: '',
  author: FOUNDATION_AUTHOR_NAME,
  date: '2026-12-20',
  readingTime: '1 min',
  topics: ['Culture'],
  omitNextSteps: true,
  sections: [
    {
      paragraphs: [
        '<a href="https://youtu.be/P6zaCV4niKk?si=ka6Yk49XTdHkOriq" rel="noopener noreferrer" target="_blank">https://youtu.be/P6zaCV4niKk?si=ka6Yk49XTdHkOriq</a>'
      ]
    }
  ]
}
