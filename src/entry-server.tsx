import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { NotFound } from './sections/NotFound'

/** The finished HTML for each page the build writes. */
export const pages: Readonly<Record<string, () => string>> = {
  'index.html': () =>
    renderToString(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
  '404.html': () => renderToString(<NotFound />),
}
