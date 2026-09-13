import { motion } from 'framer-motion'
import { Compass, Layout, Code2, Rocket, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const steps = [
  {
    num: '01',
    title: 'Discovery & Architecture',
    icon: Compass,
    image: '/images/process-discovery.png',
    desc: 'We map out your business goals, target audience, and select the optimal full-stack architecture (Next.js / MERN / Supabase) for your product.',
  },
  {
    num: '02',
    title: 'UI/UX & Prototyping',
    icon: Layout,
    image: '/images/process-design.png',
    desc: 'Crafting pixel-perfect, glassmorphic dark/light UI mockups tailored to your brand identity, optimized for maximum user conversion.',
  },
  {
    num: '03',
    title: 'Agile Full-Stack Build',
    icon: Code2,
    image: '/images/process-development.png',
    desc: 'Writing clean, scalable code with secure REST APIs, robust database schemas, responsive micro-animations, and live milestone updates.',
  },
  {
    num: '04',
    title: 'Testing, Launch & Support',
    icon: Rocket,
    image: '/images/process-launch.png',
    desc: 'Rigorous testing, SEO & page speed optimization, production deployment to Vercel/Netlify, plus 30 days of free technical support.',
  },
]

export default function WorkProcess() {
  return (
    <section id="process" className="relative py-28 container-pad">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">How I Work</p>
          <h2 className="section-heading">
            A simple, transparent <span className="gradient-text">4-step process</span>
          </h2>
          <p className="mt-4 text-slate-400">
            From initial concept to production launch — here is how we bring your web project to life without friction.
          </p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="card glass-hover overflow-hidden relative flex flex-col justify-between group h-full"
            >
              {/* Top Image Banner */}
              <div className="relative h-40 w-full overflow-hidden bg-white/5">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1626] via-[#0e1626]/40 to-transparent" />
                <span className="absolute top-3 right-3 font-display text-2xl font-bold text-white/50 group-hover:text-white/80 transition-colors">
                  {step.num}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent mb-4 group-hover:bg-brand-gradient group-hover:text-white transition-all duration-300">
                    <Icon size={18} />
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-primary mb-1">Step {step.num}</p>
                  <h3 className="font-semibold text-white text-base sm:text-lg">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center text-xs font-medium text-slate-400 group-hover:text-white transition-colors">
                  <span>Phase {i + 1}</span>
                  <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
