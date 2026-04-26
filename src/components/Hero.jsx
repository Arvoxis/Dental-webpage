import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const BracesIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="3" y="10" width="22" height="8" rx="2" stroke="#1B4F8A" strokeWidth="1.5"/>
    <line x1="8" y1="10" x2="8" y2="18" stroke="#1B4F8A" strokeWidth="1.5"/>
    <line x1="14" y1="10" x2="14" y2="18" stroke="#1B4F8A" strokeWidth="1.5"/>
    <line x1="20" y1="10" x2="20" y2="18" stroke="#1B4F8A" strokeWidth="1.5"/>
    <path d="M3 14H25" stroke="#5B9BD5" strokeWidth="1" strokeDasharray="2 2"/>
  </svg>
)

const AlignerIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M4 14C4 14 6 8 14 8C22 8 24 14 24 14C24 14 22 20 14 20C6 20 4 14 4 14Z" stroke="#5B9BD5" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="14" cy="14" r="3" fill="#A8C8E8"/>
    <circle cx="9" cy="14" r="1.5" stroke="#5B9BD5" strokeWidth="1"/>
    <circle cx="19" cy="14" r="1.5" stroke="#5B9BD5" strokeWidth="1"/>
  </svg>
)

const DecorativeUnderline = () => (
  <svg viewBox="0 0 340 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-xs mt-1">
    <path d="M4 12C40 4 100 16 170 9C240 2 300 14 336 8" stroke="#A8C8E8" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
  </svg>
)

