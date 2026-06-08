import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { socialLinks } from '../data/socialLinks'

function Footer() {
  const github = socialLinks.find((link) => link.label === 'GitHub')
  const linkedin = socialLinks.find((link) => link.label === 'LinkedIn')

  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white px-4 py-8 text-sm text-slate-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-black text-slate-950">
          Siddhant Awasthi - Software Developer | AI Developer
        </p>
        <div className="flex gap-3">
          {[github, linkedin].filter(Boolean).map((link) => {
            const Icon = link.label === 'GitHub' ? FaGithub : FaLinkedin
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="grid size-10 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-blue-600 hover:text-white"
              >
                <Icon />
              </a>
            )
          })}
        </div>
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
