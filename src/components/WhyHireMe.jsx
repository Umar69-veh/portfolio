import { Code2, Zap, Smartphone, Sparkles, TrendingUp, HeartHandshake } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { whyHireMe } from '../data/data'

const icons = { Code2, Zap, Smartphone, Sparkles, TrendingUp, HeartHandshake }

export default function WhyHireMe() {
  return (
    <section className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Why Hire Me</p>
          <h2 className="section-heading">
            Reasons clients <span className="gradient-text">choose to work with me</span>
          </h2>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {whyHireMe.map((item, i) => {
          const Icon = icons[item.icon]
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="text-center card glass-hover p-8"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-gradient flex items-center justify-center text-white shadow-glow mb-5">
                <Icon size={24} />
              </div>
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
