import { Award, Target, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { profile, highlights, strengths } from '../data/data'

export default function About() {
  return (
    <section id="about" className="relative py-28 container-pad">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <Reveal>
            <p className="section-eyebrow">
              <Sparkles size={14} /> About Me
            </p>
            <h2 className="section-heading">
              Turning ideas into <span className="gradient-text">reliable software</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-slate-400 leading-relaxed text-base sm:text-lg">
              {profile.summary} I specialize in shipping modern full-stack web applications for clients worldwide, delivering clean code, fast turnaround, and intuitive user experiences.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 card p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  {highlights.map((h) => (
                    <div key={h.title}>
                      <p className="font-semibold text-white">{h.title}</p>
                      <p className="text-sm text-slate-400 mt-0.5">{h.subtitle}</p>
                      <p className="text-xs text-slate-500 mt-1 font-mono">{h.period}</p>
                      <p className="text-sm text-slate-400 mt-2">{h.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-6 card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
                <Target size={20} />
              </div>
              <div>
                <p className="font-semibold text-white">Career Goal</p>
                <p className="text-sm text-slate-400 mt-2">
                  Grow into a senior full stack role, ship products used by real people, and
                  keep building a freelance portfolio clients can trust.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="card glass-hover p-6 h-full">
                <div className="w-10 h-10 rounded-lg bg-brand-gradient flex items-center justify-center text-white font-display font-semibold text-sm">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="font-semibold text-white mt-4">{s.title}</p>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
