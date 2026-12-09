import { motion, useReducedMotion } from 'framer-motion'

export default function Section({ id, title, intro, children }) {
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
        <h2 id={`${id}-t`} className="text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-lg text-muted">{intro}</p>}
        <div className="mt-12">{children}</div>
      </motion.div>
    </section>
  )
}
