export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme' // public/theme.js reads the same key

export const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  // The browser's own bars follow the choice too, not only the system setting.
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    meta.media = meta.dataset.for === theme ? 'all' : 'not all'
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked. The choice still applies to this visit.
  }
}

export function subscribeToTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
