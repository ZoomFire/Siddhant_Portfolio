import { FaGraduationCap } from 'react-icons/fa'
import { education } from '../data/education'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

function Education() {
  return (
    <AnimatedSection id="education" className="bg-[#EEF2FF]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic timeline"
          description="Compact education history with degree, CGPA, and graduation timeline clearly visible."
        />

        <div className="relative grid gap-5">
          <div className="absolute left-5 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-blue-600 to-emerald-500 md:block" />
          {education.map((item) => (
            <div key={item.institution} className="relative md:pl-16">
              <span className="absolute left-1.5 top-6 hidden size-8 rounded-full border-4 border-white bg-blue-600 shadow-lg shadow-blue-500/30 md:block" />
              <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl shadow-indigo-900/6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
                      <FaGraduationCap /> {item.timeline}
                    </div>
                    <h3 className="text-2xl font-black text-slate-950">
                      {item.degree}
                    </h3>
                    <p className="mt-2 text-slate-600">{item.institution}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">
                    <p className="text-sm text-slate-300">CGPA</p>
                    <p className="text-3xl font-black">{item.cgpa}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Education
