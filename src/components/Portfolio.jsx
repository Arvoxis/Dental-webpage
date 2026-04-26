import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const cases = [
  {
    label: 'Clear Aligners · 18 months',
    beforeGrad: 'linear-gradient(135deg, #d4d4d4, #a8a8a8)',
    afterGrad: 'linear-gradient(135deg, #A8C8E8, #1B4F8A)',
    beforeSrc: '/images/aligners.jpg',
    afterSrc: '/images/aligners.jpg',
  },
  {
    label: 'Fixed Braces (MBT) · 24 months',
    beforeGrad: 'linear-gradient(135deg, #c8c8c8, #9a9a9a)',
    afterGrad: 'linear-gradient(135deg, #93C5FD, #1E3A8A)',
    beforeSrc: '/images/braces.jpg',
    afterSrc: '/images/braces.jpg',
  },
  {
    label: 'Self-Ligating Brackets · 20 months',
    beforeGrad: 'linear-gradient(135deg, #d0ccc8, #a09a94)',
    afterGrad: 'linear-gradient(135deg, #BAE6FD, #0369A1)',
    beforeSrc: '/images/braces.jpg',
    afterSrc: '/images/aligners.jpg',
  },
]

function BeforeAfterSlider({ beforeGrad, afterGrad, beforeSrc, afterSrc }) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef(null)
  const dragging = useRef(false)

  const updatePos = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }, [])

  const onMouseDown = (e) => { dragging.current = true; updatePos(e.clientX) }
  const onMouseMove = (e) => { if (dragging.current) updatePos(e.clientX) }
  const onMouseUp = () => { dragging.current = false }
  const onTouchMove = (e) => { updatePos(e.touches[0].clientX) }

  return (
    <div
      ref={containerRef}
      className="ba-slider select-none"
      style={{ height: '280px', cursor: 'col-resize' }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
      onTouchStart={e => updatePos(e.touches[0].clientX)}
    >
      {/* Before layer */}
      <div className="ba-before" style={{ background: beforeGrad }}>
        {/* TODO: Replace with actual before photo */}
        <img src={beforeSrc} alt="Before treatment" className="w-full h-full object-cover"
          onError={e => { e.currentTarget.style.display = 'none' }} />
      </div>

      {/* After layer */}
      <div className="ba-after"
        style={{ background: afterGrad, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* TODO: Replace with actual after photo */}
        <img src={afterSrc} alt="After treatment" className="w-full h-full object-cover"
          onError={e => { e.currentTarget.style.display = 'none' }} />
      </div>

      {/* Divider line */}
      <div className="ba-divider" style={{ left: `${pos}%` }} />

      {/* Handle */}
      <div className="ba-handle" style={{ left: `${pos}%` }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M5 8H11M5 8L7 6M5 8L7 10M11 8L9 6M11 8L9 10" stroke="#1B4F8A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Labels */}
      <span className="ba-label ba-label-before">Before</span>
      <span className="ba-label ba-label-after">After</span>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 lg:py-32" style={{ background: '#F4F7FB' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label">Case Portfolio</span>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-[500] leading-tight"
              style={{ color: 'var(--text-primary)' }}>
              Patient Transformations
            </h2>
            <p className="font-dm text-base mt-3" style={{ color: 'var(--text-secondary)' }}>
              Real results, real smiles — case records available upon request
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl overflow-hidden shadow-md"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <BeforeAfterSlider {...c} />
              <div className="px-5 py-4">
                <span className="inline-block font-dm text-xs font-[500] px-3 py-1.5 rounded-full"
                  style={{ background: '#EEF4FB', color: 'var(--blue-primary)' }}>
                  {c.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center font-dm text-xs mt-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          *All patient images shared with full informed consent
        </motion.p>
      </div>
    </section>
  )
}
