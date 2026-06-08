import { FiAward, FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import AnimatedSection from './AnimatedSection'
import SectionHeading from './SectionHeading'

const stats = [
  ['400+', 'LeetCode', FiTrendingUp],
  ['AWS', 'Certified', FiAward],
  ['3', 'AI Projects', FiCpu],
  ['Full Stack', 'Developer', FiCode],
]

const highlights = [
  'M.Tech Data Science and Engineering student',
  'B.Tech Computer Science and Engineering graduate',
  'Builds React, FastAPI, Django, Python, RAG, and Agentic AI projects',
  'Strong DSA foundation with 400+ LeetCode problems solved in C++',
]

function About() {
  return (
    <AnimatedSection id="about" className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Developer profile with AI depth"
          description="A concise snapshot of my background, current focus, and strengths for software development roles."
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 md:p-8">
            <p className="text-lg leading-8 text-slate-700">
              I am {profile.name}, an M.Tech Data Science and Engineering
              student at M. S. Ramaiah University of Applied Sciences,
              Bangalore, and a B.Tech Computer Science and Engineering graduate
              from VIT Bhopal University. I am passionate about full-stack
              development, backend engineering, cloud computing, and AI-powered
              systems.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              I enjoy building real-world software projects using React,
              FastAPI, Django, Python, AI, NLP, RAG, and Agentic AI. I have
              completed the AWS Certified Cloud Practitioner certification and
              solved 400+ LeetCode problems in C++, strengthening my data
              structures and algorithms skills.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map(([value, label, Icon]) => (
              <div
                key={label}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Icon className="mb-4 text-3xl text-blue-600" />
                <p className="text-2xl font-black text-slate-950">{value}</p>
                <p className="mt-1 font-semibold text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {highlights.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-indigo-100 bg-indigo-50/70 px-5 py-4 font-semibold text-slate-700"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default About
