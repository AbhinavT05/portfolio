import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import { EXPERIENCE } from '../../constants'
import SectionWrapper from '../ui/SectionWrapper'

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="text-center mb-14">
        <span className="section-label justify-center">
          <span className="w-4 h-px bg-brand-500" /> Experience
        </span>
        <h2 className="section-title justify-center">
          Where I've <span className="gradient-text">worked</span>
        </h2>
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600/40 via-brand-600/10 to-transparent" />

        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative pl-16 pb-10 last:pb-0"
          >
            {/* Dot */}
            <div className="absolute left-3.5 top-1.5 w-5 h-5 rounded-full bg-brand-600/20 border border-brand-600/50 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-brand-500" />
            </div>

            <div className="card hover:border-brand-600/20 group">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">{exp.role}</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <FiMapPin size={12} className="text-brand-400" />
                    <span className="text-brand-400 font-medium text-sm">{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg">
                  <FiCalendar size={12} className="text-slate-500" />
                  <span className="text-xs text-slate-400 font-mono">{exp.period}</span>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-5">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((s) => (
                  <span key={s} className="px-2.5 py-1 text-xs rounded-lg bg-white/[0.04] border border-white/8 text-slate-400">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Future indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative pl-16"
        >
          <div className="absolute left-3.5 top-1.5 w-5 h-5 rounded-full border border-dashed border-brand-600/30 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-600/40 animate-pulse" />
          </div>
          <p className="text-slate-600 text-sm font-mono">// Next chapter loading…</p>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
