import { skillCategories } from '../data/skills'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

function Skills() {
  return (
    <AnimatedSection id="skills" className="bg-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technical command center"
          description="Dense, recruiter-friendly skill categories with every major tool visible at a glance."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="text-xl font-black text-slate-950">
                  {category.category}
                </h3>
                <span className="h-2 w-20 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm"
                    >
                      <Icon className="text-blue-600" />
                      {skill.name}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Skills
