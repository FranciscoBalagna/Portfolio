import { motion, useReducedMotion } from 'framer-motion'

export default function Section({ id, title, intro, children, center = false }) {
  const reduce = useReducedMotion()
  return (
    <section id={id} className="border-t border-line" aria-labelledby={`${id}-t`}>
      <motion.div
        className="mx-auto max-w-5xl px-6 py-20"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <div className={center ? 'text-center' : ''}>
          <h2 id={`${id}-t`} className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
          {intro && <p className={`mt-3 max-w-xl text-muted ${center ? 'mx-auto' : ''}`}>{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </motion.div>
    </section>
  )
}
