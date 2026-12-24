/**
 * Host-only Foundation session. The cookie is set by /auth/callback and is
 * never sent to landscapearchive.com.au. Archive verifies the token.
 */

const ARCHIVE_SESSION = 'https://landscapearchive.com.au/api/auth/handoff/session'
const ARCHIVE_ORG_ACCESS_VERIFY = 'https://landscapearchive.com.au/api/foundation/org-access-verify'
export const FOUNDATION_SESSION_COOKIE = 'la_foundation_session'

const ORG_HOSTS = new Set(['landscapearchive.org', 'www.landscapearchive.org'])

export function publicOrigin(request) {
  try {
    const urlHost = new URL(request.url).hostname.toLowerCase()
    if (ORG_HOSTS.has(urlHost)) return `https://${urlHost}`
  } catch {
    // Fall through to the forwarded host.
  }
  const forwarded = String(request.headers.get('x-forwarded-host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')
  const host = ORG_HOSTS.has(forwarded) ? forwarded : 'landscapearchive.org'
  return `https://${host}`
}

export function readFoundationSession(request) {
  const header = String(request.headers.get('cookie') || '')
  const prefix = `${FOUNDATION_SESSION_COOKIE}=`
  const part = header.split(';').map((item) => item.trim()).find((item) => item.startsWith(prefix))
  if (!part) return ''
  try {
    return decodeURIComponent(part.slice(prefix.length))
  } catch {
    return part.slice(prefix.length)
  }
}

export async function verifyFoundationSession(request, options = {}) {
  const token = readFoundationSession(request)
  if (!token) return { loggedIn: false, user: null }

  try {
    const response = await fetch(ARCHIVE_SESSION, {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({
        token,
        origin: publicOrigin(request),
        includeMembership: Boolean(options.includeMembership)
      })
    })
    const body = await response.json().catch(() => ({}))
    if (body && body.loggedIn) {
      return {
        loggedIn: true,
        hasPaidMembership: Boolean(body.hasPaidMembership),
        user: body.user || null
      }
    }
  } catch {
    // Fall through to signed out.
  }

  return { loggedIn: false, user: null }
}

/** Previous cross-site handoff token, kept so an existing sign-in still opens the same pages. */
export async function verifyLegacyOrgAccess(token, path) {
  const value = String(token || '').trim()
  if (!value || value.length > 2000) return { valid: false }

  try {
    const url = new URL(ARCHIVE_ORG_ACCESS_VERIFY)
    url.searchParams.set('token', value)
    url.searchParams.set('path', path || '/sign-in')
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { accept: 'application/json' }
    })
    const body = await response.json().catch(() => ({}))
    if (body && body.valid) {
      return {
        valid: true,
        email: String(body.email || '').trim(),
        expiresAt: body.expiresAt || 0
      }
    }
  } catch {
    // Fall through.
  }

  return { valid: false }
}
