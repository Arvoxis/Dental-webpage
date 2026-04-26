import { motion } from 'framer-motion'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

const credentials = [
  'BDS · SRM University',
  'MDS · AB Shetty Institute',
  'IOS Research Grant',
]

const education = [
  {
    degree: 'BDS',
    institution: 'SRM Dental College & Hospital, SRM University, Chennai',
    year: '2016–2021',
  },
  {
    degree: 'MDS — Orthodontics & Dentofacial Orthopaedics',
    institution: 'AB Shetty Memorial Institute of Dental Sciences, Mangalore',
    year: '2022–2025',
  },
]

const experience = [
  { role: 'Consultant Orthodontist', place: 'The Tooth Saga Dental Care, Pune', period: 'Nov 2025–Present' },
  { role: 'Associate Orthodontist', place: 'Dr. Mathesul Invisalign & Braces Clinic', period: 'Nov–Dec 2025' },
  { role: 'Associate Orthodontist', place: 'Ratan Dental Clinic', period: 'Jan 2025–Present' },
  { role: 'Associate Dentist', place: 'Smile Experts Dental Clinic, Chennai', period: 'Jan–Sept 2022' },
]

const achievements = [
  {
    icon: null,
    title: 'First Prize — Scientific Paper',
    detail: '49th Karnataka State Dental Conference, 2023',
  },
  {
    icon: null,
    title: 'Patent — Facial Analytic System',
    detail: 'App. No. 202441036310A',
  },
  {
    icon: null,
    title: 'Research Grant',
    detail: 'Indian Orthodontic Society',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 lg:items-start">

          {/* ─── Left Column ─── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 static lg:sticky lg:top-28 order-2 lg:order-1"
          >
            {/* Photo with corner brackets */}
            <div className="relative corner-bracket" style={{ padding: '8px' }}>
              <div className="rounded-2xl overflow-hidden shadow-lg"
                style={{ aspectRatio: '1/1', background: 'linear-gradient(160deg, #EEF4FB 0%, #A8C8E8 60%, #1B4F8A 100%)' }}>
                {/* TODO: Replace with actual photo */}
                <img
                  src="/images/isha.png"
                  alt="Dr. Ishika Sinha"
                  className="w-full h-full object-cover"
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
              </div>
            </div>

            {/* Credential pills */}
            <div className="flex flex-wrap gap-2">
              {credentials.map(c => (
                <span key={c} className="credential-pill">{c}</span>
              ))}
            </div>
          </motion.div>

          {/* ─── Right Column ─── */}
          <div className="flex flex-col gap-10 order-1 lg:order-2">
            <motion.div {...inView(0)}>
              <span className="section-label">About Me</span>
              <h2 className="font-cormorant text-4xl lg:text-5xl font-[500] leading-tight"
                style={{ color: 'var(--text-primary)' }}>
                Dedicated to Crafting<br />Beautiful, Healthy Smiles
              </h2>
            </motion.div>

            <motion.p {...inView(0.1)}
              className="font-dm text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}>
              I am Dr. Ishika Sinha, an Orthodontist with extensive postgraduate training from AB Shetty Memorial Institute of Dental Sciences, Mangalore. I specialize in diagnosing, planning, and executing orthodontic treatments using both conventional and contemporary techniques — including fixed, removable, and aligner-based systems. Beyond clinical practice, I am actively engaged in research, having co-developed an AI-powered Facial Analytical System that has been granted a patent and received a Research Funding Grant from the Indian Orthodontic Society.
            </motion.p>

            {/* Education Timeline */}
            <motion.div {...inView(0.15)}>
              <h3 className="font-cormorant text-2xl font-[500] mb-6" style={{ color: 'var(--text-primary)' }}>
                Education
              </h3>
              <div className="relative pl-6">
                {/* Vertical line */}
                <div className="absolute left-[5px] top-2 bottom-2 w-px"
                  style={{ background: 'linear-gradient(to bottom, var(--blue-light), var(--blue-mist))' }} />
                <div className="flex flex-col gap-8">
                  {education.map((edu, i) => (
                    <div key={i} className="relative flex gap-4">
                      <div className="timeline-dot absolute -left-[26px] top-1.5" />
                      <div>
                        <div className="font-dm text-xs font-[500] mb-1"
                          style={{ color: 'var(--blue-light)', letterSpacing: '0.06em' }}>
                          {edu.year}
                        </div>
                        <div className="font-cormorant text-xl font-[500]" style={{ color: 'var(--text-primary)' }}>
                          {edu.degree}
                        </div>
                        <div className="font-dm text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                          {edu.institution}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div {...inView(0.2)}>
              <h3 className="font-cormorant text-2xl font-[500] mb-5" style={{ color: 'var(--text-primary)' }}>
                Experience
              </h3>
              <div className="flex flex-col gap-3">
                {experience.map((exp, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b"
                    style={{ borderColor: 'var(--border)' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ background: 'var(--blue-light)' }} />
                    <div className="flex-1 min-w-0">
                      <div className="font-dm text-sm font-[500]" style={{ color: 'var(--text-primary)' }}>
                        {exp.role}
                      </div>
                      <div className="font-dm text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {exp.place}
                      </div>
                      <div className="font-dm text-xs mt-0.5 sm:hidden" style={{ color: 'var(--blue-light)' }}>
                        {exp.period}
                      </div>
                    </div>
                    <div className="font-dm text-xs flex-shrink-0 hidden sm:block" style={{ color: 'var(--blue-light)' }}>
                      {exp.period}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Research & Achievements */}
            <motion.div {...inView(0.25)}>
              <h3 className="font-cormorant text-2xl font-[500] mb-5" style={{ color: 'var(--text-primary)' }}>
                Research & Achievements
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {achievements.map((a, i) => (
                  <div key={i} className="rounded-2xl p-4 flex flex-col gap-2"
                    style={{ background: '#EEF4FB', border: '1px solid var(--border)' }}>
                    <div className="font-dm text-sm font-[500]" style={{ color: 'var(--text-primary)' }}>
                      {a.title}
                    </div>
                    <div className="font-dm text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {a.detail}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
