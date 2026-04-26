import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const treatmentOptions = [
  'General Inquiry',
  'Traditional Metal Braces',
  'Ceramic Braces',
  'Clear Aligner Therapy',
  'Self-Ligating Bracket Systems',
  'Orthodontic Implants (TADs)',
  'Myofunctional Appliances',
]

/* ─── Floating label components ─── */
function FloatInput({ label, required, type = 'text', name, value, onChange, min }) {
  const [focused, setFocused] = useState(false)
  const isFloated = focused || Boolean(value) || type === 'date'
  return (
    <div className="float-group">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={focused ? '' : ' '}
        required={required}
        min={min}
        className="float-input"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      <label className={`float-lbl${isFloated ? ' is-floated' : ''}`}>
        {label}{required && ' *'}
      </label>
    </div>
  )
}

function FloatTextarea({ label, name, value, onChange, rows = 4 }) {
  const [focused, setFocused] = useState(false)
  const isFloated = focused || Boolean(value)
  return (
    <div className="float-group">
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={focused ? '' : ' '}
        rows={rows}
        className="float-input"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      <label className={`float-lbl${isFloated ? ' is-floated' : ''}`}>{label}</label>
    </div>
  )
}

function FloatSelect({ label, name, value, onChange, options }) {
  return (
    <div className="float-group float-group--select">
      <select name={name} value={value} onChange={onChange} className="float-input">
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <label className="float-lbl">{label}</label>
    </div>
  )
}

/* ─── Contact detail row ─── */
const ContactDetail = ({ icon, children }) => (
  <div className="flex items-start gap-3">
    <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
    <span className="font-dm text-sm" style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
      {children}
    </span>
  </div>
)

/* ─── Success state ─── */
const SuccessCheck = () => (
  <motion.div
    initial={{ scale: 0.5, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    className="flex flex-col items-center gap-4 py-10"
  >
    <div className="w-16 h-16 rounded-full flex items-center justify-center"
      style={{ background: '#EEF4FB' }}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <motion.path
          d="M6 16L12 22L26 10"
          stroke="#1B4F8A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </svg>
    </div>
    <div className="text-center">
      <h3 className="font-cormorant text-2xl font-[500]" style={{ color: 'var(--text-primary)' }}>Message Sent!</h3>
      <p className="font-dm text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
        Thank you for reaching out. Dr. Ishika will get back to you shortly.
      </p>
    </div>
  </motion.div>
)

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', treatment: 'General Inquiry', message: '', date: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true) }

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ background: '#F4F7FB' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label">Reach Out</span>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-[500]" style={{ color: 'var(--text-primary)' }}>
              Get in Touch
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-0 rounded-3xl overflow-hidden shadow-xl"
          style={{ border: '1px solid var(--border)' }}>

          {/* ─── Left info panel ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8 p-6 lg:p-10"
            style={{ background: 'var(--blue-dark)' }}
          >
            <div>
              <h3 className="font-cormorant text-3xl font-[500] text-white mb-2">Let's Connect</h3>
              <p className="font-cormorant text-lg italic" style={{ color: 'var(--blue-mist)' }}>
                "Taking new consultations in Pune"
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <ContactDetail icon="📍">Blue Ridge Township, Hinjewadi Phase-1, Pune</ContactDetail>
              <ContactDetail icon="📞">+91-7358212139</ContactDetail>
              <ContactDetail icon="📧">drsinha.ishika@gmail.com</ContactDetail>
              <ContactDetail icon="🔗">
                <a href="https://linkedin.com/in/dr-ishika-sinha-0b554229b"
                  target="_blank" rel="noopener noreferrer"
                  className="hover:underline break-all" style={{ color: 'var(--blue-mist)' }}>
                  linkedin.com/in/dr-ishika-sinha-0b554229b
                </a>
              </ContactDetail>
            </div>

            <div className="rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(168,200,232,0.15)' }}>
              <h4 className="font-dm text-xs font-[500] uppercase tracking-widest mb-4" style={{ color: 'var(--blue-mist)' }}>
                Working Hours
              </h4>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span className="font-dm text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>Mon – Sat</span>
                  <span className="font-dm text-sm" style={{ color: 'var(--blue-mist)' }}>10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-dm text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>Sunday</span>
                  <span className="font-dm text-sm" style={{ color: 'var(--blue-mist)' }}>By Appointment</span>
                </div>
              </div>
            </div>

            <p className="font-dm text-xs italic" style={{ color: 'rgba(168,200,232,0.6)' }}>
              Records of completed/ongoing cases available upon request
            </p>
          </motion.div>

          {/* ─── Right form panel ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 lg:p-10"
            style={{ background: 'var(--surface)' }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <SuccessCheck key="success" />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FloatInput label="Full Name" required name="name" value={form.name} onChange={handleChange} />
                    <FloatInput label="Phone Number" required type="tel" name="phone" value={form.phone} onChange={handleChange} />
                  </div>

                  <FloatInput label="Email Address" required type="email" name="email" value={form.email} onChange={handleChange} />

                  <FloatSelect label="Treatment Interested In" name="treatment" value={form.treatment} onChange={handleChange} options={treatmentOptions} />

                  <FloatTextarea label="Message" name="message" value={form.message} onChange={handleChange} rows={4} />

                  <FloatInput label="Preferred Date" type="date" name="date" value={form.date} onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]} />

                  <button
                    type="submit"
                    className="btn-primary w-full font-dm text-sm font-[500] py-3.5 rounded-xl hover:-translate-y-0.5 mt-2"
                    style={{
                      background: 'var(--blue-primary)',
                      color: 'white',
                      transition: 'transform 0.2s, box-shadow 0.2s, background 0.2s',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
