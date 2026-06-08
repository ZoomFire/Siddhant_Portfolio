import { motion } from 'framer-motion'

function AnimatedSection({ id, children, className = '' }) {
  return (
    <motion.section
      id={id}
      className={`px-4 py-16 md:py-20 ${className}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}

export default AnimatedSection
