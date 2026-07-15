import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiCheckCircle, FiAlertCircle, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import emailjs from '@emailjs/browser'
import { EMAILJS, LINKS } from '../../constants'
import SectionWrapper from '../ui/SectionWrapper'

const INITIAL = { name: '', email: '', message: '' }

export default function Contact() {
  const formRef        = useRef(null)
  const [form, setForm]      = useState(INITIAL)
  const [errors, setErrors]  = useState({})
  const [status, setStatus]  = useState('idle') // idle | loading | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim())                        e.name    = 'Name is required.'
    if (!form.email.trim())                       e.email   = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email   = 'Enter a valid email.'
    if (!form.message.trim())                     e.message = 'Message is required.'
    else if (form.message.trim().length < 10)     e.message = 'At least 10 characters.'
    return e
  }

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('loading')
    try {
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, formRef.current, EMAILJS.publicKey)
      setStatus('success')
      setForm(INITIAL)
    } catch {
      setStatus('error')
    }
  }

  const socials = [
    { icon: FiGithub,   href: LINKS.github,   label: 'GitHub',   handle: '@abhinavT05' },
    { icon: FiLinkedin, href: LINKS.linkedin,  label: 'LinkedIn', handle: 'in/akt752' },
    { icon: SiLeetcode, href: LINKS.leetcode,  label: 'LeetCode', handle: 'abhinavT05' },
    { icon: FiMail,     href: LINKS.email,     label: 'Email',    handle: 'abhinavtiwary2005@gmail.com' },
  ]

  return (
    <SectionWrapper id="contact">
      <div className="text-center mb-14">
        <span className="section-label justify-center">
          <span className="w-4 h-px bg-brand-500" /> Contact
        </span>
        <h2 className="section-title justify-center">
          Let's <span className="gradient-text">work together</span>
        </h2>
        <p className="section-subtitle mx-auto text-center">
          Have a project in mind or want to connect? Drop a message and I'll get back to you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Form */}
        <div>
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-12 card border-green-500/20"
              >
                <FiCheckCircle size={48} className="text-green-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Message sent!</h3>
                <p className="text-slate-400 text-sm mb-6">Thanks for reaching out. I'll reply as soon as possible.</p>
                <button onClick={() => setStatus('idle')} className="btn-secondary text-sm px-4 py-2">
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={onSubmit}
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {/* Name */}
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5 font-medium">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your full name"
                    className={`w-full glass px-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-600/50 transition-colors ${errors.name ? 'border-red-500/50' : 'border-white/6'}`}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5 font-medium">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    className={`w-full glass px-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-600/50 transition-colors ${errors.email ? 'border-red-500/50' : 'border-white/6'}`}
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5 font-medium">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={5}
                    placeholder="Tell me about your project or just say hi…"
                    className={`w-full glass px-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none focus:border-brand-600/50 transition-colors resize-none ${errors.message ? 'border-red-500/50' : 'border-white/6'}`}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <FiAlertCircle size={14} />
                    Failed to send. Please try again or email me directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
                  ) : (
                    <><FiSend size={14} /> Send message</>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Socials sidebar */}
        <div className="flex flex-col justify-center gap-4">
          <p className="text-slate-400 text-sm leading-relaxed mb-2">
            I'm currently open to full-time roles and freelance opportunities. Feel free to reach out through any of these channels.
          </p>
          {socials.map(({ icon: Icon, href, label, handle }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center gap-4 hover:border-brand-600/25 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-600/10 border border-brand-600/20 flex items-center justify-center text-brand-400 shrink-0 group-hover:bg-brand-600/20 transition-colors">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-white text-sm font-medium">{label}</p>
                <p className="text-slate-500 text-xs">{handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
