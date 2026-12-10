import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chn, chnImage, chnImageSet } from '@/config/chn'
import './ExeComRope.css'

export type ChnPerson = (typeof chn.team)[number]

const headroom: Partial<Record<string, string>> = {
  'Geetha S': '0%', 'Nithin Jayakumar': '27%', 'Divyalakshmi': '34%',
  'Hanin C K': '11%', 'Govind J S': '26%', 'Amanul Farhan': '5%',
  'Pavithra A': '8%', 'Albin Thomas': '44%', 'Al Ameen': '19%',
  'Abhiram J': '20%', 'Swathy J': '15%',
}

type Props = {
  title: string
  id: string
  people: ChnPerson[]
  direction: 'left' | 'right'
  paused: boolean
  reduced: boolean
  onOpen: (person: ChnPerson, trigger: HTMLButtonElement) => void
}

export function ExeComRope({ title, id, people, direction, paused, reduced, onOpen }: Props) {
  const rail = useRef<HTMLDivElement>(null)
  const primary = useRef<HTMLUListElement>(null)
  const resumeAfter = useRef(0)
  const touching = useRef(false)
  const [visible, setVisible] = useState(false)
  const [overflow, setOverflow] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const loops = overflow && !reduced

  useLayoutEffect(() => {
    const el = rail.current
    const list = primary.current
    if (!el || !list) return
    const resize = () => setOverflow(list.scrollWidth > el.clientWidth + 1)
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const el = rail.current
    const list = primary.current
    if (el && list) el.scrollLeft = loops ? list.offsetLeft : 0
  }, [loops])

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .12 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = rail.current
    const list = primary.current
    if (!el || !list || !loops || !visible || paused || hovered || focused) return
    let prev = 0, frame = 0, position = el.scrollLeft, lastScroll = position
    const velocity = direction === 'right' ? -.032 : .037
    const tick = (now: number) => {
      const scroll = el.scrollLeft
      // Native swipe and trackpad momentum must finish before autoplay takes over.
      if (scroll !== lastScroll) resumeAfter.current = now + 240
      if (prev && !touching.current && now >= resumeAfter.current && !document.hidden) {
        const cycle = list.offsetLeft
        if (cycle > 0) {
          position += Math.min(now - prev, 40) * velocity
          // Pixel-for-pixel identical copies keep this reset invisible.
          if (position < cycle) position += cycle
          if (position >= cycle * 2) position -= cycle
          el.scrollLeft = position
        }
      } else position = scroll
      lastScroll = el.scrollLeft
      prev = now
      frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [direction, focused, hovered, loops, paused, visible])

  function open(person: ChnPerson, trigger: HTMLButtonElement, copy: number, index: number) {
    const original = primary.current?.querySelectorAll('button')[index]
    const el = rail.current
    if (copy !== 0 && el && primary.current && original) el.scrollLeft -= copy * primary.current.offsetLeft
    onOpen(person, original ?? trigger)
  }

  return <div className="exe-rope-group">
    <h3 id={id}>{title} <span>{String(people.length).padStart(2, '0')}</span></h3>
    <div className="exe-rope">
      <svg className="exe-rope__line" viewBox="0 0 1100 17" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M3 5 Q550 13 1097 5"/><circle cx="3" cy="5" r="2.5"/><circle cx="1097" cy="5" r="2.5"/>
      </svg>
      <div className={`exe-rope__rail${overflow ? '' : ' exe-rope__rail--fit'}`} ref={rail}
        role="region" aria-labelledby={id} tabIndex={overflow ? 0 : undefined}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={() => setFocused(false)}
        onFocus={e => {
          const keyboardFocus = e.target.matches(':focus-visible')
          setFocused(keyboardFocus)
          if (!keyboardFocus) return
          // Keep the real list in front of keyboard users, even after a visual loop.
          const el = rail.current, list = primary.current
          if (loops && el && list && document.activeElement === el) {
            const span = list.offsetLeft
            if (span) el.scrollLeft = span + (el.scrollLeft % span)
          }
        }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
        onTouchStart={() => { touching.current = true }}
        onTouchEnd={e => { touching.current = e.touches.length > 0; resumeAfter.current = performance.now() + 240 }}
        onTouchCancel={e => { touching.current = e.touches.length > 0; resumeAfter.current = performance.now() + 240 }}
        onWheel={e => { if (e.deltaX || e.shiftKey) resumeAfter.current = performance.now() + 240 }}
        onKeyDown={e => {
          if (!overflow || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
          e.preventDefault()
          e.currentTarget.scrollBy({ left: (e.key === 'ArrowLeft' ? -1 : 1) * e.currentTarget.clientWidth * .55, behavior: reduced ? 'instant' : 'smooth' })
        }}>
        <div className="exe-rope__track">
          {(loops ? [-1, 0, 1] : [0]).map(copy => <ul key={copy} ref={copy === 0 ? primary : undefined}
            className="exe-rope__copy" aria-hidden={copy !== 0 || undefined}>
            {people.map((person, index) => <li key={person.name} className="exe-rope__hanger">
              <button type="button" className="exe-rope__badge" tabIndex={copy === 0 ? undefined : -1}
                aria-label={`View profile: ${person.name}`}
                onPointerDown={e => { if (copy !== 0 && e.pointerType === 'mouse') e.preventDefault() }}
                onClick={e => open(person, e.currentTarget, copy, index)}>
                <span className="exe-rope__serial">µLearn CHN <span>{String(index + 1).padStart(2, '0')}</span></span>
                <img src={chnImage(person.image, 480)} srcSet={chnImageSet(person.image, [160,320,480])}
                  sizes="(max-width: 719px) 38vw, 205px" alt="" loading="lazy" decoding="async"
                  style={{ objectPosition: `center ${headroom[person.name] ?? '18%'}` }} />
                <strong>{person.name}</strong><span className="exe-rope__role">{person.role}</span>
              </button>
            </li>)}
          </ul>)}
        </div>
      </div>
    </div>
  </div>
}