const DotGrid = () => (
  <svg className="absolute bottom-0 left-0 w-32 h-32 opacity-20 pointer-events-none z-0" viewBox="0 0 128 128">
    {Array.from({ length: 6 }, (_, row) =>
      Array.from({ length: 6 }, (_, col) => (
        <circle key={`${row}-${col}`} cx={col * 22 + 8} cy={row * 22 + 8} r="2" fill="#1B4F8A"/>
      ))
    )}
  </svg>
)

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative min-h-screen flex items-start overflow-hidden"
      style={{ background: 'var(--bg)', paddingTop: 'var(--navbar-h)' }}
    >
      {/* ─── Background layers ─── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Blob 1 — top-right */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 50% at 75% 20%, rgba(91,155,213,0.13) 0%, transparent 70%)',
        }} />
        {/* Blob 2 — bottom-left */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 40% 35% at 10% 85%, rgba(168,200,232,0.18) 0%, transparent 65%)',
        }} />
        {/* Noise texture overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.025,
        }} />
        {/* Large geometric ring — top-right, partially cut off */}
        <div className="absolute" style={{
          top: '-150px', right: '-150px',
          width: '520px', height: '520px',
          borderRadius: '50%',
          border: '1px solid rgba(27,79,138,0.06)',
        }} />
        <div className="absolute" style={{
          top: '-70px', right: '-70px',
          width: '360px', height: '360px',
          borderRadius: '50%',
          border: '1px solid rgba(27,79,138,0.04)',
        }} />
        {/* Dot cluster — upper-left negative space */}
        <div className="absolute" style={{
          top: '18%', left: '3%',
          width: '80px', height: '80px',
          backgroundImage: 'radial-gradient(circle, rgba(27,79,138,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
        }} />
        {/* Dot cluster — lower-right */}
        <div className="absolute" style={{
          bottom: '22%', right: '14%',
          width: '60px', height: '60px',
          backgroundImage: 'radial-gradient(circle, rgba(27,79,138,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '10px 10px',
        }} />
      </div>

      {/* ─── Content ─── */}
      <div className="max-w-7xl mx-auto px-6 w-full py-8 lg:py-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-14 items-center">

          {/* ─── Left Column ─── */}
          <div className="flex flex-col gap-4">
            <motion.div {...fadeUp(0)}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="section-label" style={{ margin: 0 }}>Orthodontist</span>
                <span style={{ color: 'var(--blue-mist)', fontSize: '0.5rem' }}>●</span>
                <span className="section-label" style={{ margin: 0 }}>Dental Specialist</span>
                <span style={{ color: 'var(--blue-mist)', fontSize: '0.5rem' }}>●</span>
                <span className="section-label" style={{ margin: 0 }}>Pune</span>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.1)} className="relative">
              <h1 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                color: 'var(--blue-primary)',
                letterSpacing: '0.01em',
                lineHeight: 1.1,
                fontWeight: 700,
                fontStyle: 'italic',
              }}>
                Dr. Ishika Sinha
              </h1>
              <DecorativeUnderline />
            </motion.div>

            <motion.p {...fadeUp(0.2)}
              className="font-cormorant text-xl lg:text-2xl font-[400] italic"
              style={{ color: 'var(--text-secondary)', maxWidth: '420px', lineHeight: 1.6 }}>
              "Crafting confident smiles through precision orthodontics"
            </motion.p>

            <motion.p {...fadeUp(0.25)}
              className="font-dm text-sm font-[400]"
              style={{ color: 'var(--blue-light)', letterSpacing: '0.08em' }}>
              MDS · Orthodontics & Dentofacial Orthopaedics · Pune
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex gap-3 flex-wrap">
              <div className="stat-pill">
                <span className="font-cormorant text-2xl font-[600]" style={{ color: 'var(--blue-primary)' }}>3+</span>
                <div>
                  <div className="font-dm text-xs font-[500]" style={{ color: 'var(--text-primary)' }}>Years</div>
                  <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>Clinical Training</div>
                </div>
              </div>
              <div className="stat-pill">
                <span className="font-cormorant text-lg font-[600]" style={{ color: 'var(--blue-primary)' }}>Patent</span>
                <div>
                  <div className="font-dm text-xs font-[500]" style={{ color: 'var(--text-primary)' }}>Holder</div>
                  <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>AI Innovation</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.4)} className="flex gap-4 flex-wrap">
              <button
                onClick={() => scrollTo('#portfolio')}
                className="btn-primary font-dm text-sm font-[500] px-7 py-3 rounded-full transition-colors duration-200 hover:shadow-lg hover:-translate-y-0.5"
                style={{
                  background: 'var(--blue-primary)',
                  color: 'white',
                  boxShadow: '0 4px 20px rgba(27,79,138,0.25)',
                  transform: 'translateY(0)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
              >
                View My Work
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="font-dm text-sm font-[500] px-7 py-3 rounded-full border-2 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:bg-blue-50"
                style={{ borderColor: 'var(--blue-primary)', color: 'var(--blue-primary)', background: 'transparent' }}
              >
                Book Consultation
              </button>
            </motion.div>
          </div>

          {/* ─── Right Column ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center pb-10 lg:pb-0"
          >
            <div className="relative w-full max-w-sm mx-auto">
              <DotGrid />

              {/* Offset shadow block */}
              <div className="absolute z-0 rounded-2xl" style={{
                top: '14px',
                left: '14px',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #A8C8E8 0%, #1B4F8A 100%)',
                borderRadius: '1rem',
              }} />

              {/* Doctor photo */}
              <div className="relative z-10 rounded-2xl overflow-hidden"
                style={{
                  aspectRatio: '4/5',
                  boxShadow: '0 20px 60px rgba(27,79,138,0.12)',
                  border: '1px solid rgba(168,200,232,0.4)',
                }}>
                {/* TODO: Replace with actual photo */}
                <img
                  src="/images/isha.png"
                  alt="Dr. Ishika Sinha, Orthodontist"
                  className="w-full h-full object-cover"
                  onError={e => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.style.background = 'linear-gradient(160deg, #EEF4FB 0%, #A8C8E8 50%, #1B4F8A 100%)'
                    const span = document.createElement('div')
                    span.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:white;font-family:Cormorant Garamond,serif'
                    span.innerHTML = '<span style="font-size:4rem;margin-bottom:8px">👩‍⚕️</span><span style="font-size:1.1rem;font-weight:500;letter-spacing:0.05em">Dr. Ishika Sinha</span>'
                    e.currentTarget.parentElement.appendChild(span)
                  }}
                />
              </div>

              {/* Floating treatment cards */}
              <div className="hidden lg:block absolute -bottom-6 -left-6 z-20 animate-float">
                <div className="bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
                  style={{ border: '1px solid var(--border)', minWidth: '160px' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#EEF4FB' }}>
                    <BracesIcon />
                  </div>
                  <div>
                    <div className="font-dm text-xs font-[500]" style={{ color: 'var(--text-primary)' }}>Traditional</div>
                    <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>Braces</div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block absolute -bottom-6 -right-4 z-20 animate-float-delayed animate-glow">
                <div className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3"
                  style={{ border: '1px solid var(--blue-mist)', minWidth: '160px' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#EEF4FB' }}>
                    <AlignerIcon />
                  </div>
                  <div>
                    <div className="font-dm text-xs font-[500]" style={{ color: 'var(--text-primary)' }}>Clear</div>
                    <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>Aligners</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ─── Angled section divider → About ─── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-20" style={{ height: '65px' }}>
        <svg preserveAspectRatio="none" viewBox="0 0 1440 65" style={{ width: '100%', height: '100%', display: 'block' }}>
          <polygon points="0,65 1440,28 1440,65" fill="var(--surface)" />
        </svg>
      </div>
    </section>
  )
}
