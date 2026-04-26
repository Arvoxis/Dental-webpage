import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ToothIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3C6 3 3 5 3 8C3 10 3.5 12 4 14C4.5 16 5 20 6 21C6.5 22 7.5 22 8 21C8.5 20 8.5 18 9 17C9.5 16 10.5 16 11 16C11.5 16 12.5 16 13 17C13.5 18 13.5 20 14 21C14.5 22 15.5 22 16 21C17 20 17.5 16 18 14C18.5 12 19 10 19 8C19 5 16 3 14 3C12.5 3 11.5 4 11 4C10.5 4 9.5 3 8 3Z" stroke="#1B4F8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      // Track active section
      const ids = navLinks.map(l => l.href.slice(1))
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 100) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.93)' : 'transparent',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(168,200,232,0.30)' : 'none',
          height: 'var(--navbar-h)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-2">
            <ToothIcon />
            <span className="font-cormorant text-lg font-semibold tracking-wide"
              style={{ color: 'var(--blue-dark)' }}>
              Dr. Ishika Sinha
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNav(e, link.href)}
                  className="font-dm text-sm font-[400] transition-colors duration-200 relative group pb-1"
                  style={{ color: isActive ? 'var(--blue-primary)' : 'var(--text-secondary)' }}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: 'var(--blue-primary)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute bottom-0 left-0 w-0 h-px transition-all duration-200 group-hover:w-full"
                      style={{ background: 'var(--blue-primary)' }} />
                  )}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={e => handleNav(e, '#contact')}
              className="btn-primary font-dm text-sm font-[500] px-5 py-2 rounded-full transition-all duration-200 hover:shadow-md"
              style={{ background: 'var(--blue-primary)', color: 'white' }}
            >
              Book Appointment
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 rounded"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: 'var(--blue-dark)' }} />
            <span className={`block w-5 h-0.5 transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} style={{ background: 'var(--blue-dark)' }} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: 'var(--blue-dark)' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[72px] left-0 right-0 z-40 md:hidden"
            style={{
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              borderBottom: '1px solid rgba(168,200,232,0.25)',
              boxShadow: '0 8px 32px rgba(27,79,138,0.08)',
            }}
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNav(e, link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="font-dm text-base font-[400] py-2 border-b"
                  style={{
                    color: activeSection === link.href.slice(1) ? 'var(--blue-primary)' : 'var(--text-primary)',
                    borderColor: 'var(--border)',
                    fontWeight: activeSection === link.href.slice(1) ? '500' : '400',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={e => handleNav(e, '#contact')}
                className="font-dm text-sm font-[500] px-5 py-3 rounded-full text-center mt-2"
                style={{ background: 'var(--blue-primary)', color: 'white' }}
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
