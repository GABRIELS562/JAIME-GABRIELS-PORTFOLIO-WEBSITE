// Runs before first paint so the page never flashes the wrong theme.
// It is a file, not an inline script, so the CSP can forbid inline code.
// The page is drawn for the light theme; dark is there for those who choose it.
;(function () {
  var stored = null
  try {
    stored = localStorage.getItem('theme')
  } catch {
    // Storage can be blocked; the page then stays light.
  }
  if (stored !== 'dark') return
  document.documentElement.dataset.theme = 'dark'
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
    meta.media = meta.dataset.for === 'dark' ? 'all' : 'not all'
  })
})()
