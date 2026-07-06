import { MonitorSmartphone, Atom, Layers, Bug, Plug, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { services } from '../data/data'

const icons = { MonitorSmartphone, Atom, Layers, Bug, Plug, Rocket }

export default function Services() {
  return (
    <section id="services" className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Services</p>
          <h2 className="section-heading">
            How I can <span className="gradient-text">help your business</span>
          </h2>
          <p className="mt-4 text-slate-400">
            From a single landing page to a full product build — here's what I offer.
          </p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {services.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="card glass-hover p-7 relative overflow-hidden group"
            >
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-brand-gradient opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-5">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-white text-lg">{s.title}</h3>
              <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">{s.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
