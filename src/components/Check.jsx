import { motion, useReducedMotion } from 'framer-motion'

// Círculo de tarea al estilo HomeOps. `done` lo marca; `inView` lo marca al aparecer en pantalla.
export default function Check({ done = true, inView = false, size = 26, progress = false, className = '' }) {
  const reduce = useReducedMotion()
  const anim = (to) => (reduce ? { animate: to } : inView
    ? { initial: 'off', whileInView: to, viewport: { once: true, margin: '-60px' } }
    : { initial: 'off', animate: to })
  if (progress) {
    // Tarea en curso: anillo a medio llenar
    return (
      <svg width={size} height={size} viewBox="0 0 26 26" className={`shrink-0 ${className}`} aria-hidden>
        <circle cx="13" cy="13" r="11" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" className="text-caramel" />
        <motion.circle cx="13" cy="13" r="11" fill="none" strokeWidth="2.4" strokeLinecap="round" className="stroke-caramel"
          style={{ rotate: -90, transformOrigin: '50% 50%' }}
          variants={{ off: { pathLength: 0 }, on: { pathLength: 0.6, transition: { duration: 1, ease: 'easeOut' } } }} {...anim('on')} />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" className={`shrink-0 ${className}`} aria-hidden>
      <motion.circle cx="13" cy="13" r="11.5"
        variants={{ off: { fill: 'rgba(184,115,58,0)', stroke: 'rgba(43,29,20,.25)' }, on: { fill: 'rgba(184,115,58,1)', stroke: 'rgba(184,115,58,1)', transition: { duration: 0.35 } } }}
        strokeWidth="1.5" {...anim(done ? 'on' : 'off')} />
      <motion.path d="M8 13.5l3.3 3.2L18 9.8" fill="none" stroke="#FFFDF9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
        variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { duration: 0.4, delay: 0.25 } } }} {...anim(done ? 'on' : 'off')} />
    </svg>
  )
}
