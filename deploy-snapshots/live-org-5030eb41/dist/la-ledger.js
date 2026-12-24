(function () {
  var host = document.createElement('p')
  host.className = 'la-ledger'
  host.hidden = true
  host.style.cssText = 'display:block;box-sizing:border-box;width:100%;margin:0;padding:8px 16px 0;color:#6b6560;font:400 13px/1.4 Poppins,sans-serif'
  var header = document.querySelector('header')
  if (header && header.parentNode) header.parentNode.insertBefore(host, header.nextSibling)
  else document.body.prepend(host)
  fetch('/api/library-counts', { cache: 'no-store' })
    .then(function (response) { return response.ok ? response.json() : null })
    .then(function (body) {
      if (!body || !body.fresh || !body.modelled || !body.catalogue) return
      host.textContent = body.modelled.value.toLocaleString('en-AU') + ' ' + body.modelled.label + ' · ' + body.catalogue.value.toLocaleString('en-AU') + ' ' + body.catalogue.label
      host.hidden = false
    })
    .catch(function () {})
})()
