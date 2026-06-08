import { useState } from 'react'
import { FiCopy, FiSend } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import { socialLinks } from '../data/socialLinks'
import AnimatedSection from './AnimatedSection'

const initialForm = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [success, setSuccess] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSuccess(true)
    setForm(initialForm)
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <AnimatedSection id="contact" className="bg-[#111827] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-emerald-300">
            Contact
          </p>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Reach out for software developer roles, AI projects, full-stack
            systems, or collaboration opportunities.
          </p>

          <button
            type="button"
            onClick={copyEmail}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-950 transition hover:-translate-y-1"
          >
            <FiCopy /> {copied ? 'Email Copied' : 'Copy Email'}
          </button>

          <div className="mt-6 grid gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 p-4 font-semibold text-slate-200 transition hover:bg-white/12"
                >
                  <Icon className="text-xl text-emerald-300" />
                  {link.label === 'Email' ? profile.email : link.label}
                </a>
              )
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {['name', 'email'].map((field) => (
              <label key={field} className="grid gap-2">
                <span className="text-sm font-bold capitalize text-slate-300">
                  {field}
                </span>
                <input
                  required
                  name={field}
                  type={field === 'email' ? 'email' : 'text'}
                  value={form[field]}
                  onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-300"
                  placeholder={`Your ${field}`}
                />
              </label>
            ))}
          </div>
          <label className="mt-4 grid gap-2">
            <span className="text-sm font-bold text-slate-300">Subject</span>
            <input
              required
              name="subject"
              value={form.subject}
              onChange={(event) => setForm({ ...form, subject: event.target.value })}
              className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-300"
              placeholder="Project or role"
            />
          </label>
          <label className="mt-4 grid gap-2">
            <span className="text-sm font-bold text-slate-300">Message</span>
            <textarea
              required
              name="message"
              rows="5"
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="resize-none rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-300"
              placeholder="Tell me what you are building"
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-3 font-black text-white transition hover:-translate-y-1"
          >
            Send Message <FiSend />
          </button>
          {success && (
            <p className="mt-4 rounded-2xl bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-200">
              Message ready. Email backend is intentionally not connected.
            </p>
          )}
        </form>
      </div>
    </AnimatedSection>
  )
}

export default Contact
