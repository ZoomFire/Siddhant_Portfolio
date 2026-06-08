import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import { socialLinks } from '../data/socialLinks'

const dashboardStats = [
  ['400+', 'LeetCode Problems'],
  ['AWS', 'Certified'],
  ['8+', 'AI Projects'],
  ['M.Tech', 'Data Science'],
  ['B.Tech', 'CSE'],
  ['Full Stack', 'Developer'],
]

const techChips = ['React', 'FastAPI', 'Python', 'Django', 'AWS', 'RAG', 'Agentic AI']

function Hero() {
  const github = socialLinks.find((link) => link.label === 'GitHub')
  const linkedin = socialLinks.find((link) => link.label === 'LinkedIn')

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 pb-20 pt-32 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.35),transparent_28%),radial-gradient(circle_at_88%_8%,rgba(16,185,129,0.22),transparent_28%),linear-gradient(135deg,#0F172A_0%,#111827_52%,#020617_100%)]" />
      <div className="animated-grid absolute inset-0 opacity-25" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -right-28 bottom-8 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="mb-5 inline-flex items-center rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-100">
            Open to Software Developer Roles
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Siddhant Awasthi
          </h1>
          <p className="mt-4 bg-gradient-to-r from-blue-300 via-indigo-300 to-emerald-300 bg-clip-text text-3xl font-black text-transparent sm:text-4xl">
            Software Developer & AI Builder
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            I build full-stack applications, AI-powered systems, and real-world
            software solutions using React, FastAPI, Django, Python, RAG, and
            Agentic AI.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="glow-button inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-bold text-white transition hover:-translate-y-1"
            >
              View Projects <FiArrowRight />
            </a>
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-slate-900"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-slate-900"
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-5 py-3 font-bold text-emerald-100 transition hover:-translate-y-1 hover:bg-emerald-400 hover:text-slate-950"
            >
              <FiMail /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-200">
                Profile Dashboard
              </p>
              <h2 className="mt-2 text-2xl font-black">Developer snapshot</h2>
            </div>
            <div className="flex gap-2">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-amber-400" />
              <span className="size-3 rounded-full bg-emerald-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {dashboardStats.map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.08] p-3 sm:p-4"
              >
                <p className="text-xl font-black text-white sm:text-2xl">{value}</p>
                <p className="mt-1 text-sm text-slate-300">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/45 p-4">
            <p className="mb-3 text-sm font-bold text-slate-300">Tech focus</p>
            <div className="flex flex-wrap gap-2">
              {techChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-900"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
