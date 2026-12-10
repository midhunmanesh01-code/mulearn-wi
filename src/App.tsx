import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, ArrowUp, BookOpen, ChevronLeft, ChevronRight,
  Code2, Menu, Network, Pause, Play, Shield, Sparkles, X,
} from 'lucide-react'
import { chn, chnImage, chnImageSet, type ChnEvent } from '@/config/chn'

const years = Object.keys(chn.events) as (keyof typeof chn.events)[]

const interestGroups = [
  { name: 'Artificial intelligence', short: 'AI', detail: 'Build with models and learn how to evaluate what they produce.', icon: Network },
  { name: 'UI / UX', short: 'DESIGN', detail: 'Practise wireframing, prototyping, and giving design feedback.', icon: BookOpen },
  { name: 'Cybersecurity', short: 'SECURITY', detail: 'Explore security fundamentals and safe hands-on practice.', icon: Shield },
  { name: 'Web development', short: 'WEB', detail: 'Build for the web and get feedback on real projects.', icon: Code2 },
  { name: 'Entrepreneurship', short: 'STARTUPS', detail: 'Develop ideas and practise explaining the problem they solve.', icon: Sparkles },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(() => window.scrollY > 88)
  const [activeHref, setActiveHref] = useState(() => window.location.hash || '#home')
  const reduceMotion = useReducedMotion()
  const nav = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#learning', label: 'Learning' },
    { href: '#events', label: 'Events' },
    { href: '#team', label: 'Our team' },
  ]

  useEffect(() => {
    const updateCompact = () => setCompact(wasCompact => window.scrollY > (wasCompact ? 56 : 88))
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
    const syncActiveLink = () => setActiveHref(window.location.hash || '#home')
    window.addEventListener('hashchange', syncActiveLink)
    return () => window.removeEventListener('hashchange', syncActiveLink)
  }, [])
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header${compact ? ' site-header--compact' : ''}`}>
        <motion.nav className={`navbar${compact ? ' navbar--compact' : ''}`} aria-label="Main navigation" animate={{ borderRadius: compact ? 14 : 0 }} transition={{ duration: reduceMotion ? 0 : .35, ease: [0.22, 1, 0.36, 1] }}>
          <div className="navbar__row">
            <a className="navbar-brand" href="#home" onClick={closeMenu} aria-label="µLearn CHN home">
              <span className="navbar-brand__symbol">µ</span><span className="navbar-brand__name">Learn</span>
              <span className="navbar-brand__chapter"><b>CHN</b><small>Campus Chapter</small></span>
            </a>
            <div className="navbar__links" aria-label="Primary">
              {nav.map(item => <a className={`navbar-link${activeHref === item.href ? ' navbar-link--active' : ''}`} href={item.href} key={item.href} aria-current={activeHref === item.href ? 'location' : undefined}>{item.label}</a>)}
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
              {nav.map(item => <a className={`mobile-menu__link${activeHref === item.href ? ' mobile-menu__link--active' : ''}`} href={item.href} key={item.href} onClick={closeMenu} aria-current={activeHref === item.href ? 'location' : undefined}>{item.label}<ArrowUpRight size={15}/></a>)}
              <a className="navbar-join mobile-menu__join" href={chn.links.discord} target="_blank" rel="noreferrer" onClick={closeMenu}>Join µLearn CHN <ArrowUpRight size={16}/></a>
            </div>
          </motion.div>}
        </AnimatePresence>
      </header>
      <div className="site-header-spacer" aria-hidden="true" />
    </>
  )
}
function Hero() {
  const reduced = useReducedMotion()
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span/> GTech µLearn · Campus chapter</div>
          <h1>Learn together.<br/><em>Build at Chengannur.</em></h1>
          <p className="hero-lead">A student-led community at College of Engineering Chengannur. Find a workshop, learn with peers, and turn what you learn into something you can share.</p>
          <div className="hero-actions">
            <a className="button button-lime" href={chn.links.discord} target="_blank" rel="noreferrer">Join CHN on Discord <ArrowUpRight size={17}/></a>
            <a className="hero-secondary" href="#events">Explore events <ArrowDownRight size={16}/></a>
          </div>
        </div>
        <motion.div className="hero-showcase" aria-hidden="true" initial={reduced ? false : { y: 12 }} animate={{ y: 0 }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}>
          <span className="hero-showcase__index">FROM THE CHN ARCHIVE</span>
          {['Build a Struct', 'Build with AI', 'Exodia 3.0'].map((title, i) => {
            const poster = chn.events['2025–26'].find(item => item.title === title)!
            return <figure key={title} className={`showcase-poster showcase-poster--${i + 1}`}>
              <img src={chnImage(poster.image, 480)} srcSet={chnImageSet(poster.image, [360,480,720])} sizes="(max-width: 640px) 48vw, 245px" alt="" decoding="async" fetchPriority={i === 1 ? 'high' : undefined}/>
              <figcaption>{title}</figcaption>
            </figure>
          })}
        </motion.div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = chn.statistics.filter(stat => stat.label !== 'Interest groups')
  return <section className="stats-strip" aria-label="Published chapter statistics">
    <div className="stats-inner">
      <p className="stats-asof">Published chapter figures <span>Reference snapshot, not live</span></p>
      {stats.map(stat => <div key={stat.label} className="stat"><span className="stat-value">{stat.value}</span><span className="stat-label">{stat.label}</span></div>)}
    </div>
  </section>
}

function About() {
  return <section className="about-section section-pad" id="about">
    <div className="section-index"><span>01</span><i/> ABOUT µLEARN CHN</div>
    <div className="about-layout">
      <div><h2>What we do<br/><em>at CHN.</em></h2></div>
      <div className="about-copy"><p>We run hands-on workshops and peer-led learning sessions for CEC students. Bring a question, find people learning the same thing, or share a project you’ve built.</p><a href={chn.links.app} target="_blank" rel="noreferrer" className="arrow-link">How µLearn works <ArrowUpRight size={16}/></a></div>
    </div>
    <div className="about-note"><span className="note-label">OUR CAMPUS</span><span>{chn.college}</span><span className="about-note-line"/><span className="note-label">OUR APPROACH</span><span>Peer learning · Mentorship · Hands-on experience</span></div>
  </section>
}

function Learning() {
  return <section className="learning-section" id="learning">
    <div className="learning-inner section-pad">
      <div className="learning-header">
        <div><div className="section-index section-index-light"><span>02</span><i/> FIND YOUR PEOPLE</div><h2>Explore learning<br/><em>circles.</em></h2></div>
        <div className="learning-intro"><p>Learning circles are small groups for practising a skill together. Pick a topic and ask CHN on Discord about the groups currently meeting.</p><a className="arrow-link arrow-link-light" href={chn.links.learningCircles} target="_blank" rel="noreferrer">Browse µLearn circles <ArrowUpRight size={16}/></a></div>
      </div>
      <div className="ig-grid">{interestGroups.map(group => {const Icon = group.icon; return <article key={group.name} className="ig-card"><div className="ig-card-top"><span className="ig-icon"><Icon size={19}/></span><span className="ig-code">{group.short}</span></div><h3>{group.name}</h3><p>{group.detail}</p></article>})}</div>
      <div className="learning-bottom"><a href={chn.links.discord} target="_blank" rel="noreferrer">Ask CHN about interest groups <ArrowRight size={17}/></a></div>
    </div>
  </section>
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
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const current = events[selected]
  const playing = !reduced && !paused && !hover && !focus && !detailsOpen && events.length > 1 && visible
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      if (!document.hidden) onSelect((selected + 1) % events.length)
    }, 5300)
    return () => window.clearInterval(timer)
  }, [playing, selected, events.length, onSelect])
  const shift = (direction: number) => {setPaused(true); onSelect((selected + direction + events.length) % events.length)}
  const open = (event: ChnEvent, button: HTMLButtonElement) => {setPaused(true); onOpen(event,button)}
  const selection = events.map((event,i)=>{
    let offset=(i-selected+events.length)%events.length
    if(offset>events.length/2) offset-=events.length
    return {event,i,offset}
  }).filter(item=>Math.abs(item.offset)<=2)
  return <div className="event-spotlight" ref={spotlight} role="region" aria-label="Event spotlight"
    onFocus={e=>setFocus(!(e.target as HTMLElement).closest('.spotlight-status'))} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}} onKeyDown={e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
  }}>
    <div className={`spotlight-stage${events.length===1?' spotlight-stage--single':''}`}
      onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)}
      onTouchStart={e=>{touchStart.current=e.touches[0]?.clientX??null}}
      onTouchEnd={e=>{const start=touchStart.current;touchStart.current=null;if(start!==null&&Math.abs(start-e.changedTouches[0].clientX)>32)shift(start>e.changedTouches[0].clientX?1:-1)}}>
      {selection.map(({event,i,offset})=><button type="button" key={event.image} className="spotlight-poster"
        data-offset={offset} aria-label={offset===0?`View event details: ${event.title}`:`Show event: ${event.title}`} aria-current={offset===0?'true':undefined}
        onClick={e=>{if(offset===0)open(event,e.currentTarget);else{setPaused(true);onSelect(i)}}}>
        <img src={event.image} alt="" loading="lazy" decoding="async"/>
        <span>{event.title}</span>
      </button>)}
    </div>
    <div className="spotlight-current" aria-live={playing ? 'off' : 'polite'}>
      <p>{displayDate(current)}</p><h3>{current.title}</h3><p>{current.description}</p>
      <button type="button" className="spotlight-details" onClick={e=>open(current,e.currentTarget)}>Event details <ArrowUpRight size={16}/></button>
    </div>
    <div className="spotlight-controls spotlight-status">
      {events.length>1&&!reduced&&<button className="spotlight-arrow" type="button" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(value=>!value)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>}
      <div className="spotlight-progress" role="progressbar" aria-label="Position in event carousel" aria-valuemin={1} aria-valuemax={events.length} aria-valuenow={selected+1}><span style={{width:`${(selected+1)*100/events.length}%`}}/></div>
      <span className="spotlight-position" aria-hidden="true">{String(selected+1).padStart(2,'0')} / {String(events.length).padStart(2,'0')}</span>
      <button className="spotlight-arrow" type="button" aria-label="Previous event" disabled={events.length===1} onClick={()=>shift(-1)}><ChevronLeft size={20}/></button>
      <button className="spotlight-arrow" type="button" aria-label="Next event" disabled={events.length===1} onClick={()=>shift(1)}><ChevronRight size={20}/></button>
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
  const rail = useRef<HTMLDivElement>(null)
  const firstCopy = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const onScreen = useOnScreen(rail)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    const el=rail.current
    const duplicate=firstCopy.current
    if(!el||!duplicate||!onScreen||reduced||paused||held||hovered||focused||active!==null)return
    let frame=0, last=0, position=el.scrollLeft
    const tick=(time:number)=>{
      if(last&&!document.hidden){
        const end=duplicate.offsetLeft
        position += Math.min(time-last,40)*.035
        if(end>0&&position>=end)position%=end
        el.scrollLeft=position
      }
      last=time
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[active,focused,held,hovered,onScreen,paused,reduced])
  const launch = useRef<HTMLButtonElement | null>(null)
  const count = galleryPhotos.length
  const shift = (direction: number) => { const el = rail.current; if (el) {setPaused(true); el.scrollBy({left: direction * Math.min(el.clientWidth*.82, 450), behavior: reduced ? 'auto' : 'smooth'})} }
  const step = (direction: number) => setActive(prev => prev === null ? null : (prev + direction + count) % count)
  const close = () => {setActive(null); launch.current?.focus()}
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
      onTouchStart={()=>setHeld(true)} onTouchEnd={()=>{setPaused(true);setHeld(false)}} onTouchCancel={()=>setHeld(false)}
      onFocus={()=>setFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
      {[...galleryPhotos,...galleryPhotos].map(({image,caption},index) => {
        const i=index%count, duplicate=index>=count
        return <button type="button" className={`gallery-tile gallery-tile--${i%2===0?'wide':'narrow'}`} key={index} ref={index===count?firstCopy:undefined}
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

type ChnPerson = (typeof chn.team)[number]

function Team() {
  const [person, setPerson] = useState<ChnPerson | null>(null)
  const launch = useRef<HTMLButtonElement | null>(null)
  const close = () => {setPerson(null); launch.current?.focus()}
  return <section className="team-section section-pad" id="team">
    <div className="team-heading"><div><div className="section-index"><span>05</span><i/> THE PEOPLE BEHIND µLEARN</div><h2>Meet the <em>ExeCom.</em></h2></div><div className="team-intro"><p>Roster from the published chapter directory. For current role holders, check with CHN on Discord.</p><a className="arrow-link" href={chn.links.discord} target="_blank" rel="noreferrer">Contact the chapter <ArrowUpRight size={16}/></a></div></div>
    {teamGroups.map((group, i) => <div className="team-group" key={group.title}>
      <h3>{group.title} <span>{String(group.people.length).padStart(2,'0')}</span></h3>
      {i === 0 ? <p className="team-browse-note">Tap a badge to open the profile.</p> : null}
      <ul className={`team-grid badge-rail badge-rail--${i + 1}`}>
        {group.people.map((member,j) => <li key={member.name} className="person-badge">
          <button type="button" className="member-badge-card" aria-label={`View profile: ${member.name}`} onClick={e=>{launch.current=e.currentTarget; setPerson(member)}}>
            <span className="member-badge-id"><span>µLearn CHN</span><span>{String(j+1).padStart(2,'0')}</span></span>
            <span className="member-badge-photo"><img src={chnImage(member.image, 480)} srcSet={chnImageSet(member.image, [160,320,480])} sizes="(max-width: 640px) 37vw, 205px" alt="" loading="lazy" decoding="async"/></span>
            <span className="member-badge-meta"><strong>{member.name}</strong><small>{member.role}</small></span>
            <span className="member-badge-end"><span>CHN / ExeCom</span><ArrowUpRight size={16}/></span>
          </button>
        </li>)}
      </ul>
    </div>)}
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
        <a href="#home" aria-label="µLearn CHN home">µLearn CHN</a><span>{chn.college}</span>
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

export default function App() {
  return <div className="site-shell"><Header/><main><Hero/><Stats/><About/><Learning/><Events/><Gallery/><Team/></main><Footer/></div>
}
