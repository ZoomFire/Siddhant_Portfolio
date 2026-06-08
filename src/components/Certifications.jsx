import { FiExternalLink } from 'react-icons/fi'
import { certifications } from '../data/certifications'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

const leetcodeTopics = [
  'Dynamic Programming',
  'Binary Search',
  'Greedy',
  'Arrays',
  'Strings',
  'Hashing',
  'Recursion',
  'Linked Lists',
  'Matrices',
  'Two Pointers',
]

function Certifications() {
  return (
    <AnimatedSection id="certifications" className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Proof of cloud and DSA strength"
          description="Two strong signals for software roles: cloud fundamentals and consistent algorithmic practice."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {certifications.slice(0, 2).map((certification) => {
            const Icon = certification.icon
            const isLeetCode = certification.title === 'LeetCode'
            return (
              <div
                key={certification.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/6"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="grid size-14 place-items-center rounded-2xl bg-blue-50 text-3xl text-blue-600">
                    <Icon />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-black text-emerald-700">
                    {certification.issueDate}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-950">
                  {certification.title}
                </h3>
                <p className="mt-2 font-semibold text-slate-600">
                  {certification.organization}
                </p>
                <p className="mt-4 leading-7 text-slate-700">
                  {certification.description}
                </p>

                {isLeetCode && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {leetcodeTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-indigo-600"
                  >
                    View Certificate <FiExternalLink />
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Certifications
