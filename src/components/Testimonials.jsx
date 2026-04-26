import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "Dr. Ishika was incredibly patient and explained every step of my treatment. My smile transformation with clear aligners has boosted my confidence tremendously.",
    name: 'Priya M.',
    tag: 'Clear Aligner Patient',
  },
  {
    quote: "Highly professional and detail-oriented. My braces treatment was smooth and the results exceeded my expectations. Truly a gifted orthodontist.",
    name: 'Rahul S.',
    tag: 'Metal Braces Patient',
  },
  {
    quote: "What I appreciated most was her transparency about treatment timelines and outcomes. She genuinely cares about her patients.",
    name: 'Ananya K.',
    tag: 'Ceramic Braces Patient',
  },
  {
    quote: "I was nervous about braces at 28, but Dr. Ishika made the entire process comfortable and reassuring. Best decision I've made!",
    name: 'Vikram T.',
    tag: 'Adult Orthodontics Patient',
  },
  {
    quote: "Excellent knowledge, gentle hands, and a warm approach. The digital workflow she uses made everything so convenient.",
    name: 'Meera D.',
    tag: 'Clear Aligner Patient',
  },
]

const Stars = () => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B">
        <path d="M7 1L8.63 5.26H13.18L9.59 7.95L11.22 12.21L7.63 9.52L4.04 12.21L5.67 7.95L2.08 5.26H6.37L7 1Z"/>
      </svg>
    ))}
  </div>
)

function TestimonialCard({ quote, name, tag }) {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4 flex-shrink-0"
      style={{
        background: '#EEF4FB',
        border: '1px solid var(--border)',
        width: 'clamp(260px, 75vw, 320px)',
        minWidth: 'clamp(260px, 75vw, 320px)',
      }}
    >
      <Stars />
      <p className="font-cormorant text-lg font-[400] italic leading-relaxed"
        style={{ color: 'var(--text-primary)' }}>
        "{quote}"
      </p>
      <div className="mt-auto flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center font-dm font-[500] text-sm text-white flex-shrink-0"
          style={{ background: 'var(--blue-primary)' }}>
          {name[0]}
        </div>
        <div>
          <div className="font-dm text-sm font-[500]" style={{ color: 'var(--text-primary)' }}>{name}</div>
          <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>{tag}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section id="testimonials" className="py-24 lg:py-32" style={{ background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="section-label">Patient Stories</span>
          <h2 className="font-cormorant text-4xl lg:text-5xl font-[500]" style={{ color: 'var(--text-primary)' }}>
            What Patients Say
          </h2>
        </motion.div>
      </div>

      <div className="marquee-outer">
        <div className="marquee-track py-2">
          {doubled.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
