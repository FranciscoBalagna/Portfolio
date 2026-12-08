import { motion, useReducedMotion } from 'framer-motion'
import Check from './Check'

// Cada sección se «marca» como tarea hecha al llegar a ella, como en HomeOps.
export default function Section({ id, eyebrow, title, intro, children }) {
  const reduce = useReducedMotion()
  return (
    <section id={id} aria-labelledby={`${id}-t`}>
      <motion.div
        className="mx-auto max-w-5xl px-5 py-20 sm:px-6 md:py-28"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {eyebrow && (
          <p className="flex items-center gap-2 text-sm font-medium text-caramel">
            <Check inView size={18} />{eyebrow}
          </p>
        )}
        <h2 id={`${id}-t`} className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-lg text-muted">{intro}</p>}
        <div className="mt-12">{children}</div>
      </motion.div>
    </section>
  )
}
