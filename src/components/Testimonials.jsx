import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import { testimonials } from '../data/data'

export default function Testimonials() {
  return (
    <section className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Testimonials</p>
          <h2 className="section-heading">
            What people <span className="gradient-text">say about my work</span>
          </h2>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-14">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="card glass-hover p-7 relative"
          >
            <Quote className="text-primary/40" size={32} />
            <p className="text-sm text-slate-300 mt-4 leading-relaxed italic">"{t.quote}"</p>
            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/10">
              {t.avatar ? (
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-primary/30 shadow-md"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-brand-gradient flex items-center justify-center text-white font-semibold text-sm">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
