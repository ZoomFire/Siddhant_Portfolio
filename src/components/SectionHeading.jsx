import { motion } from 'framer-motion'

function SectionHeading({
  label,
  eyebrow,
  title,
  subtitle,
  description,
  dark = false,
}) {
  const headingLabel = label || eyebrow
  const headingSubtitle = subtitle || description

  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
    >
      <p className={`text-sm font-semibold uppercase tracking-widest ${dark ? 'text-emerald-300' : 'text-blue-600'}`}>
        {headingLabel}
      </p>
      <h2 className={`mt-3 text-3xl font-bold md:text-5xl ${dark ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      {headingSubtitle && (
        <p className={`mx-auto mt-4 max-w-2xl text-base leading-8 md:text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
          {headingSubtitle}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
