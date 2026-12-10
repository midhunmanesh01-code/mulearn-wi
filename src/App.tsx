import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight, ArrowUpRight, ArrowUp, ChevronLeft, ChevronRight,
  Menu, Pause, Play, X,
} from 'lucide-react'
import { chn, chnImage, chnImageSet, type ChnEvent } from '@/config/chn'
import { ExeComRope, type ChnPerson } from '@/components/ExeComRope'
import './styles/chapter-hero.css'
import './styles/chapter-interactions.css'
import './styles/chapter-about.css'
import './styles/chapter-learning.css'
import './styles/chapter-events.css'

const years = Object.keys(chn.events) as (keyof typeof chn.events)[]

const interestGroups = [
  { name: 'Artificial intelligence', short: 'AI', detail: 'Build with models and learn how to evaluate what they produce.' },
  { name: 'UI / UX', short: 'DESIGN', detail: 'Practise wireframing, prototyping, and giving design feedback.' },
  { name: 'Cybersecurity', short: 'SECURITY', detail: 'Explore security fundamentals and safe hands-on practice.' },
  { name: 'Web development', short: 'WEB', detail: 'Build for the web and get feedback on real projects.' },
  { name: 'Entrepreneurship', short: 'STARTUPS', detail: 'Develop ideas and practise explaining the problem they solve.' },
]

