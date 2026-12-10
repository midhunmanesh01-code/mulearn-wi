import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, ArrowUp, BookOpen, ChevronDown,
  Code2, ExternalLink, Menu, Network, Shield, X,
} from 'lucide-react'
import { chn, chnImage, chnImageSet, type ChnEvent } from '@/config/chn'

const years = Object.keys(chn.events) as (keyof typeof chn.events)[]

const interestGroups = [
  { name: 'Artificial intelligence', short: 'AI', lead: 'Adhi Narayan', icon: Network },
  { name: 'UI / UX', short: 'DESIGN', lead: 'Al Ameen', icon: BookOpen },
  { name: 'Cybersecurity', short: 'SECURITY', lead: 'Amal S', icon: Shield },
  { name: 'Web development', short: 'WEB', lead: 'Abhiram J', icon: Code2 },
]

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  )
}

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`wordmark${inverse ? ' wordmark-inverse' : ''}`} href="#home" aria-label="µLearn CHN home">
      <span className="wordmark-symbol">µ</span><span>learn</span>
      <span className="wordmark-campus">CHN</span>
    </a>
  )
}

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
  const heroImages = [chn.gallery[0], chn.gallery[1], chn.gallery[2]]
  return (
    <section className="hero" id="home">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true"/><div className="hero-orbit hero-orbit-two" aria-hidden="true"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.div className="hero-eyebrow" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}><span/> A campus community powered by GTech</motion.div>
          <motion.h1 initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .72, delay: .08, ease: [0.22, 1, 0.36, 1] }}>Welcome to<br/>the <em>µverse.</em></motion.h1>
          <motion.p className="hero-lead" initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .62, delay: .19 }}>A place to explore new ideas, develop skills, and collaborate on projects — together.</motion.p>
          <motion.div className="hero-actions" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .58, delay: .29 }}>
            <a className="button button-lime" href={chn.links.discord} target="_blank" rel="noreferrer">Join the community <ArrowUpRight size={17}/></a>
            <a className="hero-secondary" href="#about">Get to know us <ArrowDownRight size={16}/></a>
          </motion.div>
          <motion.div className="hero-proof" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65, duration: .7 }}><div className="proof-avatars">{heroImages.map((image, i) => <img key={image} src={chnImage(image, 64)} alt="µLearn CHN community" loading="lazy" decoding="async" style={{ zIndex: 3 - i }} />)}</div><span><strong>1,090</strong> students enrolled</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={reduced ? false : { opacity: 0, scale: .96, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9, delay: .12, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-photo hero-photo-main"><img src={chnImage(chn.gallery[0], 960)} srcSet={chnImageSet(chn.gallery[0], [480, 720, 960, 1280])} sizes="(max-width: 640px) 72vw, (max-width: 930px) 50vw, 500px" alt="Students gathered at a µLearn CHN community event" fetchPriority="high" decoding="async"/><span className="photo-stamp">CHN<br/>2026</span></div>
          <div className="hero-photo hero-photo-small"><img src={chnImage(chn.gallery[1], 420)} srcSet={chnImageSet(chn.gallery[1], [240, 420, 640])} sizes="(max-width: 640px) 32vw, 220px" alt="A moment from the µLearn CHN community" loading="lazy" decoding="async"/></div>
          <div className="hero-caption"><span className="caption-mark">µ</span><span>Learn by doing.<br/><b>Grow by sharing.</b></span></div>
          <div className="hero-art-note"><span className="note-line"/> LEARN · COLLABORATE · BUILD</div>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>01 / 05</span><span className="hero-bottom-line"/><span>SCROLL TO EXPLORE <ArrowDownRight size={12}/></span></div>
    </section>
  )
}

function Stats() {
  return <section className="stats-strip" aria-label="µLearn CHN statistics"><div className="stats-inner">{chn.statistics.map((stat, i) => <Reveal key={stat.label} delay={i * .06} className="stat"><span className="stat-value">{stat.value}</span><span className="stat-label">{stat.label}</span></Reveal>)}</div></section>
}

