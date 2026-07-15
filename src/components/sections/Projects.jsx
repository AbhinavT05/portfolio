import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'
import { PROJECTS } from '../../constants'
import SectionWrapper from '../ui/SectionWrapper'

function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14
    setTilt({ x, y })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{ transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
      className="relative rounded-2xl glass border border-white/6 p-6 transition-all duration-300 hover:border-white/12 flex flex-col group"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent}12 0%, transparent 70%)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}25` }}
          >
            {project.icon}
          </div>
          <div>
            <h3 className="text-white font-bold text-base">{project.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: project.accent }}>{project.tagline}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <FiGithub size={14} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <FiExternalLink size={14} />
          </a>
        </div>
      </div>

      <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">{project.description}</p>

      {/* Features */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.features.map((f) => (
          <span key={f} className="text-xs px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-500 border border-white/6">
            {f}
          </span>
        ))}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-lg font-mono font-medium"
            style={{ background: `${project.accent}12`, color: project.accent, border: `1px solid ${project.accent}20` }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-14">
        <span className="section-label justify-center">
          <span className="w-4 h-px bg-brand-500" /> Projects
        </span>
        <h2 className="section-title justify-center">
          Things I've <span className="gradient-text">built</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Full-stack projects built with real-world use cases, clean architecture, and polished UX.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-10"
      >
        <a
          href="https://github.com/YOUR_GITHUB_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
        >
          View all repositories on GitHub
          <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </SectionWrapper>
  )
}