const chapterNav = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#learning', label: 'Learning' },
    { href: '#events', label: 'Events' },
    { href: '#team', label: 'Our team' },
  ]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(() => window.scrollY > 88)
  const [activeHref, setActiveHref] = useState(() => chapterNav.find(item => item.href === window.location.hash)?.href ?? '#home')
  const reduceMotion = useReducedMotion()
  const pendingTarget = useRef<{ top: number; until: number } | null>(null)
  const scrollToChapterSection = useCallback((href: string, behavior: ScrollBehavior) => {
    const target = document.getElementById(href.slice(1))
    if (!target) return false
    const root = document.documentElement
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
    const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight)
    const top = href === '#home' ? 0 : Math.min(maxScroll, Math.max(0, window.scrollY + target.getBoundingClientRect().top - padding))
    pendingTarget.current = behavior === 'smooth' && Math.abs(window.scrollY - top) > 2
      ? { top, until: performance.now() + 1800 }
      : null
    setActiveHref(href)
    window.scrollTo({ top, behavior })
    return true
  }, [])

  const followChapterLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const href = event.currentTarget.hash
    if (!scrollToChapterSection(href, reduceMotion ? 'instant' : 'smooth')) return
    event.preventDefault()
    if (window.location.hash !== href) window.history.pushState(null, '', href)
    setMenuOpen(false)
  }

  useEffect(() => {
    const updateCompact = () => setCompact(wasCompact => window.scrollY > (wasCompact ? 80 : 88))
    window.addEventListener('scroll', updateCompact, { passive: true })
    return () => window.removeEventListener('scroll', updateCompact)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  useEffect(() => {
    let frame = 0
    const syncVisibleSection = () => {
      frame = 0
      const pending = pendingTarget.current
      if (pending && Math.abs(window.scrollY - pending.top) > 3 && performance.now() < pending.until) return
      pendingTarget.current = null
      const navBottom = document.querySelector('.navbar')?.getBoundingClientRect().bottom ?? 80
      const readingLine = Math.max(navBottom + 20, Math.min(150, window.innerHeight * .23))
      let active = '#home'
      for (const item of chapterNav.slice(1)) {
        const section = document.getElementById(item.href.slice(1))
        if (section && section.getBoundingClientRect().top <= readingLine) active = item.href
      }
      setActiveHref(active)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(syncVisibleSection)
    }
    const interrupt = () => {
      pendingTarget.current = null
      schedule()
    }
    const syncHistory = () => {
      const href = window.location.hash || '#home'
      if (chapterNav.some(item => item.href === href)) scrollToChapterSection(href, 'instant')
      else schedule()
    }
    // A direct hash still has a stable target before the sticky hero starts.
    if (window.location.hash) syncHistory()
    else schedule()
    window.addEventListener('popstate', syncHistory)
    window.addEventListener('hashchange', syncHistory)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('popstate', syncHistory)
      window.removeEventListener('hashchange', syncHistory)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchstart', interrupt)
    }
  }, [scrollToChapterSection])
  const closeMenu = () => setMenuOpen(false)

  return (
      <header className={`site-header${compact ? ' site-header--compact' : ''}`}>
        <motion.nav className={`navbar${compact ? ' navbar--compact' : ''}`} aria-label="Main navigation" animate={{ borderRadius: compact ? 14 : 0 }} transition={{ duration: reduceMotion ? 0 : .35, ease: [0.22, 1, 0.36, 1] }}>
          <div className="navbar__row">
            <a className="navbar-brand" href="#home" onClick={followChapterLink} aria-label="µLearn CHN home">
              <span className="navbar-brand__symbol">µ</span><span className="navbar-brand__name">Learn</span>
              <span className="navbar-brand__chapter"><b>CHN</b><small>Campus Chapter</small></span>
            </a>
            <div className="navbar__links" aria-label="Primary">
              {chapterNav.map(item => <a className={`navbar-link${activeHref === item.href ? ' navbar-link--active' : ''}`} href={item.href} key={item.href} onClick={followChapterLink} aria-current={activeHref === item.href ? 'location' : undefined}>
                <span className="navbar-link__label">{item.label}</span>
                {activeHref === item.href && <motion.span className="navbar-link__indicator" layoutId={reduceMotion ? undefined : 'chapter-nav-indicator'} transition={{ duration: reduceMotion ? 0 : .28, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true"/>}
              </a>)}
            </div>
            <div className="navbar__actions navbar__actions--desktop">
              <a className="navbar-join" href={chn.links.discord} target="_blank" rel="noreferrer"><span>Join µLearn</span><ArrowUpRight size={16} aria-hidden="true"/></a>
            </div>
            <div className="navbar__actions navbar__actions--mobile">
              <button className="navbar-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)}>
                <AnimatePresence mode="wait" initial={false}><motion.span key={menuOpen ? 'close' : 'open'} className="navbar-toggle__icon" initial={reduceMotion ? false : { opacity: 0, rotate: -25, scale: .85 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, rotate: 25, scale: .85 }} transition={{ duration: reduceMotion ? 0 : .14 }} aria-hidden="true">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</motion.span></AnimatePresence>
              </button>
            </div>
          </div>
        </motion.nav>
        <AnimatePresence initial={false}>
          {menuOpen && <motion.div id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduceMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : .2, ease: 'easeOut' }}>
            <div className="mobile-menu__content">
              {chapterNav.map(item => <a className={`mobile-menu__link${activeHref === item.href ? ' mobile-menu__link--active' : ''}`} href={item.href} key={item.href} onClick={followChapterLink} aria-current={activeHref === item.href ? 'location' : undefined}><span className="navbar-link__label">{item.label}</span><ArrowUpRight size={15} aria-hidden="true"/></a>)}
              <a className="navbar-join mobile-menu__join" href={chn.links.discord} target="_blank" rel="noreferrer" onClick={closeMenu}>Join µLearn CHN <ArrowUpRight size={16}/></a>
            </div>
          </motion.div>}
        </AnimatePresence>
      </header>
  )
}
function Hero() {
  return (
    <section className="chapter-hero" aria-labelledby="chapter-hero-title">
      <div className="chapter-hero__inner">
        <div className="chapter-hero__copy">
          <p className="chapter-hero__kicker">μLearn CHN <span aria-hidden="true">/</span> Chengannur</p>
          <h1 id="chapter-hero-title">Build something <span>together.</span></h1>
          <p className="chapter-hero__lead">Workshops, learning circles, and projects run by students at College of Engineering Chengannur.</p>
          <div className="chapter-hero__actions">
            <a className="chapter-hero__join" href={chn.links.discord} target="_blank" rel="noreferrer">
              Join CHN on Discord <ArrowUpRight size={17} aria-hidden="true"/>
            </a>
            <a className="chapter-hero__workshops" href="#events">Explore workshops</a>
          </div>
        </div>
        <div className="chapter-hero__art" aria-hidden="true">
          <img src="/chn-media/hero-purple-mu.webp" alt="" width={860} height={860} fetchPriority="high" decoding="async" draggable={false}/>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="chn-story" aria-labelledby="chn-story-title">
      <div className="chn-story__photo">
        <img
          src={chn.gallery[0]}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          alt="Students outside College of Engineering Chengannur holding the Exodia letters."
        />
      </div>

      <div className="chn-story__body">
        <div>
          <p className="chn-story__eyebrow">About the campus chapter</p>
          <h2 id="chn-story-title">
            <em>This is</em> <span><span className="chn-story__mu">μ</span>Learn CHN.</span>
          </h2>
        </div>

        <div className="chn-story__intro">
          <p>
            We’re a student-led community at College of Engineering Chengannur.
            Join a workshop, practise with an interest group, or find people to build a project with.
          </p>
          <a href="#learning" className="chn-story__button">
            Explore interest groups <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="chn-story__credit">
          <span><strong>Exodia</strong> · From the CHN photo archive</span>
          <a href="#gallery">View gallery <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}


const circleNotes = ['Prompt, test, compare', 'Sketch, prototype, review', 'Learn security fundamentals', 'Build, test, iterate', 'Define the problem']

function CircleSketch({ index }: { index: number }) {
  const sketches = [
    <><circle cx="165" cy="69" r="22"/><circle cx="300" cy="48" r="15"/><circle cx="300" cy="95" r="15"/><path d="M187 68h39l33-20h26m-59 20 33 27h26"/></>,
    <><path d="M129 34h129v77H129z" fill="#3e2b56" transform="rotate(-7 190 72)"/><rect x="170" y="24" width="156" height="96" rx="6" fill="#36244d"/><path d="M170 41h156m-114 0v79m-30-68h16m-16 11h16m-16 11h16"/><rect x="224" y="53" width="88" height="34" rx="2" fill="#4a3661"/><path d="m225 85 26-19 16 10 15-9 29 19m-88 12h72m-72 9h46"/><circle cx="182" cy="33" r="1" /><circle cx="188" cy="33" r="1"/><circle cx="194" cy="33" r="1"/><path d="m322 101 19 10-9 2-3 8z" fill="#d8ed86" stroke="#d8ed86"/></>,
    <><path d="M230 27 281 45v24q-6 35-51 52-45-17-51-52V45z"/><path d="m209 73 15 13 28-29"/><circle cx="230" cy="72" r="61" stroke-dasharray="2 7"/></>,
    <><rect x="139" y="28" width="183" height="89" rx="6"/><path d="M139 47h183m-118 15-15 12 15 12m52-24 15 12-15 12m-18-28-14 32"/></>,
    <><path d="M140 34h180v77H140zM200 34v77m60-77v77M140 63h180m-180 23h180"/><rect x="208" y="69" width="44" height="11" rx="1" fill="#d8ed86" stroke="none"/></>
  ]

  return (
    <svg className="chapter-learning__sketch" viewBox="0 0 475 146" aria-hidden="true">
      <g stroke="#cdb9e4" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {sketches[index]}
      </g>
    </svg>
  )
}

function CircleDiscordLink() {
  return (
    <a className="chapter-learning__join" href={chn.links.discord} target="_blank" rel="noreferrer">
      Ask CHN on Discord <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

function Learning() {
  const [active, setActive] = useState(1)
  const [expanded, setExpanded] = useState(true)
  const number = (index: number) => String(index + 1).padStart(2, '0')

  return (
    <section className="chapter-learning" id="learning" aria-labelledby="chapter-learning-title">
      <div className="chapter-learning__inset">
        <p className="chapter-learning__kicker">
          <span>02</span><span className="chapter-learning__rule" aria-hidden="true" /> μLearn CHN / Learning
        </p>
        <div className="chapter-learning__heading">
          <h2 id="chapter-learning-title">Learning <em>circles</em></h2>
          <p>Pick a skill you want to practise with other students at CHN.</p>
        </div>

        <div className="chapter-learning__directory">
          <div>
            <p className="chapter-learning__label" id="chapter-learning-list-label">Choose a circle</p>

            <div className="chapter-learning__desktop-options" role="group" aria-labelledby="chapter-learning-list-label">
              {interestGroups.map((group, index) => (
                <button
                  className="chapter-learning__option"
                  key={group.short}
                  type="button"
                  aria-pressed={active === index}
                  aria-controls={`chapter-learning-desktop-${group.short}`}
                  onClick={() => { setActive(index); setExpanded(true) }}
                >
                  <span className="chapter-learning__number" aria-hidden="true">{number(index)}</span>
                  <span>{group.name}</span>
                  <ArrowRight className="chapter-learning__arrow" size={17} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="chapter-learning__mobile-options" role="group" aria-labelledby="chapter-learning-list-label">
              {interestGroups.map((group, index) => {
                const isOpen = expanded && active === index
                const optionId = `chapter-learning-mobile-option-${group.short}`
                const detailsId = `chapter-learning-mobile-${group.short}`
                return (
                  <div className="chapter-learning__entry" key={group.short}>
                    <button
                      className="chapter-learning__option"
                      type="button"
                      id={optionId}
                      aria-controls={detailsId}
                      aria-expanded={isOpen}
                      onClick={() => { setExpanded(!isOpen); setActive(index) }}
                    >
                      <span className="chapter-learning__number" aria-hidden="true">{number(index)}</span>
                      <span>{group.name}</span>
                      <span className="chapter-learning__toggle" aria-hidden="true" />
                    </button>
                    <div
                      className="chapter-learning__fold"
                      id={detailsId}
                      role="region"
                      aria-labelledby={optionId}
                      data-open={isOpen}
                      inert={!isOpen}
                    >
                      <div className="chapter-learning__fold-clip">
                        <div className="chapter-learning__fold-body">
                          <p>{group.detail}</p>
                          <CircleSketch index={index} />
                          <CircleDiscordLink />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="chapter-learning__preview">
            <span className="sr-only" aria-live="polite">{interestGroups[active].name}: {interestGroups[active].detail}</span>
            {interestGroups.map((group, index) => (
              <div
                className="chapter-learning__preview-layer"
                id={`chapter-learning-desktop-${group.short}`}
                key={group.short}
                data-active={active === index}
                inert={active !== index}
              >
                <p className="chapter-learning__panel-index" aria-hidden="true">Circle {number(index)} / {String(interestGroups.length).padStart(2, '0')}</p>
                <h3>{group.name}</h3>
                <p className="chapter-learning__description">{group.detail}</p>
                <CircleSketch index={index} />
                <div className="chapter-learning__panel-footer">
                  <span>{circleNotes[index]}</span>
                  <CircleDiscordLink />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
function eventOrder(event: ChnEvent) {
  return 100 * months.indexOf(event.month) + (Number.parseInt(event.date, 10) || 0)
}
function displayDate(event: ChnEvent) {
  return [event.date, event.month].filter(Boolean).join(' ')
}

function MediaDialog({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => { if (dialog?.open) dialog.close() }
  }, [])
  const dismiss = () => { ref.current?.close(); onClose() }
  return <dialog className="media-dialog" ref={ref} aria-label={title}
    onCancel={event => {event.preventDefault(); dismiss()}}
    onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
    <div className="media-dialog__inner">
      <button type="button" className="media-close" aria-label="Close preview" onClick={dismiss}><X size={22}/></button>
      {children}
    </div>
  </dialog>
}

// Curate the showcase by visual contrast; the full archive remains chronological.
const recentShowcase = [
  'Build with AI', 'Exodia 3.0', 'Basics of Wireframing', 'Behind the Hack',
  'Notion Flow', 'Intro to IoT Essentials', 'Keyboard Mastery 3.0',
  'From Campus to Career', 'Build with AI: YouTube Summarizer', 'Blind Coding',
  'Website Redesign', 'Build a Struct',
]

function useOnScreen(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return visible
}

function EventSpotlight({ events, selected, onSelect, onOpen, detailsOpen }: {
  events: ChnEvent[]; detailsOpen: boolean; selected: number; onSelect: (n: number) => void; onOpen: (event: ChnEvent, trigger: HTMLButtonElement) => void
}) {
  const touchStart = useRef<number | null>(null)
  const spotlight = useRef<HTMLDivElement>(null)
  const visible = useOnScreen(spotlight)
  const reduced = useReducedMotion()
  const [interacted, setInteracted] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const current = events[selected]
  const playing = !reduced && !interacted && !hover && !focus && !detailsOpen && events.length > 1 && visible
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      if (!document.hidden) onSelect((selected + 1) % events.length)
    }, 1700)
    return () => window.clearInterval(timer)
  }, [playing, selected, events.length, onSelect])
  const shift = (direction: number) => {setInteracted(true); onSelect((selected + direction + events.length) % events.length)}
  const open = (event: ChnEvent, button: HTMLButtonElement) => {setInteracted(true); onOpen(event,button)}
  const selection = events.map((event,i)=>{
    let offset=(i-selected+events.length)%events.length
    if(offset>events.length/2) offset-=events.length
    return {event,i,offset}
  }).filter(item=>Math.abs(item.offset)<=2)
  return <div className="event-spotlight" ref={spotlight} role="region" aria-label="Event spotlight"
    onFocus={()=>setFocus(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}} onKeyDown={e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
  }}>
    <div className={`spotlight-stage${events.length===1?' spotlight-stage--single':''}`}
      onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)}
      onTouchStart={e=>{touchStart.current=e.touches[0]?.clientX??null}}
      onTouchEnd={e=>{const start=touchStart.current;touchStart.current=null;if(start!==null&&Math.abs(start-e.changedTouches[0].clientX)>32)shift(start>e.changedTouches[0].clientX?1:-1)}}>
      {selection.map(({event,i,offset})=><button type="button" key={event.image} className="spotlight-poster"
        data-offset={offset} aria-label={offset===0?`View event details: ${event.title}`:`Show event: ${event.title}`} aria-current={offset===0?'true':undefined}
        onClick={e=>{if(offset===0)open(event,e.currentTarget);else{setInteracted(true);onSelect(i)}}}>
        <img src={event.image} alt="" loading="lazy" decoding="async"/>
        <span>{event.title}</span>
      </button>)}
    </div>
    <div className="spotlight-current">
      <div className="spotlight-summary" aria-live={playing ? 'off' : 'polite'}>
        <p>{displayDate(current)}</p><h3>{current.title}</h3><p>{current.description}</p>
      </div>
      <div className="spotlight-actions">
        <button type="button" className="spotlight-details" onClick={e=>open(current,e.currentTarget)}>
          Event details <ArrowUpRight size={16} aria-hidden="true"/>
        </button>
        {events.length > 1 && <div className="spotlight-steppers" role="group" aria-label="Browse event posters">
          <button className="spotlight-arrow" type="button" aria-label="Previous event" onClick={()=>shift(-1)}><ChevronLeft size={20} aria-hidden="true"/></button>
          <button className="spotlight-arrow" type="button" aria-label="Next event" onClick={()=>shift(1)}><ChevronRight size={20} aria-hidden="true"/></button>
        </div>}
      </div>
    </div>
  </div>
}

function Events() {
  const [activeYear, setActiveYear] = useState<keyof typeof chn.events>(years[0])
  const [showArchive, setShowArchive] = useState(false)
  const [selected, setSelected] = useState(0)
  const [event, setEvent] = useState<ChnEvent | null>(null)
  const launch = useRef<HTMLButtonElement | null>(null)
  const events = [...chn.events[activeYear]].sort((a, b) => eventOrder(b) - eventOrder(a))
  const spotlightEvents = activeYear === '2025–26' ? [...events].sort((a,b)=>recentShowcase.indexOf(a.title)-recentShowcase.indexOf(b.title)) : events
  const close = () => { setEvent(null); launch.current?.focus() }
  return <section className="events-section section-pad" id="events">
    <div className="events-heading events-heading--editorial">
      <div><div className="section-index"><span>03</span><i/> THINGS WE’VE MADE HAPPEN</div><h2>Workshops and events.</h2></div>
      <div className="archive-bar archive-bar--editorial"><div className="archive-label">ACADEMIC YEAR</div><div className="year-tabs" role="group" aria-label="Event archive year">{years.map(year => <button key={year} type="button" aria-pressed={activeYear === year} className={activeYear === year ? 'active' : ''} onClick={() => {setActiveYear(year);setSelected(0);setShowArchive(false)}}>{year}</button>)}</div></div>
    </div>
    <EventSpotlight key={activeYear} events={spotlightEvents} detailsOpen={!!event} selected={selected} onSelect={setSelected} onOpen={(item, trigger)=>{launch.current=trigger;setEvent(item)}}/>
    <div className="event-grid" id="event-results" hidden={!showArchive}>{showArchive && events.map(item => <article className="event-card" key={item.image}>
      <div className="event-image"><img src={chnImage(item.image, 720)} srcSet={chnImageSet(item.image, [360, 540, 720])} sizes="(max-width: 640px) 86vw, 370px" alt="" loading="lazy" decoding="async"/><span className="event-date">{displayDate(item)}</span></div>
      <div className="event-info"><h3>{item.title}</h3><p>{item.description}</p><button type="button" className="details-button" onClick={e => {launch.current=e.currentTarget;setEvent(item)}} aria-label={`View event details: ${item.title}`}>View details <ArrowUpRight size={15}/></button></div>
    </article>)}</div>
    <div className="events-bottom">{events.length > 1 && <button className="archive-toggle" type="button" aria-expanded={showArchive} aria-controls="event-results" onClick={() => setShowArchive(open=>!open)}>{showArchive ? 'Show fewer events' : `View full ${activeYear} archive`} <ArrowRight size={17}/></button>}
      <a href={chn.links.instagram} target="_blank" rel="noreferrer" className="arrow-link">Follow CHN on Instagram <ArrowUpRight size={16}/></a>
    </div>
    {event && <MediaDialog title={event.title} onClose={close}><div className="event-dialog">
      <img src={chnImage(event.image, 900)} alt={`${event.title} event poster`}/>
      <div><p className="dialog-kicker">{activeYear} archive · {displayDate(event)}</p><h3>{event.title}</h3><p>{event.description}</p></div>
    </div></MediaDialog>}
  </section>
}

const galleryCaptions = ['CHN community group photo', 'Students at a campus workshop', 'Inside a CHN workshop', 'Intro to Figma', 'Learning together in the lab', 'Hands-on learning at CHN', 'Salt Mango Tree session poster']
const galleryOrder = [0, 3, 4, 1, 5, 2, 6]
const galleryPhotos = galleryOrder.map(index => ({image: chn.gallery[index], caption: galleryCaptions[index]}))

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const [pressedPhoto, setPressedPhoto] = useState<number | null>(null)
  const rail = useRef<HTMLDivElement>(null)
  const firstCopy = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const onScreen = useOnScreen(rail)
  const [paused, setPaused] = useState(false)
  const held = useRef(false)
  const resumeAfter = useRef(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    const el=rail.current
    const duplicate=firstCopy.current
    if(!el||!duplicate||!onScreen||reduced||paused||hovered||focused||active!==null)return
    let frame=0, last=0, position=el.scrollLeft, lastScroll=position
    const tick=(time:number)=>{
      const scroll = el.scrollLeft
      // Wait for touch momentum, a trackpad gesture, or a manual scroll to settle.
      if (scroll !== lastScroll) resumeAfter.current = time + 240
      if(last&&!held.current&&time>=resumeAfter.current&&!document.hidden){
        const end=duplicate.offsetLeft
        position += Math.min(time-last,40)*.035
        if(end>0&&position>=end)position%=end
        el.scrollLeft=position
      } else position=scroll
      lastScroll=el.scrollLeft
      last=time
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[active,focused,hovered,onScreen,paused,reduced])
  const launch = useRef<HTMLButtonElement | null>(null)
  const count = galleryPhotos.length
  const shift = (direction: number) => {
    resumeAfter.current = performance.now() + 400
    const el = rail.current
    if (el) el.scrollBy({left: direction * Math.min(el.clientWidth*.82, 450), behavior: reduced ? 'instant' : 'smooth'})
  }
  const step = (direction: number) => setActive(prev => prev === null ? null : (prev + direction + count) % count)
  const close = () => {setActive(null); launch.current?.focus({preventScroll:true})}
  useEffect(() => {
    if (active === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1) }
    }
    window.addEventListener('keydown',handleKey)
    return () => window.removeEventListener('keydown',handleKey)
  }, [active, count])
  return <section className="gallery-section" id="gallery">
    <div className="gallery-heading gallery-heading--editorial section-pad">
      <div><div className="section-index"><span>04</span><i/> MOMENTS FROM CHN</div><h2>Made of people.<br/><em>Remembered together.</em></h2></div>
      <div className="gallery-controls gallery-strip-controls"><div>
        {!reduced&&<button type="button" aria-label={paused?'Play photo strip':'Pause photo strip'} onClick={()=>setPaused(value=>!value)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>}
        <button type="button" aria-label="Scroll gallery left" onClick={() => shift(-1)}><ChevronLeft size={21}/></button>
        <button type="button" aria-label="Scroll gallery right" onClick={() => shift(1)}><ChevronRight size={21}/></button>
      </div></div>
    </div>
    <div className="gallery-rail gallery-strip" ref={rail}
      onPointerEnter={e=>{if(e.pointerType==='mouse')setHovered(true)}} onPointerLeave={()=>setHovered(false)}
      onPointerDown={()=>setFocused(false)}
      onTouchStart={()=>{held.current=true}}
      onTouchEnd={e=>{held.current=e.touches.length>0;resumeAfter.current=performance.now()+240}}
      onTouchCancel={e=>{held.current=e.touches.length>0;resumeAfter.current=performance.now()+240}}
      onWheel={e=>{if(e.deltaX||e.shiftKey)resumeAfter.current=performance.now()+240}}
      onFocus={e=>setFocused(e.target.matches(':focus-visible'))}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
      {[...galleryPhotos,...galleryPhotos].map(({image,caption},index) => {
        const i=index%count, duplicate=index>=count
        return <button type="button" className={`gallery-tile gallery-tile--${i%2===0?'wide':'narrow'}`} key={index} ref={index===count?firstCopy:undefined}
          data-pressed={pressedPhoto === index || undefined}
          onPointerDown={e => { if (e.pointerType === 'touch' && !reduced) setPressedPhoto(index) }}
          onPointerUp={() => setPressedPhoto(null)}
          onPointerCancel={() => setPressedPhoto(null)}
          tabIndex={duplicate?-1:undefined} aria-hidden={duplicate?true:undefined}
          onClick={e=>{launch.current=e.currentTarget;setActive(i)}} aria-label={`Open photo: ${caption}`}>
          <img src={image} alt="" loading={duplicate?'lazy':'eager'} decoding="async"/>
          <span>{caption} <ArrowUpRight size={16}/></span>
        </button>
      })}
    </div>
    <div className="section-pad gallery-strip-note"><span>From the CHN photo archive</span><a className="arrow-link" href={chn.links.instagram} target="_blank" rel="noreferrer">More on Instagram <ArrowUpRight size={15}/></a></div>
    {active !== null && <MediaDialog title="CHN photo gallery" onClose={close}>
      <div className="gallery-dialog"><img src={chnImage(galleryPhotos[active].image, 1240)} alt={galleryPhotos[active].caption}/><div className="gallery-dialog__footer"><p aria-live="polite">{active + 1} / {count} · {galleryPhotos[active].caption}</p><div className="gallery-controls"><div><button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft size={21}/></button><button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight size={21}/></button></div></div></div></div>
    </MediaDialog>}
  </section>
}

const teamGroups = [
  { title: 'Chapter leadership', people: chn.team.filter(person => /^(Lead Enabler|Campus Lead|Campus Co-Lead)$/.test(person.role)) },
  { title: 'Core team', people: chn.team.filter(person => !/^(Lead Enabler|Campus Lead|Campus Co-Lead|IG Lead)/.test(person.role)) },
  { title: 'Interest group leads', people: chn.team.filter(person => person.role.startsWith('IG Lead')) },
]

function Team() {
  const [person, setPerson] = useState<ChnPerson | null>(null)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const launch = useRef<HTMLButtonElement | null>(null)
  const close = () => {setPerson(null); launch.current?.focus({preventScroll:true})}
  return <section className="team-section section-pad" id="team">
    <div className="team-heading exe-rope-heading">
      <div><div className="section-index"><span>05</span><i/> THE PEOPLE BEHIND µLEARN</div><h2>Meet the <em>ExeCom.</em></h2></div>
      <div className="team-intro"><p>From the published CHN directory.</p><div className="exe-rope-actions">
        <a className="arrow-link" href={chn.links.discord} target="_blank" rel="noreferrer">Contact the chapter</a>
        {!reduced && <button type="button" className="exe-rope-pause" aria-label={paused ? 'Resume ExeCom slideshow' : 'Pause ExeCom slideshow'} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
        </button>}
      </div></div>
    </div>
    {teamGroups.map((group, i) => <ExeComRope key={group.title} id={`execom-group-${i}`}
      title={group.title} people={group.people} direction={i === 1 ? 'right' : 'left'}
      paused={paused || person !== null} reduced={!!reduced}
      onOpen={(member, trigger) => {launch.current=trigger; setPerson(member)}} />)}
    {person && <MediaDialog title={person.name} onClose={close}><div className="member-dialog">
      <img src={chnImage(person.image, 640)} alt={person.name}/>
      <div><p className="dialog-kicker">CHN / Published directory</p><h3>{person.name}</h3><p>{person.role}</p><a href={chn.links.discord} target="_blank" rel="noreferrer" className="arrow-link">Contact the chapter <ArrowUpRight size={16}/></a></div>
    </div></MediaDialog>}
  </section>
}

function Footer() {
  return <footer className="chapter-footer" id="contact" aria-labelledby="footer-heading">
    <div className="chapter-footer__inner">
      <div className="chapter-footer__brand">
        <a href="#home" aria-label="µLearn CHN home"><span className="chapter-footer__brand-mu">µ</span>Learn CHN</a><span>{chn.college}</span>
      </div>
      <div className="chapter-footer__grid">
        <div className="chapter-footer__intro">
          <h2 id="footer-heading">See you at CHN.</h2>
          <p>The µLearn chapter at College of Engineering Chengannur.</p>
          <a className="chapter-footer__join" href={chn.links.discord} target="_blank" rel="noreferrer">Join CHN on Discord <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <nav className="chapter-footer__links" aria-label="Explore CHN">
          <h3>Explore</h3>
          <ul><li><a href="#events">Workshops</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#team">ExeCom</a></li></ul>
        </nav>
        <nav className="chapter-footer__links" aria-label="Connect with CHN">
          <h3>Connect</h3>
          <ul><li><a href={chn.links.instagram} target="_blank" rel="noreferrer">Instagram</a></li><li><a href={chn.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href={chn.links.email}>Email</a></li></ul>
        </nav>
      </div>
      <div className="chapter-footer__utility">
        <span>{chn.college}</span><a href="#home">Back to top <ArrowUp size={15} aria-hidden="true"/></a>
      </div>
    </div>
    <div className="chapter-footer__scene" aria-hidden="true">
      <div className="chapter-footer__hills"/>
      <div className="chapter-footer__wordmark">µLearn CHN</div>
      <div className="chapter-footer__ridge"/>
    </div>
  </footer>
}

function ChapterMain() {
  const heroLayer = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const layer = heroLayer.current
    if (!layer) return
    const measure = () => layer.style.setProperty('--chapter-hero-layer-height', `${layer.getBoundingClientRect().height}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(layer, { box: 'border-box' })
    return () => observer.disconnect()
  }, [])

  return <main className="chapter-opening" id="home">
    <div className="chapter-opening__hero" ref={heroLayer}><Hero/></div>
    <div className="chapter-opening__content">
      <About/>
      <Learning/>
      <Events/>
      <Gallery/>
      <Team/>
    </div>
  </main>
}

export default function App() {
  return <div className="site-shell"><Header/><ChapterMain/><Footer/></div>
}
