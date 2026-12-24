export async function onRequest(context) {
  const reqUrl = new URL(context.request.url)
  if (reqUrl.hostname.toLowerCase() === 'www.landscapearchive.org') {
    return Response.redirect('https://landscapearchive.org' + reqUrl.pathname + reqUrl.search, 301)
  }
  const response = await context.next()
  const type = String(response.headers.get('content-type') || '').toLowerCase()
  const cookie = String(context.request.headers.get('cookie') || '')
  const wildcardCors = response.headers.get('access-control-allow-origin') === '*'
  const signedInHtml = type.includes('text/html') && /la_foundation_session=/.test(cookie)
  if (!signedInHtml && !(type.includes('text/html') && wildcardCors)) return response
  const headers = new Headers(response.headers)
  if (wildcardCors) headers.delete('access-control-allow-origin')
  if (signedInHtml) {
    headers.set('cache-control', 'private, no-store')
    headers.set('cdn-cache-control', 'no-store')
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}
