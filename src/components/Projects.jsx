import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../data/data'

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 container-pad">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="section-eyebrow justify-center">Featured Projects</p>
          <h2 className="section-heading">
            Things I've <span className="gradient-text">built & shipped</span>
          </h2>
          <p className="mt-4 text-slate-400">
            A selection of projects spanning full stack applications and front-end builds.
          </p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
