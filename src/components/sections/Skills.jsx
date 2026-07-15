import { motion } from 'framer-motion'
import { SKILLS } from '../../constants'
import SectionWrapper from '../ui/SectionWrapper'

const CATEGORY_COLORS = {
  Languages:    { bg: 'bg-brand-600/10',  border: 'border-brand-600/20',  text: 'text-brand-400',   glow: 'shadow-brand-600/10' },
  Technologies: { bg: 'bg-emerald-600/10', border: 'border-emerald-600/20', text: 'text-emerald-400', glow: 'shadow-emerald-600/10' },
  Concepts:     { bg: 'bg-violet-600/10',  border: 'border-violet-600/20',  text: 'text-violet-400',  glow: 'shadow-violet-600/10' },
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-14">
        <span className="section-label justify-center">
          <span className="w-4 h-px bg-brand-500" /> Skills
        </span>
        <h2 className="section-title justify-center">
          My <span className="gradient-text">technical stack</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Technologies and concepts I work with to build reliable, production-grade software.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(SKILLS).map(([category, items], ci) => {
          const c = CATEGORY_COLORS[category]
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
              className="card hover:border-white/10 group"
            >
              <h3 className={`text-xs font-mono uppercase tracking-widest mb-5 ${c.text}`}>
                {category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {items.map(({ name, icon }, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.1 + i * 0.04, duration: 0.3 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border cursor-default select-none transition-shadow hover:shadow-md ${c.bg} ${c.border} ${c.text} ${c.glow}`}
                  >
                    <span className="text-base leading-none">{icon}</span>
                    {name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
