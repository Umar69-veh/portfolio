import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/data'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 container-pad">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-display text-white font-semibold">
          {profile.name.split(' ')[0]}<span className="gradient-text">.dev</span>
        </p>

        <p className="text-xs text-slate-500 text-center">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: profile.github },
            { icon: Linkedin, href: profile.linkedin },
            { icon: Mail, href: `mailto:${profile.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="glass glass-hover w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-white"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
