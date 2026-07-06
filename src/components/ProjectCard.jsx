import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="card glass-hover overflow-hidden h-full flex flex-col group"
      >
        <div
          className={`relative h-52 sm:h-60 bg-gradient-to-br ${project.accent} flex items-center justify-center overflow-hidden rounded-t-[1.25rem]`}
          style={{ transform: 'translateZ(30px)' }}
        >
          <div className="absolute inset-0 bg-bg/30" />

          <img
            src={project.image || '/images/portfolio.png'}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-300 ease-out group-hover:scale-[1.08]"
            loading="lazy"
          />

          <div className="absolute inset-0 transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-60 bg-black" />

          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {project.featured && (
            <span className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest bg-white/15 backdrop-blur px-3 py-1 rounded-full text-white z-10">
              Featured
            </span>
          )}

          <div className="absolute inset-0 flex items-center justify-center gap-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 py-2 px-4"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex items-center gap-2 py-2 px-4"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1" style={{ transform: 'translateZ(20px)' }}>
          <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed flex-1">{project.description}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-200 border border-white/15 rounded-full py-2.5 hover:border-white/30 hover:bg-white/5 transition-colors"
            >
              <Github size={16} /> Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-medium text-white rounded-full py-2.5 bg-brand-gradient bg-[length:200%_200%] hover:animate-gradient-x shadow-glow"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