function About() {
  return <section className="about-section section-pad" id="about">
    <Reveal className="section-index"><span>01</span><i/> ABOUT µLEARN CHN</Reveal>
    <div className="about-layout">
      <Reveal><h2>Mutual learning.<br/><em>Real momentum.</em></h2></Reveal>
      <Reveal className="about-copy" delay={.08}><p>{chn.about}</p><a href={chn.links.app} target="_blank" rel="noreferrer" className="arrow-link">Explore µLearn <ArrowUpRight size={16}/></a></Reveal>
    </div>
    <div className="about-note"><span className="note-label">OUR CAMPUS</span><span>{chn.college}</span><span className="about-note-line"/><span className="note-label">OUR APPROACH</span><span>Peer learning · Mentorship · Hands-on experience</span></div>
  </section>
}

function Learning() {
  return <section className="learning-section" id="learning">
    <div className="learning-inner section-pad">
      <div className="learning-header"><Reveal><div className="section-index section-index-light"><span>02</span><i/> FIND YOUR PEOPLE</div><h2>Explore learning<br/><em>circles.</em></h2></Reveal><Reveal className="learning-intro" delay={.07}><p>An informal mechanism for bringing together learners who are interested in the same topic, across different fields and disciplines.</p><a className="arrow-link arrow-link-light" href={chn.links.learningCircles} target="_blank" rel="noreferrer">Create or join a circle <ArrowUpRight size={16}/></a></Reveal></div>
      <div className="ig-grid">{interestGroups.map((group, i) => { const Icon = group.icon; return <Reveal key={group.name} delay={i * .06} className="ig-card"><div className="ig-card-top"><span className="ig-icon"><Icon size={19}/></span><span className="ig-code">{group.short}</span></div><h3>{group.name}</h3><div className="ig-bottom"><span>IG Lead</span><b>{group.lead}</b><ArrowUpRight size={15}/></div></Reveal> })}</div>
      <div className="learning-bottom"><span>Curiosity is the starting point.</span><a href={chn.links.app} target="_blank" rel="noreferrer">Explore the µLearn platform <ArrowRight size={15}/></a></div>
    </div>
  </section>
}

function Events() {
  const [activeYear, setActiveYear] = useState<keyof typeof chn.events>('2025–26')
  const events: ChnEvent[] = chn.events[activeYear]
  return <section className="events-section section-pad" id="events">
    <div className="events-heading"><Reveal><div className="section-index"><span>03</span><i/> THINGS WE’VE MADE HAPPEN</div><h2>Our event<br/><em>journey.</em></h2></Reveal><Reveal className="events-aside" delay={.08}><p>Workshops, sprints, and campus-wide gatherings. Browse moments from the CHN community’s past years.</p><a href={chn.links.instagram} target="_blank" rel="noreferrer" className="arrow-link">Follow for new events <ArrowUpRight size={16}/></a></Reveal></div>
    <div className="archive-bar"><div className="archive-label">EVENT ARCHIVE <ChevronDown size={14}/></div><div className="year-tabs" role="tablist" aria-label="Event archive year">{years.map(year => <button key={year} type="button" role="tab" aria-selected={activeYear === year} className={activeYear === year ? 'active' : ''} onClick={() => setActiveYear(year)}>{year}</button>)}</div><span className="archive-count">{events.length.toString().padStart(2, '0')} EVENTS</span></div>
    <motion.div className="event-grid" layout>{events.map((event, i) => <EventCard key={`${activeYear}-${event.title}`} event={event} index={i}/>)}</motion.div>
  </section>
}

function EventCard({ event, index }: { event: ChnEvent; index: number }) {
  return <motion.article className="event-card" layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .38, delay: index * .035 }}>
    <div className="event-image"><img src={chnImage(event.image, 720)} srcSet={chnImageSet(event.image, [360, 540, 720])} sizes="(max-width: 640px) 48vw, (max-width: 930px) 46vw, 370px" alt={`${event.title} event poster`} loading="lazy" decoding="async"/><span className="event-date"><b>{event.date}</b><small>{event.month}</small></span><span className="event-open"><ArrowUpRight size={17}/></span></div>
    <div className="event-info"><h3>{event.title}</h3><p>{event.description}</p></div>
  </motion.article>
}

