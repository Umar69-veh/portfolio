import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container-pad flex items-center justify-between">
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-white glass rounded-full px-4 py-2 sm:hidden"
        >
          U<span className="gradient-text">F</span>
        </a>
        <a
          href="#home"
          className="hidden sm:inline-flex font-display text-lg font-semibold tracking-tight text-white"
        >
          {profile.name.split(' ')[0]}<span className="gradient-text">.dev</span>
        </a>

        <nav
          className={`hidden md:flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-300 ${
            scrolled ? 'glass' : ''
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative px-4 py-2 text-sm rounded-full transition-colors duration-300 ${
                active === link.href ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 text-xs">
          Let's Talk
        </a>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden glass rounded-full p-2.5 text-white"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-end container-pad pt-5">
              <button onClick={() => setOpen(false)} className="glass rounded-full p-2.5 text-white" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <motion.nav
              className="flex flex-col items-center justify-center gap-8 h-[70vh]"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                  className="font-display text-3xl text-slate-200 hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
