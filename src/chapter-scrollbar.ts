export function startChapterScrollbar() {
  const page = document.documentElement
  const scroller = document.scrollingElement
  const content = document.getElementById('root')
  if (!scroller || !content || !('ResizeObserver' in window) || !('PointerEvent' in window)) return

  const rail = document.createElement('div')
  rail.className = 'chapter-scrollbar'
  rail.hidden = true
  rail.tabIndex = 0
  rail.setAttribute('role', 'scrollbar')
  rail.setAttribute('aria-label', 'Page scroll')
  rail.setAttribute('aria-orientation', 'vertical')
  rail.setAttribute('aria-controls', content.id)
  rail.setAttribute('aria-valuemin', '0')
  rail.setAttribute('aria-valuemax', '100')

  const thumb = document.createElement('span')
  thumb.className = 'chapter-scrollbar__thumb'
  thumb.setAttribute('aria-hidden', 'true')
  rail.append(thumb)
  document.body.append(rail)
  page.dataset.chnScrollbar = ''

  let frame = 0
  let extent = 0
  let travel = 0
  let thumbY = 0
  let thumbHeight = 0
  let drag: { id: number; y: number; offset: number } | null = null
  const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value))
  const go = (top: number) => window.scrollTo({ top: clamp(top, extent), behavior: 'instant' })

  const update = () => {
    frame = 0
    const viewport = scroller.clientHeight
    const total = scroller.scrollHeight
    extent = Math.max(0, total - viewport)
    rail.hidden = extent < 1
    if (rail.hidden) return

    const height = rail.clientHeight
    thumbHeight = Math.min(height, Math.max(34, (viewport / total) * height))
    travel = Math.max(0, height - thumbHeight)
    const position = clamp(scroller.scrollTop, extent) / extent
    thumbY = position * travel
    thumb.style.height = `${thumbHeight}px`
    thumb.style.transform = `translateY(${thumbY}px)`
    rail.setAttribute('aria-valuenow', String(Math.round(position * 100)))
  }

  const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
  const clearDrag = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    drag = null
    delete rail.dataset.dragging
  }

  const dragStart = (event: PointerEvent) => {
    if (event.button !== 0 || travel <= 0 || drag) return
    const localY = event.clientY - rail.getBoundingClientRect().top
    if (localY < thumbY || localY > thumbY + thumbHeight) {
      thumbY = clamp(localY - thumbHeight / 2, travel)
      go((thumbY / travel) * extent)
    }

    event.preventDefault()
    if (event.pointerType === 'mouse') rail.focus({ preventScroll: true })
    rail.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, y: event.clientY, offset: thumbY }
    rail.dataset.dragging = ''
  }

  const dragMove = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId || travel <= 0) return
    go(((drag.offset + event.clientY - drag.y) / travel) * extent)
  }

  const keyScroll = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const current = scroller.scrollTop
    const step = scroller.clientHeight * .85
    const positions: Record<string, number> = {
      ArrowUp: current - 45, ArrowDown: current + 45,
      PageUp: current - step, PageDown: current + step,
      Home: 0, End: extent,
      ' ': current + (event.shiftKey ? -step : step),
    }
    const top = positions[event.key]
    if (typeof top !== 'number') return
    event.preventDefault()
    go(top)
  }

  const resize = new ResizeObserver(schedule)
  resize.observe(content)
  resize.observe(page)
  resize.observe(rail)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  window.visualViewport?.addEventListener('resize', schedule)
  rail.addEventListener('pointerdown', dragStart)
  rail.addEventListener('pointermove', dragMove)
  rail.addEventListener('pointerup', clearDrag)
  rail.addEventListener('pointercancel', clearDrag)
  rail.addEventListener('lostpointercapture', clearDrag)
  rail.addEventListener('keydown', keyScroll)
  update()

  return () => {
    if (frame) cancelAnimationFrame(frame)
    resize.disconnect()
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    window.visualViewport?.removeEventListener('resize', schedule)
    delete page.dataset.chnScrollbar
    rail.remove()
  }
}
