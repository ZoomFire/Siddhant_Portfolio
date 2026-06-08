import { useMemo, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiCheckCircle, FiExternalLink } from 'react-icons/fi'
import { projectCategories, projects } from '../data/projects'
import AnimatedSection from './AnimatedSection'

function ProjectCard({ project, index, featured }) {
  const visibleFeatures = featured ? project.features.slice(0, 5) : project.features.slice(0, 4)

  return (
    <article
      className={`rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-blue-300/40 ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-4xl font-black text-white/15">0{index + 1}</p>
          <span className="mt-2 inline-flex rounded-full bg-emerald-400/12 px-3 py-1 text-xs font-black text-emerald-200">
            {project.category}
          </span>
        </div>
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-400 shadow-lg shadow-blue-500/20" />
      </div>

      <h3 className={`${featured ? 'text-3xl' : 'text-2xl'} font-black text-white`}>
        {project.title}
      </h3>
      <p className="mt-4 leading-7 text-slate-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className={`mt-5 grid gap-2 text-sm text-slate-300 ${featured ? 'md:grid-cols-2' : ''}`}>
        {visibleFeatures.map((feature) => (
          <li key={feature} className="flex gap-2">
            <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-300" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-500"
        >
          <FaGithub className="text-lg text-white" />
          <span className="text-white">GitHub</span>
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white hover:text-slate-950"
        >
          <FiExternalLink /> View Details
        </a>
      </div>
    </article>
  )
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((project) => project.categories.includes(activeCategory))
  }, [activeCategory])

  return (
    <AnimatedSection id="projects" className="bg-[#0F172A] text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-emerald-300">
            Projects
          </p>
          <h2 className="text-4xl font-black tracking-tight md:text-6xl">
            Case-study style project showcase
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Bento cards with visible descriptions, stack, features, and GitHub
            links for fast recruiter scanning.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                activeCategory === category
                  ? 'bg-white text-slate-950'
                  : 'border border-white/10 bg-white/8 text-slate-300 hover:bg-white/15'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Projects
