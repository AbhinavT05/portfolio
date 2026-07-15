import { motion } from 'framer-motion'
import { FiCode, FiLayers, FiZap } from 'react-icons/fi'
import SectionWrapper from '../ui/SectionWrapper'

const highlights = [
  { icon: FiCode,   label: 'Clean Code',        desc: 'Readable, maintainable, and efficient.' },
  { icon: FiLayers, label: 'Full Stack',         desc: 'End-to-end — DB to UI.' },
  { icon: FiZap,    label: 'Fast Learner',       desc: 'Always exploring new tech.' },
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <span className="section-label">
            <span className="w-4 h-px bg-brand-500" /> About Me
          </span>
          <h2 className="section-title">
            Turning ideas into<br />
            <span className="gradient-text">real products</span>
          </h2>
          <div className="space-y-4 text-slate-400 text-[15px] leading-relaxed">
            <p>
              I'm a final-year <span className="text-slate-200 font-medium">Information Science & Engineering</span> student
              with a CGPA of <span className="text-brand-400 font-semibold">8.2</span>, passionate about building
              software that solves real-world problems at scale.
            </p>
            <p>
              My focus spans <span className="text-slate-200">backend engineering</span>,{' '}
              <span className="text-slate-200">full-stack development</span>, and{' '}
              <span className="text-slate-200">algorithmic problem solving</span>. I enjoy working across
              the stack — from database design and REST APIs to building polished, responsive user interfaces.
            </p>
            <p>
              Outside of coursework, I'm always working on side projects, sharpening my DSA skills, and
              exploring new technologies. I believe the best engineers are the ones who never stop learning.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold gradient-text-blue">8.2</p>
              <p className="text-xs text-slate-500 mt-0.5">CGPA</p>
            </div>
            <div className="w-px h-10 bg-white/5" />
            <div className="text-center">
              <p className="text-2xl font-bold gradient-text-blue">150+</p>
              <p className="text-xs text-slate-500 mt-0.5">DSA Problems</p>
            </div>
            <div className="w-px h-10 bg-white/5" />
            <div className="text-center">
              <p className="text-2xl font-bold gradient-text-blue">3</p>
              <p className="text-xs text-slate-500 mt-0.5">Projects Shipped</p>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {highlights.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card flex items-start gap-4 group hover:border-brand-600/30"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-600/10 border border-brand-600/20 flex items-center justify-center text-brand-400 shrink-0 group-hover:bg-brand-600/20 transition-colors">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">{label}</p>
                <p className="text-slate-500 text-sm">{desc}</p>
              </div>
            </motion.div>
          ))}

          {/* Currently learning badge */}
          <div className="card border-dashed border-white/8">
            <p className="text-xs text-slate-500 font-mono mb-2">// Currently exploring</p>
            <div className="flex flex-wrap gap-2">
              {['System Design', 'TypeScript', 'Docker', 'AWS'].map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs rounded-lg bg-brand-600/10 text-brand-400 border border-brand-600/15">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
