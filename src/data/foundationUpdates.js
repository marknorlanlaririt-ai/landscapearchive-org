/**
 * Official Foundation Updates (not Field Notes).
 * Draft / not incorporated. Keep claims academic and documentary.
 */

import { TLA169_DISPLAY_ID, TLA185_DISPLAY_ID } from './foundationWing.js'
import { FOUNDATION_MISSION, FOUNDATION_MISSION_SUPPORT } from './site.js'
import {
  LICENSING_ENQUIRY_LINE,
  LICENSING_PRODUCT_COPY_HELD
} from './licensingEnquiryHold.js'

export const RECORDS_STANDARDS_UPDATE_PATH = '/updates/records-standards-body'

export const RECORDS_STANDARDS_UPDATE = Object.freeze({
  date: '2026-08-22',
  title: 'A records-standards body for landscape architectural practices',
  description:
    'August 2026 public-description note. The home heading then used records-standards language. The public mission was rewritten on 11 September 2026.',
  sections: [
    {
      id: 'what-changed',
      heading: 'What changed',
      paragraphs: [
        'The Foundation home heading then read: digital infrastructure and records-standards body for landscape architectural practices.',
        'The phrasing located the Foundation in documentary method rather than in professional membership. Its work is the form of the record: how botanical identity, site context, climate disclosure, cultural protocol, and synthetic lineage are written so that later readers can still interpret the claim.'
      ]
    },
    {
      id: 'what-we-mean',
      heading: 'What we mean',
      paragraphs: [
        `A records-standards body publishes the vocabulary and evidence shape of landscape project records. For ${TLA185_DISPLAY_ID} and ${TLA169_DISPLAY_ID}, that vocabulary includes taxon, site context, climate disclosure, cultural protocol, and synthetic lineage.`,
        LICENSING_PRODUCT_COPY_HELD
          ? `Practices, educators, and agencies may cite that grammar as public infrastructure. ${LICENSING_ENQUIRY_LINE}`
          : 'Practices, educators, and agencies may cite that grammar as public infrastructure. Populated inventories, Library holdings, Hub, Tools, Archive Seal, and Studio+ remain licensed products of The Landscape Archive Pty Ltd.'
      ]
    },
    {
      id: 'draft-objects',
      heading: 'Draft objects',
      paragraphs: [
        'The following objects are draft consultation text. The Foundation is not incorporated, and this notice is not legal advice.',
        'The proposed company is a not-for-profit digital infrastructure and records-standards body for landscape architectural practices. Its objects are to publish and maintain the open field dictionary and interchange; to act as an independent standards and conformance board for landscape project records; to educate practices, educators, and agencies in that grammar; and, upon capacity, to help steward a digital twin commons for open landscape metadata.',
        'Those objects apply surplus only to this documentary programme. They do not extend to the sale of commercial Archive products, nor to the control of member practices.'
      ]
    },
    {
      id: 'status',
      heading: 'Status',
      paragraphs: [
        'The Foundation is not yet an independent incorporated entity. The Landscape Vault Pty Ltd stewards and powers the public specification in the interim. Counsel review is required before any ASIC lodgement.',
        'This update records a change of public description. It is not a constitution, a membership offer, or a claim of charity or deductible-gift-recipient status.'
      ]
    },
    {
      id: 'later-revision',
      heading: 'Later revision',
      paragraphs: [
        'On 11 September 2026 the public mission was rewritten. The home heading no longer reads as a records-standards body.',
        FOUNDATION_MISSION,
        FOUNDATION_MISSION_SUPPORT
      ]
    }
  ]
})
