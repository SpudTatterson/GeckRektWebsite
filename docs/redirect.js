(function () {
  var destination = document.getElementById('destination').href
  var finished = false
  function redirect () {
    if (finished) return
    finished = true
    window.location.replace(destination)
  }
  var consent
  try { consent = localStorage.getItem('geckrekt-analytics-consent') } catch (_) {}
  if (consent !== 'accepted') { redirect(); return }
  // Keep redirects working if analytics is blocked or unavailable.
  var timeout = setTimeout(redirect, 1500)
  var script = document.createElement('script')
  script.src = '/analytics-consent.js'
  script.onload = function () {
    if (finished) return
    window.geckrektAnalytics.event('event', 'redirect_click', {
      redirect_path: location.pathname,
      destination_url: destination,
      transport_type: 'beacon',
      event_callback: function () { clearTimeout(timeout); redirect() },
      event_timeout: 1000
    })
  }
  script.onerror = redirect
  document.head.appendChild(script)
}())
