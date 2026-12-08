import { motion, useReducedMotion } from 'framer-motion'
import Check from './Check'

// Cada sección se «marca» como tarea hecha al llegar a ella, como en HomeOps.
export default function Section({ id, eyebrow, title, intro, children }) {
  const reduce = useReducedMotion()
  return (
    <section id={id} aria-labelledby={`${id}-t`}>
      <motion.div
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-start gap-3">
          <Check inView className="mt-1.5" />
          <div>
            {eyebrow && <p className="font-serif text-lg italic text-caramel-dark">{eyebrow}</p>}
            <h2 id={`${id}-t`} className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
            {intro && <p className="mt-2 max-w-xl text-muted">{intro}</p>}
          </div>
        </div>
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  )
}
