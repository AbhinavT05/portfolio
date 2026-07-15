import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { LINKS } from '../../constants'

export default function Footer() {
  const socials = [
    { icon: FiGithub,   href: LINKS.github,   label: 'GitHub' },
    { icon: FiLinkedin, href: LINKS.linkedin,  label: 'LinkedIn' },
    { icon: SiLeetcode, href: LINKS.leetcode,  label: 'LeetCode' },
    { icon: FiMail,     href: LINKS.email,     label: 'Email' },
  ]

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Abhinav Kumar Tiwary. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
