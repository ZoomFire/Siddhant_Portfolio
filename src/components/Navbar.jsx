import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMenu, FiX } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { socialLinks } from '../data/socialLinks'

const navItems = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'certifications',
  'activities',
  'contact',
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const github = socialLinks.find((link) => link.label === 'GitHub')
  const linkedin = socialLinks.find((link) => link.label === 'LinkedIn')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const current = navItems.findLast((item) => {
        const section = document.getElementById(item)
        return section && section.offsetTop - 120 <= window.scrollY
      })
      if (current) setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-3">
      <motion.nav
        className={`mx-auto flex h-[72px] max-w-7xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 md:px-5 ${
          scrolled
            ? 'border-slate-200 bg-white/90 text-slate-900 shadow-xl shadow-slate-900/10 backdrop-blur-xl'
            : 'border-white/10 bg-slate-950/45 text-white backdrop-blur-xl'
        }`}
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <a href="#home" className="text-base font-black sm:text-lg">
          Siddhant<span className={scrolled ? 'text-blue-600' : 'text-emerald-300'}>.dev</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`rounded-full px-3 py-2 text-sm font-semibold capitalize transition ${
                active === item
                  ? scrolled
                    ? 'bg-blue-50 text-blue-700'
                    : 'bg-white/10 text-white'
                  : scrolled
                    ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {[github, linkedin].filter(Boolean).map((link) => {
            const Icon = link.label === 'GitHub' ? FaGithub : FaLinkedin
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className={`grid size-10 place-items-center rounded-full border text-lg transition hover:-translate-y-0.5 ${
                  scrolled
                    ? 'border-slate-200 bg-white text-slate-700 hover:bg-blue-600 hover:text-white'
                    : 'border-white/10 bg-white/10 text-white hover:bg-white hover:text-slate-950'
                }`}
              >
                <Icon />
              </a>
            )
          })}
        </div>

        <button
          type="button"
          className={`grid size-10 place-items-center rounded-full border text-xl lg:hidden ${
            scrolled
              ? 'border-slate-200 bg-white text-slate-800'
              : 'border-white/10 bg-white/10 text-white'
          }`}
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </motion.nav>

      {open && (
        <motion.div
          className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-2xl border border-slate-200 bg-white/95 p-3 text-slate-900 shadow-2xl backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="rounded-xl px-4 py-3 text-sm font-semibold capitalize text-slate-700 transition hover:bg-slate-100"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[github, linkedin].filter(Boolean).map((link) => {
              const Icon = link.label === 'GitHub' ? FaGithub : FaLinkedin
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800"
                >
                  <Icon /> {link.label}
                </a>
              )
            })}
          </div>
        </motion.div>
      )}
    </header>
  )
}

export default Navbar
