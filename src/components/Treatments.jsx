import { motion } from 'framer-motion'

const treatments = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="12" width="24" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="10" y1="12" x2="10" y2="21" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="16" y1="12" x2="16" y2="21" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="22" y1="12" x2="22" y2="21" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 16H28" stroke="#A8C8E8" strokeWidth="1" strokeDasharray="3 2"/>
      </svg>
    ),
    name: 'Traditional Metal Braces',
    desc: 'Time-tested fixed appliances using the MBT technique for precise tooth movement and alignment.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="12" width="24" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1"/>
        <rect x="9" y="14" width="4" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="15" y="14" width="4" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="21" y="14" width="3" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
    name: 'Ceramic Braces',
    desc: 'Tooth-coloured brackets that offer the effectiveness of fixed braces with a discreet aesthetic appeal.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M5 16C5 16 8 9 16 9C24 9 27 16 27 16C27 16 24 23 16 23C8 23 5 16 5 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="3.5" fill="currentColor" opacity="0.2"/>
        <circle cx="10" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="22" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
    name: 'Clear Aligner Therapy',
    desc: 'Complete in-house aligner workflow: intraoral scanning → digital planning → 3D printing → fabrication.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="12" width="24" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="16.5" r="2" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1"/>
        <circle cx="16" cy="16.5" r="2" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1"/>
        <circle cx="22" cy="16.5" r="2" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1"/>
      </svg>
    ),
    name: 'Self-Ligating Bracket Systems',
    desc: 'Advanced bracket systems that reduce friction and treatment time for efficient tooth movement.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 6V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 20C9 16.69 12.13 14 16 14C19.87 14 23 16.69 23 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 24H25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Orthodontic Implants (TADs)',
    desc: 'Temporary Anchorage Devices and bone screws for enhanced control in complex cases.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 22C8 22 6 18 6 14C6 10 9 7 13 7C15 7 16.5 8 16.5 8C16.5 8 18 7 20 7C24 7 26 10 26 14C26 18 24 22 24 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 22H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 22V25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M21 22V25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 25H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Myofunctional Appliances',
    desc: 'Removable appliances for growth modification and early orthodontic intervention in children.',
  },
]

export default function Treatments() {
  return (
    <section id="treatments" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'var(--blue-dark)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label" style={{ color: 'var(--blue-mist)', borderLeftColor: 'rgba(168,200,232,0.4)' }}>What I Offer</span>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-[500] text-white leading-tight">
              Treatments Provided
            </h2>
            <p className="font-dm text-base mt-4 max-w-xl mx-auto" style={{ color: 'var(--blue-mist)' }}>
              Comprehensive orthodontic care tailored to your unique smile
            </p>
            <p className="font-dm text-xs mt-2 opacity-50" style={{ color: 'var(--blue-mist)' }}>
              Content for each treatment will be updated — placeholder descriptions used below
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="treatment-card rounded-2xl p-7 flex flex-col gap-4 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(168,200,232,0.15)',
                color: 'var(--blue-mist)',
              }}
            >
              <div className="treatment-icon w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(168,200,232,0.1)' }}>
                <div style={{ color: 'var(--blue-mist)' }}>{t.icon}</div>
              </div>
              <div>
                <h3 className="font-cormorant text-xl font-[500] text-white mb-2">{t.name}</h3>
                <p className="font-dm text-sm leading-relaxed" style={{ color: 'rgba(168,200,232,0.8)' }}>
                  {t.desc}
                </p>
              </div>
              <div className="mt-auto">
                <button className="font-dm text-xs font-[500] flex items-center gap-1 transition-colors duration-200 hover:text-white"
                  style={{ color: 'var(--blue-light)', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                  Learn More
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section divider → Portfolio */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10" style={{ height: '60px' }}>
        <svg preserveAspectRatio="none" viewBox="0 0 1440 60" style={{ width: '100%', height: '100%', display: 'block' }}>
          <polygon points="0,60 1440,20 1440,60" fill="#F4F7FB" />
        </svg>
      </div>
    </section>
  )
}
