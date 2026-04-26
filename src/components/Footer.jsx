const ToothIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M8 3C6 3 3 5 3 8C3 10 3.5 12 4 14C4.5 16 5 20 6 21C6.5 22 7.5 22 8 21C8.5 20 8.5 18 9 17C9.5 16 10.5 16 11 16C11.5 16 12.5 16 13 17C13.5 18 13.5 20 14 21C14.5 22 15.5 22 16 21C17 20 17.5 16 18 14C18.5 12 19 10 19 8C19 5 16 3 14 3C12.5 3 11.5 4 11 4C10.5 4 9.5 3 8 3Z" stroke="rgba(168,200,232,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
)

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

const handleNav = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--blue-dark)' }}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Left */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ToothIcon />
              <span className="font-cormorant text-xl font-[500] text-white">Dr. Ishika Sinha</span>
            </div>
            <p className="font-dm text-sm" style={{ color: 'rgba(168,200,232,0.7)' }}>
              Orthodontist · Pune
            </p>
            <p className="font-dm text-xs leading-relaxed max-w-xs"
              style={{ color: 'rgba(168,200,232,0.5)' }}>
              Dedicated to crafting beautiful, healthy smiles through precision orthodontics and compassionate care.
            </p>
          </div>

          {/* Center */}
          <div className="flex flex-col gap-4">
            <span className="font-dm text-xs font-[500] uppercase tracking-widest" style={{ color: 'var(--blue-mist)' }}>
              Quick Links
            </span>
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNav(e, link.href)}
                  className="font-dm text-sm transition-colors duration-150 hover:text-white w-fit"
                  style={{ color: 'rgba(168,200,232,0.7)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <span className="font-dm text-xs font-[500] uppercase tracking-widest" style={{ color: 'var(--blue-mist)' }}>
              Connect
            </span>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(168,200,232,0.1)', color: 'rgba(168,200,232,0.7)' }}
              >
                <InstagramIcon />
              </a>
              <a
                href="https://linkedin.com/in/dr-ishika-sinha-0b554229b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(168,200,232,0.1)', color: 'rgba(168,200,232,0.7)' }}
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://wa.me/917358212139"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(168,200,232,0.1)', color: 'rgba(168,200,232,0.7)' }}
              >
                <WhatsAppIcon />
              </a>
            </div>
            <div className="flex flex-col gap-1.5 mt-2">
              <a href="tel:+917358212139" className="font-dm text-sm transition-colors duration-150 hover:text-white"
                style={{ color: 'rgba(168,200,232,0.7)' }}>
                +91-7358212139
              </a>
              <a href="mailto:drsinha.ishika@gmail.com" className="font-dm text-sm transition-colors duration-150 hover:text-white"
                style={{ color: 'rgba(168,200,232,0.7)' }}>
                drsinha.ishika@gmail.com
              </a>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6" style={{ borderTop: '1px solid rgba(168,200,232,0.12)' }}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="font-dm text-xs" style={{ color: 'rgba(168,200,232,0.45)' }}>
              © 2025 Dr. Ishika Sinha · All rights reserved
            </p>
            <p className="font-dm text-xs" style={{ color: 'rgba(168,200,232,0.45)' }}>
              Designed with care
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
