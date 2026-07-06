import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import useTypewriter from '../hooks/useTypewriter'
import MagneticButton from './MagneticButton'
import { profile, stats } from '../data/data'

export default function Hero() {
  const typed = useTypewriter(profile.taglineWords)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="absolute -top-40 -left-40 w-[30rem] h-[30rem] rounded-full bg-primary/20 blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 -right-40 w-[26rem] h-[26rem] rounded-full bg-secondary/20 blur-[120px] animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="container-pad relative z-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Available for freelance work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-semibold text-white leading-[1.05] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight"
          >
            Hi, I'm {profile.name.split(' ')[0]} —<br />
            I build <span className="gradient-text">digital products</span>
            <br /> that work.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 h-8 flex items-center font-mono text-base sm:text-lg text-slate-300"
          >
            <span>{typed}</span>
            <span className="w-[2px] h-5 bg-accent ml-1 animate-blink" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton as="a" href="#projects" className="btn-primary">
              View My Work <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton as="a" href="#contact" className="btn-outline">
              Hire Me <Mail size={16} />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex items-center gap-4"
          >
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="glass glass-hover w-11 h-11 rounded-full flex items-center justify-center text-slate-300 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-white">{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto animate-float">
            <div className="absolute -inset-4 rounded-[2.2rem] bg-brand-gradient opacity-40 blur-2xl animate-gradient-x bg-[length:200%_200%]" />
            <div className="absolute inset-0 rounded-[2rem] p-[2px] bg-brand-gradient bg-[length:200%_200%] animate-gradient-x">
              <div className="w-full h-full rounded-[1.9rem] overflow-hidden bg-surface">
                <img
                  src="/images/profile.jpg"
                  alt={`${profile.name}, ${profile.role}`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-5 -left-6 card px-4 py-3 flex items-center gap-3"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <div>
                <p className="text-xs font-semibold text-white leading-none">Open to work</p>
                <p className="text-[10px] text-slate-500 mt-1">Freelance & Full-time</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 0.5 }}
              className="absolute -top-6 -right-4 card px-4 py-3"
            >
              <p className="text-xs font-mono text-accent">{'<MERN />'}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
