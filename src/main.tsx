import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element in index.html')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Built pages arrive with their HTML already rendered; the dev server's do not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
