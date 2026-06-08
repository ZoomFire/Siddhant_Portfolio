import { FiUsers } from 'react-icons/fi'
import { activities } from '../data/activities'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

function Activities() {
  return (
    <AnimatedSection id="activities" className="bg-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Activities"
          title="Leadership and volunteering"
          description="Community and coordination experience that shows ownership beyond technical project work."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {activities.map((activity, index) => (
            <div
              key={activity.title}
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-2xl text-emerald-600">
                  <FiUsers />
                </div>
                <span className="text-3xl font-black text-slate-200">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-950">
                {activity.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-700">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default Activities
