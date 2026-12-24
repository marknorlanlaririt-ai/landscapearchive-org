export async function onRequestGet() {
  const response = await fetch('https://archivestudioplus.com/api/studio-plus/landscape/counts', {
    headers: { accept: 'application/json' }
  })
  const body = await response.json().catch(() => ({ fresh: false }))
  return new Response(JSON.stringify(body && body.fresh ? body : { fresh: false }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  })
}
