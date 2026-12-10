import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { chapter } from '@/config/content'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isExploreOpen, setIsExploreOpen] = useState(false)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY
          setIsScrolled(y > 30)
          ticking = false
        })
        ticking = true
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault()
    setIsExploreOpen(false)
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
      setTimeout(() => {
        scrollTo(href)
      }, 150)
    } else {
      scrollTo(href)
    }
  }

  const navItems = [
    { label: 'Explore', href: '#about', hasDropdown: true },
    { label: 'Events', href: '#events' },
    { label: 'Communities', href: '#circles' },
    { label: 'Resources', href: '#pillars' },
    { label: 'About', href: '#about' },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none pt-4 sm:pt-6 px-6 sm:px-10 lg:px-16 transition-all duration-300">
      <div
        className={`pointer-events-auto relative w-full max-w-[1672px] mx-auto flex items-center justify-between transition-all duration-400 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full px-6 py-3'
            : 'px-2 py-2'
        }`}
      >
        {/* ── Left: µLearn Brand Logo ─────────────────────────── */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="flex items-center gap-0.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg select-none"
          aria-label="µLearn Home"
        >
          <span className="font-sans font-bold text-3xl sm:text-[34px] tracking-tight text-[#1661E0] transition-transform duration-200 group-hover:scale-105">
            µ
          </span>
          <span className="font-sans font-bold text-2xl sm:text-[28px] tracking-tight text-[#0A0E1A] -ml-0.5">
            Learn
          </span>
        </a>

        {/* ── Center: Desktop Navigation Links ──────────────────── */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-10">
          {navItems.map((item) => (
            <div key={item.label} className="relative">
              {item.hasDropdown ? (
                <div
                  className="relative"
                  onMouseEnter={() => setIsExploreOpen(true)}
                  onMouseLeave={() => setIsExploreOpen(false)}
                >
                  <button
                    type="button"
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center gap-1.5 text-sm lg:text-[15px] font-medium text-slate-700 hover:text-[#0A0E1A] transition-colors py-1 cursor-pointer focus:outline-none"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                        isExploreOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isExploreOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 py-2 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/80 z-50"
                      >
                        <a
                          href="#circles"
                          onClick={(e) => handleNavClick(e, '#circles')}
                          className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        >
                          Learning Circles
                        </a>
                        <a
                          href="#karma"
                          onClick={(e) => handleNavClick(e, '#karma')}
                          className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        >
                          Karma Points
                        </a>
                        <a
                          href="#moments"
                          onClick={(e) => handleNavClick(e, '#moments')}
                          className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                        >
                          Community Moments
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm lg:text-[15px] font-medium text-slate-700 hover:text-[#0A0E1A] transition-colors py-1 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1661E0] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200 rounded-full" />
                </a>
              )}
            </div>
          ))}
        </nav>

        {/* ── Right: Join Us Button + Mobile Toggle ───────────────── */}
        <div className="flex items-center gap-3">
          <a
            href={chapter.joinUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0A0E1A] hover:bg-black text-white px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer select-none"
          >
            <span>Join Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2.5 rounded-full bg-slate-900 text-white hover:bg-black transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-x-4 top-20 bg-white/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-slate-200/80 z-50 flex flex-col gap-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-4 py-3 rounded-2xl text-base font-medium text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <a
                href={chapter.joinUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#0A0E1A] text-white py-3.5 text-base font-medium"
              >
                <span>Join Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
