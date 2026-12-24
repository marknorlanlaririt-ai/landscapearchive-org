/**
 * Temporary hold on Foundation pages.
 * Set LICENSING_PRODUCT_COPY_HELD to false to restore Archive product descriptions.
 */
export const LICENSING_PRODUCT_COPY_HELD = true

/** Display/contact while product copy is held (email, not phone). */
export const LICENSING_ENQUIRY_PHONE_DISPLAY = 'admin@landscapearchive.com.au'
export const LICENSING_ENQUIRY_PHONE_HREF = 'mailto:admin@landscapearchive.com.au'
export const LICENSING_ENQUIRY_LINE = `Licensing enquiries: ${LICENSING_ENQUIRY_PHONE_DISPLAY}.`

export const LICENSING_ENQUIRY_ACTION = Object.freeze({
  label: LICENSING_ENQUIRY_PHONE_DISPLAY,
  href: LICENSING_ENQUIRY_PHONE_HREF
})
