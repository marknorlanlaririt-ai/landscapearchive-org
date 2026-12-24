import { forwardSignedApplication } from '../_lib/forwardMemberApplication.js'

const ARCHIVE_URL = 'https://landscapearchive.com.au/api/foundation/director-application'

export async function onRequestPost(context) {
  return forwardSignedApplication(context.request, {
    archiveUrl: ARCHIVE_URL,
    legacyPath: '/directors/apply',
    signInError: 'Sign in with your Landscape Archive account before submitting an expression of interest.'
  })
}
