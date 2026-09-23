/**
 * Emergency edge proxy: landscapearchive.org → landscapearchive-org Pages.
 * Used while Pages custom-domain verification is pending / DNS is mis-pointed.
 */
export default {
  async fetch(request) {
    const inbound = new URL(request.url)
    const upstream = new URL(inbound.pathname + inbound.search, 'https://landscapearchive-org.pages.dev')

    const headers = new Headers(request.headers)
    headers.delete('host')
    headers.set('x-forwarded-host', inbound.host)
    headers.set('x-la-org-proxy', '1')

    const init = {
      method: request.method,
      headers,
      redirect: 'manual'
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = request.body
    }

    const response = await fetch(upstream, init)
    const outHeaders = new Headers(response.headers)
    outHeaders.set('x-la-org-proxy', 'pages')
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: outHeaders
    })
  }
}
