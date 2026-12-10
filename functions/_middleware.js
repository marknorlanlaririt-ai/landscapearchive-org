export async function onRequest(context) {
  const response = await context.next()
  const type = String(response.headers.get('content-type') || '').toLowerCase()
  const cookie = String(context.request.headers.get('cookie') || '')
  if (!type.includes('text/html') || !/la_foundation_session=/.test(cookie)) return response
  const headers = new Headers(response.headers)
  headers.set('cache-control', 'private, no-store')
  headers.set('cdn-cache-control', 'no-store')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}
