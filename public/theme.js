// Runs before first paint so the page never flashes the wrong theme.
// It is a file, not an inline script, so the CSP can forbid inline code.
;(function () {
  var stored = null
  try {
    stored = localStorage.getItem('theme')
  } catch {
    // Storage can be blocked; the system preference is used instead.
  }
  var isStored = stored === 'light' || stored === 'dark'
  var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
  document.documentElement.dataset.theme = isStored ? stored : prefersLight ? 'light' : 'dark'
  if (!isStored) return
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
    meta.media = meta.dataset.for === stored ? 'all' : 'not all'
  })
})()
