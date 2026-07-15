import { motion } from 'framer-motion'
import { ACHIEVEMENTS } from '../../constants'
import { useCounter } from '../../hooks/useCounter'
import { useInView } from '../../hooks/useInView'
import SectionWrapper from '../ui/SectionWrapper'

function StatCard({ item, index }) {
  const { ref, inView } = useInView()
  const count = useCounter(item.value, 1600, inView, item.decimal)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="card text-center group hover:border-brand-600/25"
    >
      <div className="text-4xl mb-4">{item.icon}</div>
      <p className="text-4xl font-bold gradient-text-blue mb-1">
        {item.decimal ? count.toFixed(1) : count}{item.suffix}
      </p>
      <p className="text-white font-semibold text-sm mb-1">{item.label}</p>
      <p className="text-slate-500 text-xs">{item.sub}</p>
    </motion.div>
  )
}

const CERTS = [
  { name: 'SQL Certification',                 org: 'HackerRank',  year: '2024', color: '#22c55e' },
  { name: 'Software Engineering Simulation',   org: 'Forage',      year: '2024', color: '#f59e0b' },
  { name: 'Problem Solving Certificate',       org: 'HackerRank',  year: '2024', color: '#22c55e' },
]

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="text-center mb-14">
        <span className="section-label justify-center">
          <span className="w-4 h-px bg-brand-500" /> Achievements
        </span>
        <h2 className="section-title justify-center">
          Milestones & <span className="gradient-text">recognition</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {ACHIEVEMENTS.map((a, i) => (
          <StatCard key={a.label} item={a} index={i} />
        ))}
      </div>

      {/* Certifications */}
      <div className="grid sm:grid-cols-3 gap-4">
        {CERTS.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card flex items-center gap-4 group hover:border-white/10"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
              style={{ background: `${c.color}15`, border: `1px solid ${c.color}25` }}
            >
              🏅
            </div>
            <div>
              <p className="text-white text-sm font-medium leading-snug">{c.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{c.org} · {c.year}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Coding platforms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-8 card"
      >
        <p className="text-xs font-mono text-slate-500 mb-4">// Active on</p>
        <div className="flex flex-wrap gap-4">
          {[
            { name: 'LeetCode',   color: '#f59e0b', solved: '100+', emoji: '🟡' },
            { name: 'GeeksforGeeks', color: '#22c55e', solved: '30+', emoji: '🟢' },
            { name: 'HackerRank', color: '#3b82f6', solved: '20+', emoji: '🔵' },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-3 glass px-4 py-2.5 rounded-xl">
              <span className="text-lg">{p.emoji}</span>
              <div>
                <p className="text-white text-sm font-medium">{p.name}</p>
                <p className="text-xs text-slate-500">{p.solved} problems</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
