import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { experience } from '../data/data'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Journey</p>
          <h2 className="section-heading">
            My <span className="gradient-text">experience timeline</span>
          </h2>
        </Reveal>
      </div>

      <div className="relative max-w-3xl mx-auto mt-16">
        <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent sm:-translate-x-1/2" />

        <div className="space-y-12">
          {experience.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className={`relative flex sm:items-center gap-6 sm:gap-0 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 w-8 h-8 rounded-full bg-bg border-2 border-primary flex items-center justify-center z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gradient" />
              </div>

              <div className="hidden sm:block sm:w-1/2" />

              <div className="pl-14 sm:pl-0 sm:w-1/2">
                <div className={`card glass-hover p-6 ${i % 2 === 0 ? 'sm:mr-10' : 'sm:ml-10'}`}>
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                  <h3 className="font-semibold text-white text-lg mt-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">{item.org}</p>
                  <p className="text-sm text-slate-500 mt-3 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
