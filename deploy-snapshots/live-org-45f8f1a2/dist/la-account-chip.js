(function () {
  if (window.__laAccountChip) return
  window.__laAccountChip = true

  var ALLOWED = {
    'https://landscapearchive.com.au': 1,
    'https://www.landscapearchive.com.au': 1,
    'https://landscapearchive.org': 1,
    'https://www.landscapearchive.org': 1,
    'https://archivestudioplus.com': 1,
    'https://www.archivestudioplus.com': 1
  }
  var SOCIAL = {
    google: 'Google',
    apple: 'Apple',
    microsoft: 'Microsoft',
    linkedin: 'LinkedIn'
  }
  var state = { signedIn: false, profile: { signedIn: false } }

  function onStudio() {
    return /(^|\.)archivestudioplus\.com$/i.test(location.hostname)
  }

  function onArchive() {
    return /(^|\.)landscapearchive\.com\.au$/i.test(location.hostname)
  }

  function accountBase() {
    return (onArchive() ? location.origin : 'https://landscapearchive.com.au') + '/account'
  }

  function pageHref() {
    var here = new URL(location.href)
    here.searchParams.delete('la_checked')
    return here.origin + here.pathname + here.search + here.hash
  }

  function sameSitePath() {
    var path = location.pathname + location.search + location.hash
    if (path.charAt(0) !== '/' || path.indexOf('//') === 0) return '/'
    if (/^\/sign-in\/?$/.test(location.pathname)) {
      var params = new URLSearchParams(location.search)
      var specified = params.get('return') || params.get('redirect') || ''
      if (specified.charAt(0) === '/' && specified.indexOf('//') !== 0 && specified.indexOf('\\') === -1) {
        return specified
      }
      return '/studio-gallery/'
    }
    return path
  }

  function signInHref() {
    var here = pageHref()
    if (onStudio()) {
      return '/sign-in/?return=' + encodeURIComponent(sameSitePath()) + '&return_to=' + encodeURIComponent(here)
    }
    var local = new URL('/sign-in', location.origin)
    local.searchParams.set('return_to', here)
    local.searchParams.set('return', here)
    if (location.hostname.endsWith('landscapearchive.org')) return local.pathname + local.search
    var start = new URL('https://landscapearchive.com.au/auth/start')
    start.searchParams.set('return', here)
    start.searchParams.set('return_to', here)
    return start.toString()
  }

  function signOutHref() {
    var next = new URL('/auth/sign-out', location.origin)
    next.searchParams.set('return', pageHref())
    return next.toString()
  }

  function initial(profile) {
    var source = (profile && (profile.name || profile.email)) || ''
    var letter = String(source).trim().charAt(0).toUpperCase()
    return letter || 'A'
  }

  function safeAvatar(value) {
    try {
      var url = new URL(String(value || ''))
      if (url.protocol !== 'https:') return ''
      return url.toString()
    } catch (error) {
      return ''
    }
  }

  var style = document.createElement('style')
  style.textContent = [
    '.la-acct{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;vertical-align:middle}',
    '.la-acct__btn{width:40px;height:40px;min-width:40px;padding:0;border:0;border-radius:999px;background:transparent;color:#f3f3f4;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none}',
    '.la-acct__btn:hover{background:rgba(255,255,255,.08)}',
    '.la-acct__btn:focus-visible{outline:2px solid #f2f2f0;outline-offset:2px}',
    '[data-la-account]{display:none}',
    '.la-acct__avatar{width:20px;height:20px;border-radius:999px;background:#2a2a2a;color:#f3f3f4;display:inline-flex;align-items:center;justify-content:center;font:600 10px/1 Poppins,sans-serif;overflow:hidden}',
    '.la-acct__avatar img{width:100%;height:100%;object-fit:cover;display:block}',
    '.la-acct__menu{position:absolute;top:calc(100% + 8px);right:0;z-index:80;width:min(240px,calc(100vw - 24px));box-sizing:border-box;padding:12px;background:#181818;border:1px solid #2a2a2a;border-radius:12px;color:#f2f2f0;font:500 13px/1.4 Poppins,sans-serif}',
    '.la-acct__name{margin:0;font-weight:600}',
    '.la-acct__email{margin:2px 0 10px;color:#8d8d8a;word-break:break-word}',
    '.la-acct__menu a,.la-acct__menu button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;margin:0;padding:8px 0;border:0;border-top:1px solid #2a2a2a;background:transparent;color:#f2f2f0;text-align:left;text-decoration:none;font:500 14px/1.3 Poppins,sans-serif;cursor:pointer}',
    '.la-acct__menu a:hover,.la-acct__menu button:hover{color:#fff}',
    '.la-acct__plan{display:inline-flex;margin:0 0 8px;padding:2px 8px;border-radius:999px;background:#2a2a2a;color:#f2f2f0;font-size:12px}',
    '.la-acct__group{margin:10px 0 0;color:#a8a8a4;font-size:12px}',
    '.la-acct__soon{display:flex;align-items:center;justify-content:space-between;min-height:44px;border-top:1px solid #2a2a2a;color:#6e6e6a}',
    '.la-acct__soon b{font-weight:500;color:#8d8d8a}',
    '.la-acct__close,.la-acct__backdrop{display:none}',
    '@media (max-width:719px){.la-acct__menu{position:fixed;left:0;right:0;bottom:0;top:auto;z-index:420;width:100%;max-height:80vh;overflow:auto;border-radius:12px 12px 0 0;padding:16px 16px 24px}.la-acct__close{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin:0 0 8px;border:0;border-radius:12px;background:#2a2a2a;color:#f2f2f0;font:500 14px/1 Poppins,sans-serif;cursor:pointer}.la-acct__backdrop{display:block;position:fixed;inset:0;z-index:410;border:0;padding:0;background:rgba(0,0,0,.45);cursor:pointer}}',
    '.account-panel,.account-panel-trigger,.marketing-masthead__sign-out,.marketing-masthead__auth-loading,.foundation-session-chrome{display:none !important}'
  ].join('')
  document.head.appendChild(style)

  function lockIcon() {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5.5" y="10.5" width="13" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="0.85" fill="currentColor" stroke="none"/></svg>'
  }

  function hideNativeAccount() {
    document.querySelectorAll('.account-panel, .marketing-masthead__sign-out, .marketing-masthead__auth-loading, .foundation-session-chrome').forEach(function (el) {
      el.style.display = 'none'
    })
    document.querySelectorAll('.auth-flyout-trigger').forEach(function (el) {
      if (el.parentElement) el.parentElement.style.display = 'none'
    })
  }

  function build(profile) {
    var wrap = document.createElement('div')
    wrap.className = 'la-acct'
    if (!profile || !profile.signedIn) {
      var link = document.createElement('a')
      link.className = 'la-acct__btn'
      link.href = signInHref()
      link.setAttribute('aria-label', 'Sign in')
      link.innerHTML = lockIcon()
      wrap.appendChild(link)
      return wrap
    }
    var button = document.createElement('button')
    button.type = 'button'
    button.className = 'la-acct__btn'
    button.setAttribute('data-la-menu-button', '')
    button.setAttribute('aria-haspopup', 'menu')
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-label', 'Account')
    var face = document.createElement('span')
    face.className = 'la-acct__avatar'
    var avatar = safeAvatar(profile.avatar)
    if (avatar) {
      var img = document.createElement('img')
      img.alt = ''
      img.src = avatar
      face.appendChild(img)
    } else {
      face.textContent = initial(profile)
    }
    button.appendChild(face)
    var menu = document.createElement('div')
    menu.className = 'la-acct__menu'
    menu.setAttribute('data-la-menu', '')
    menu.setAttribute('role', 'menu')
    menu.hidden = true
    var name = document.createElement('p')
    name.className = 'la-acct__name'
    name.textContent = profile.name || 'Account'
    var email = document.createElement('p')
    email.className = 'la-acct__email'
    email.textContent = profile.email || ''
    var plan = document.createElement('p')
    plan.className = 'la-acct__plan'
    plan.textContent = 'Free'
    menu.append(name, email, plan)
    function item(label, href) {
      var link = document.createElement('a')
      link.href = href
      link.textContent = label
      link.setAttribute('role', 'menuitem')
      return link
    }
    function group(label) {
      var node = document.createElement('p')
      node.className = 'la-acct__group'
      node.textContent = label
      return node
    }
    function soon(label) {
      var node = document.createElement('p')
      node.className = 'la-acct__soon'
      node.textContent = label + ' '
      var note = document.createElement('b')
      note.textContent = 'Coming soon'
      node.appendChild(note)
      return node
    }
    var account = accountBase()
    menu.append(
      group('Account'),
      item('Account overview', account),
      item('Profile', account + '/profile'),
      item('Security', account + '/security'),
      item('Connected sign-ins', account + '/connected'),
      item('Organisation and team', account + '/organisation'),
      group('Orders'),
      item('Orders and downloads', account + '/orders'),
      item('Licences', account + '/licences'),
      item('Invoices and billing', account + '/billing'),
      group('Library'),
      item('Projects', account + '/projects'),
      item('Saved plants', account + '/saved'),
      item('Downloads', account + '/downloads'),
      group('Support'),
      item('Help and support', account + '/support'),
      item('Privacy and your data', account + '/privacy')
    )
    if (profile.admin) menu.append(item('Admin', 'https://admin.landscapearchive.com.au/'))
    var out = document.createElement('a')
    out.href = signOutHref()
    out.textContent = 'Sign out'
    out.setAttribute('role', 'menuitem')
    menu.append(out)
    var close = document.createElement('button')
    close.type = 'button'
    close.className = 'la-acct__close'
    close.setAttribute('data-la-menu-close', '')
    close.textContent = 'Close'
    menu.insertBefore(close, menu.firstChild)
    var backdrop = document.createElement('button')
    backdrop.type = 'button'
    backdrop.className = 'la-acct__backdrop'
    backdrop.setAttribute('data-la-menu-backdrop', '')
    backdrop.setAttribute('aria-label', 'Close account')
    backdrop.hidden = true
    function placeMenu(open) {
      var mobile = window.matchMedia('(max-width:719px)').matches
      menu.hidden = !open
      backdrop.hidden = !open || !mobile
      if (mobile && open) {
        document.body.appendChild(backdrop)
        document.body.appendChild(menu)
      } else {
        if (backdrop.parentElement) backdrop.remove()
        if (menu.parentElement !== wrap) wrap.appendChild(menu)
      }
      button.setAttribute('aria-expanded', open ? 'true' : 'false')
    }
    button.addEventListener('click', function (event) {
      event.stopPropagation()
      placeMenu(menu.hidden)
    })
    close.addEventListener('click', function (event) {
      event.stopPropagation()
      placeMenu(false)
    })
    backdrop.addEventListener('click', function (event) {
      event.stopPropagation()
      placeMenu(false)
    })
    menu.addEventListener('click', function (event) {
      var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null
      if (anchor) placeMenu(false)
    })
    wrap.append(button, menu)
    return wrap
  }

  function mount(profile) {
    if (document.querySelector('header.top')) return
    var slot = document.querySelector('[data-la-account]')
    var rail = document.querySelector('.header-utility-rail, .mobile-header-utility-rail, .marketing-masthead__actions, .site-header__session, .mobile-header-actions')
    var signin = document.querySelector('.site-header__signin')
    var host = slot || rail || (signin && signin.parentElement)
    if (!host) return
    hideNativeAccount()
    if (signin) signin.hidden = true
    var existing = host.querySelector(':scope > .la-acct')
    var node = build(profile)
    if (existing) existing.replaceWith(node)
    else if (slot) slot.replaceWith(node)
    else if (rail) rail.appendChild(node)
    else if (signin) signin.insertAdjacentElement('afterend', node)
    else host.appendChild(node)
  }

  function redirectSharedAccount() {
    if (onArchive()) return false
    var path = location.pathname
    var mapped = ''
    if (path === '/account' || path.indexOf('/account/') === 0) {
      mapped = path + location.search + location.hash
    } else if (path === '/projects' || path.indexOf('/projects/') === 0) {
      mapped = '/account' + path + location.search + location.hash
    }
    if (!mapped) return false
    if (!state.signedIn) {
      location.replace('https://landscapearchive.com.au/sign-in?redirect=' + encodeURIComponent(mapped))
      return true
    }
    var dest = 'https://landscapearchive.com.au' + mapped
    var start = new URL('https://landscapearchive.com.au/auth/start')
    start.searchParams.set('silent', '1')
    start.searchParams.set('return', dest)
    location.replace(start.toString())
    return true
  }

  function fillAccountPage(profile) {
    if (!onStudio() || !/^\/account\/?$/.test(location.pathname)) return
    if (!profile || !profile.signedIn) {
      location.replace('/sign-in/?return=' + encodeURIComponent('/account/'))
      return
    }
    var name = document.querySelector('[data-la-name]')
    var email = document.querySelector('[data-la-email]')
    var password = document.querySelector('[data-la-password]')
    if (name) name.textContent = profile.name || name.textContent || 'Account'
    if (email) email.textContent = profile.email || email.textContent || ''
    if (!password || password.childNodes.length) return
    var key = String(profile.provider || '').toLowerCase()
    if (SOCIAL[key]) {
      password.textContent = 'Signed in with ' + SOCIAL[key] + '.'
      return
    }
    var link = document.createElement('a')
    link.href = 'https://landscapearchive.com.au/forgot-password?return=' + encodeURIComponent(pageHref())
    link.textContent = 'Change password'
    var note = document.createElement('p')
    note.textContent = 'Google, Apple, Microsoft, and LinkedIn accounts keep their password with that provider.'
    password.append(link, note)
  }

  function maybeHop() {
    var here = new URL(location.href)
    if (here.searchParams.get('la_checked') !== '1') return
    here.searchParams.delete('la_checked')
    history.replaceState({}, '', here.pathname + here.search + here.hash)
  }

  document.addEventListener('click', function (event) {
    var menu = document.querySelector('[data-la-menu]')
    var button = document.querySelector('[data-la-menu-button]')
    if (menu && !menu.hidden && !(event.target.closest && (event.target.closest('.la-acct') || event.target.closest('.la-acct__menu')))) {
      menu.hidden = true
      if (button) button.setAttribute('aria-expanded', 'false')
    }
    if (!state.signedIn) return
    var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null
    if (!anchor) return
    var url
    try { url = new URL(anchor.href, location.href) } catch (error) { return }
    if (!ALLOWED[url.origin] || url.origin === location.origin) return
    if (url.pathname.indexOf('/auth/') === 0) return
    event.preventDefault()
    var start = new URL('https://landscapearchive.com.au/auth/start')
    start.searchParams.set('silent', '1')
    start.searchParams.set('return', url.toString())
    location.assign(start.toString())
  }, true)

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return
    var menu = document.querySelector('[data-la-menu]')
    var button = document.querySelector('[data-la-menu-button]')
    if (!menu || menu.hidden) return
    menu.hidden = true
    var backdrop = document.querySelector('[data-la-menu-backdrop]')
    if (backdrop) {
      backdrop.hidden = true
      if (backdrop.parentElement) backdrop.remove()
    }
    var wrap = document.querySelector('.la-acct')
    if (wrap && menu.parentElement !== wrap) wrap.appendChild(menu)
    if (button) button.setAttribute('aria-expanded', 'false')
  })

  function cleanHopFlag() {
    var here = new URL(location.href)
    if (!here.searchParams.has('la_checked')) return
    here.searchParams.delete('la_checked')
    history.replaceState({}, '', here.pathname + here.search + here.hash)
  }

  function boot() {
    cleanHopFlag()
    if (redirectSharedAccount()) return
    mount(state.profile)
    fillAccountPage(state.profile)
    var observer = new MutationObserver(function () {
      if (!document.querySelector('header.top')) hideNativeAccount()
      if (document.querySelector('header.top')) return
      if (!document.querySelector('.la-acct')) mount(state.profile)
    })
    observer.observe(document.documentElement, { childList: true, subtree: true })
    window.setTimeout(function () { observer.disconnect() }, 4000)
    maybeHop()
    document.querySelectorAll('a[href="/sign-in"], a[href="/sign-in/"]').forEach(function (link) {
      link.href = signInHref()
    })
  }

  fetch('/api/me', {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { accept: 'application/json' }
  }).then(function (response) {
    return response.json().catch(function () { return {} })
  }).then(function (body) {
    state.signedIn = Boolean(body && body.signedIn)
    state.profile = state.signedIn ? body : { signedIn: false }
  }).catch(function () {
    state.signedIn = false
    state.profile = { signedIn: false }
  }).then(boot)
})()
