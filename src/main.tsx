import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'
import App from '@/App'
import '@/styles/chapter-entry.css'
import '@/styles/chapter-scrollbar.css'
import { startChapterReveals } from '@/chapter-reveals'
import { startChapterScrollbar } from '@/chapter-scrollbar'

function ChapterSite() {
  useLayoutEffect(() => {
    const stop = startChapterReveals()
    const stopScrollbar = startChapterScrollbar()
    document.dispatchEvent(new Event('chn:ready'))
    return () => { stop?.(); stopScrollbar?.() }
  }, [])

  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChapterSite />
  </StrictMode>,
)
