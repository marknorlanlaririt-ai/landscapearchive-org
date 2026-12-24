import { forwardSignedApplication } from '../_lib/forwardMemberApplication.js'

const ARCHIVE_URL = 'https://landscapearchive.com.au/api/foundation/volunteer-application'

export async function onRequestPost(context) {
  return forwardSignedApplication(context.request, {
    archiveUrl: ARCHIVE_URL,
    legacyPath: '/volunteers',
    signInError: 'Sign in with your Landscape Archive account before applying.'
  })
}
