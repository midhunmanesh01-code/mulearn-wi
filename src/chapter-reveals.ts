const revealTargets = [
  '#about .chn-story__body',
  '#learning .chapter-learning__heading',
  '#learning .chapter-learning__directory',
  '#events .events-heading',
  '#events .event-spotlight',
  '#gallery .gallery-heading',
  '#gallery .gallery-rail',
  '#team .team-heading',
  '#team .exe-rope-group',
  '#contact .chapter-footer__inner',
].join(', ')

export function startChapterReveals() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const targets = Array.from(document.querySelectorAll<HTMLElement>(revealTargets))
  const destination = document.getElementById(location.hash.slice(1))
  const pending = targets.filter(target => !destination?.contains(target) && target.getBoundingClientRect().top >= window.innerHeight)

  const show = (target: Element) => {
    if (!(target instanceof HTMLElement)) return
    target.dataset.chnReveal = 'visible'
    observer.unobserve(target)
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) show(entry.target)
  }, { rootMargin: '0px 0px -32px', threshold: 0 })
  const showOnFocus = (event: FocusEvent) => {
    if (event.target instanceof Element) {
      const target = event.target.closest('[data-chn-reveal="pending"]')
      if (target) show(target)
    }
  }

  for (const target of pending) {
    target.dataset.chnReveal = 'pending'
    observer.observe(target)
  }
  document.addEventListener('focusin', showOnFocus)

  return () => {
    observer.disconnect()
    document.removeEventListener('focusin', showOnFocus)
    for (const target of targets) delete target.dataset.chnReveal
  }
}
