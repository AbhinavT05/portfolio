import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { LINKS } from '../../constants'

const ROLES = ['Software Engineer', 'Full Stack Developer', 'Problem Solver', 'MERN Developer']

function Particles() {
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 10,
    opacity: Math.random() * 0.3 + 0.05,
  }))
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle bg-brand-500"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            bottom: '-10px',
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function TypingRole() {
  const [idx, setIdx]   = useState(0)
  const [text, setText] = useState('')
  const [del, setDel]   = useState(false)

  useEffect(() => {
    const current = ROLES[idx]
    let t
    if (!del && text === current) {
      t = setTimeout(() => setDel(true), 1800)
    } else if (del && text === '') {
      setDel(false)
      setIdx((i) => (i + 1) % ROLES.length)
    } else {
      t = setTimeout(
        () => setText((s) => del ? s.slice(0, -1) : current.slice(0, s.length + 1)),
        del ? 50 : 80
      )
    }
    return () => clearTimeout(t)
  }, [text, del, idx])

  return (
    <span className="gradient-text-blue">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const socials = [
    { icon: FiGithub,   href: LINKS.github,   label: 'GitHub' },
    { icon: FiLinkedin, href: LINKS.linkedin,  label: 'LinkedIn' },
    { icon: SiLeetcode, href: LINKS.leetcode,  label: 'LeetCode' },
    { icon: FiMail,     href: LINKS.email,     label: 'Email' },
  ]

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-600/10 blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-600/8 blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-violet-600/6 blur-[100px] animate-blob animation-delay-4000" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Particles />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 py-32">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-xs font-mono text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Open to opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-4"
        >
          <span className="gradient-text">Abhinav Kumar</span>
          <br />
          <span className="text-white">Tiwary</span>
        </motion.h1>

        {/* Typing role */}
        <motion.p {...fadeUp(0.3)} className="text-xl md:text-2xl font-medium text-slate-400 mb-6 h-8">
          <TypingRole />
        </motion.p>

        {/* Tagline */}
        <motion.p {...fadeUp(0.4)} className="text-slate-500 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Building scalable web applications and solving complex problems through clean and efficient code.
        </motion.p>

        {/* Buttons */}
        <motion.div {...fadeUp(0.5)} className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button onClick={() => scrollTo('#projects')} className="btn-primary flex items-center gap-2">
            View Projects <FiArrowRight size={15} />
          </button>
          <a href={LINKS.resume} download className="btn-secondary flex items-center gap-2">
            <FiDownload size={15} /> Download Resume
          </a>
          <button onClick={() => scrollTo('#contact')} className="btn-secondary">
            Contact Me
          </button>
        </motion.div>

        {/* Socials */}
        <motion.div {...fadeUp(0.6)} className="flex items-center justify-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          {...fadeUp(1.0)}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-1.5 rounded-full bg-brand-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
