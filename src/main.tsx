import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'
import App from '@/App'
import '@/styles/chapter-entry.css'
import { startChapterReveals } from '@/chapter-reveals'

function ChapterSite() {
  useLayoutEffect(() => {
    const stop = startChapterReveals()
    document.dispatchEvent(new Event('chn:ready'))
    return stop
  }, [])

  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChapterSite />
  </StrictMode>,
)
