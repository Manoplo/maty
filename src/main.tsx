import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/pixelify-sans/400.css'
import './index.css'
import { App } from './app/app.tsx'
import { watchInstall } from './lib/install.ts'
import { persistStorage } from './lib/persist-storage.ts'

persistStorage()
watchInstall()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