function Gallery() {
  return <section className="gallery-section" id="gallery">
    <div className="gallery-heading section-pad"><Reveal><div className="section-index"><span>04</span><i/> MOMENTS FROM CHN</div><h2>Made of people.<br/><em>Remembered together.</em></h2></Reveal><Reveal className="gallery-aside" delay={.08}><p>Snapshots from the workshops, events, and small moments that make up this community.</p><a href={chn.links.instagram} target="_blank" rel="noreferrer" className="arrow-link">See more on Instagram <ArrowUpRight size={16}/></a></Reveal></div>
    <div className="gallery-marquee" aria-label="Photos from µLearn CHN events"><div className="gallery-track">{[...chn.gallery, ...chn.gallery].map((image, i) => <figure key={`${image}-${i}`}><img src={chnImage(image, 720)} srcSet={chnImageSet(image, [360, 540, 720])} sizes="(max-width: 640px) 216px, 335px" alt={`µLearn CHN community moment ${i % chn.gallery.length + 1}`} loading="lazy" decoding="async"/></figure>)}</div></div>
  </section>
}

function Team() {
  return <section className="team-section section-pad" id="team">
    <div className="team-heading"><Reveal><div className="section-index"><span>05</span><i/> THE PEOPLE BEHIND µLEARN</div><h2>Our <em>team.</em></h2></Reveal><Reveal className="team-intro" delay={.07}><p>A student-led community supported by a team that keeps the learning, events, and conversations moving.</p><span>{chn.team.length.toString().padStart(2, '0')} PEOPLE · CHN</span></Reveal></div>
    <div className="team-grid">{chn.team.map((person, i) => <Reveal key={person.name} delay={(i % 5) * .035} className="person-card"><div className="person-photo"><img src={chnImage(person.image, 160)} srcSet={chnImageSet(person.image, [80, 120, 160])} sizes="43px" alt={person.name} loading="lazy" decoding="async"/></div><div className="person-meta"><b>{person.name}</b><span>{person.role}</span></div><ArrowUpRight className="person-arrow" size={14}/></Reveal>)}</div>
  </section>
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="contact-inner section-pad">
    <Reveal className="section-index section-index-light"><span>06</span><i/> STAY CLOSE TO THE COMMUNITY</Reveal>
    <div className="contact-layout"><Reveal><h2>Keep learning<br/><em>with us.</em></h2></Reveal><Reveal className="contact-copy" delay={.07}><p>Join the CHN Discord for campus updates, resources, networking, and community activities.</p><a href={chn.links.discord} target="_blank" rel="noreferrer" className="button button-lime">Join µLearn CHN on Discord <ArrowUpRight size={17}/></a></Reveal></div>
    <div className="contact-links"><span>CONNECT WITH US</span><a href={chn.links.instagram} target="_blank" rel="noreferrer"><span className="social-badge">ig</span> Instagram <ArrowUpRight size={14}/></a><a href={chn.links.linkedin} target="_blank" rel="noreferrer"><span className="social-badge">in</span> LinkedIn <ArrowUpRight size={14}/></a><a href={chn.links.email}><span className="at-icon">@</span> Email <ArrowUpRight size={14}/></a></div>
  </div></section>
}

function Footer() {
  return <footer className="footer"><div className="footer-main"><Wordmark/><span>{chn.college}</span><a href="#home" className="back-to-top">Back to top <ArrowUp size={14}/></a></div><div className="footer-bottom"><span>GTech µLearn CHN</span><span>Learning grows when it’s shared.</span><a href={chn.links.app} target="_blank" rel="noreferrer">µLearn platform <ExternalLink size={12}/></a></div></footer>
}

export default function App() {
  return <div className="site-shell"><Header/><main><Hero/><Stats/><About/><Learning/><Events/><Gallery/><Team/><Contact/></main><Footer/></div>
}
