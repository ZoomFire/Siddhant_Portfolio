import { useState } from 'react'
import { FiDownload } from 'react-icons/fi'
import { profile } from '../data/portfolio'

function ResumeButton({ compact = false }) {
  const [missing, setMissing] = useState(false)

  const handleDownload = async (event) => {
    setMissing(false)
    if (profile.resumeUrl) return

    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' })
      if (!response.ok) {
        event.preventDefault()
        setMissing(true)
      }
    } catch {
      event.preventDefault()
      setMissing(true)
    }
  }

  return (
    <span className="relative inline-flex">
      <a
        href={profile.resumeUrl || '/resume.pdf'}
        download={profile.resumeUrl ? undefined : 'Siddhant-Awasthi-Resume.pdf'}
        target={profile.resumeUrl ? '_blank' : undefined}
        rel={profile.resumeUrl ? 'noopener noreferrer' : undefined}
        onClick={handleDownload}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1 hover:shadow-fuchsia-500/25 ${
          compact ? 'px-4 py-2 text-sm' : 'px-6 py-3'
        }`}
      >
        {compact ? 'Resume' : 'Download Resume'} <FiDownload />
      </a>
      {missing && (
        <span className="absolute left-0 top-full mt-2 min-w-56 rounded-xl border border-amber-300/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-100 shadow-xl backdrop-blur">
          Resume file is not available yet.
        </span>
      )}
    </span>
  )
}

export default ResumeButton
