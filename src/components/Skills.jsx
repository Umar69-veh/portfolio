import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Server, Wrench } from 'lucide-react'
import Reveal from './Reveal'
import { skills } from '../data/data'

const icons = { Frontend: Code2, Backend: Server, Tools: Wrench }

export default function Skills() {
  const categories = Object.keys(skills)
  const [active, setActive] = useState(categories[0])

  return (
    <section id="skills" className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Skills</p>
          <h2 className="section-heading">
            My <span className="gradient-text">technical toolkit</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Technologies I use to design, build, and ship complete web applications.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="flex justify-center gap-2 mt-10 flex-wrap">
          {categories.map((cat) => {
            const Icon = icons[cat] || Wrench
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                  active === cat ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active === cat && (
                  <motion.span
                    layoutId="skills-pill"
                    className="absolute inset-0 rounded-full bg-brand-gradient"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <Icon size={16} className="relative z-10" />
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-5 mt-12 max-w-3xl mx-auto">
        {skills[active].map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card glass-hover p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="font-medium text-white text-sm">{skill.name}</p>
              <span className="font-mono text-xs text-accent">{skill.level}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-brand-gradient"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
