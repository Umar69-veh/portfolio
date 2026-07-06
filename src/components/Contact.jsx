import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
import MagneticButton from './MagneticButton'
import { profile } from '../data/data'
import { sendContactEmail } from '../utils/sendContactEmail'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return

    try {
      setSending(true)
      setError(null)
      await sendContactEmail({
        name: form.name,
        email: form.email,
        message: form.message,
      })
      setSent(true)
      setTimeout(() => setSent(false), 4000)
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setError(err?.message || 'Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const info = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: 'GitHub', value: '@umar69-veh', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'Umar Saleem', href: profile.linkedin },

    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ]

  return (
    <section id="contact" className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Contact</p>
          <h2 className="section-heading">
            Let's build something <span className="gradient-text">great together</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Have a project in mind? Fill out the form or reach out directly — I usually reply within a day.
          </p>
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 mt-14 max-w-5xl mx-auto">
        <Reveal>
          <div className="card p-8 h-full flex flex-col gap-6">
            {info.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="text-white font-medium hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={handleSubmit} className="card p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wide">Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-primary/60 focus:bg-white/[0.05] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wide">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-primary/60 focus:bg-white/[0.05] transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wide">Message</label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell me about your project..."
                className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-primary/60 focus:bg-white/[0.05] transition-colors resize-none"
              />
            </div>

            <MagneticButton
              as="button"
              type="submit"
              className="btn-primary w-full sm:w-auto"
              disabled={sending}
            >
              {sent ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                  <CheckCircle2 size={16} /> Message Sent
                </motion.span>
              ) : (
                <span className="flex items-center gap-2">
                  {sending ? 'Sending...' : 'Send Message'} <Send size={16} />
                </span>
              )}
            </MagneticButton>

            {error ? (
              <p className="text-sm text-red-400 text-center">{error}</p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
