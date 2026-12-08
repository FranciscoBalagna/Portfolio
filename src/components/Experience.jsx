import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import Section from './Section'
import Check from './Check'
import { experience, education, languages } from '../data/site'

const cardTitle = 'font-serif text-lg italic text-caramel-dark'

function Item({ i, done = true, compact = false }) {
  return (
    <div className="flex gap-3 py-4">
      <Check done={done} progress={!done} size={22} className="mt-0.5" />
      <div className="flex-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="font-semibold text-ink">{i.title}</p>
          {i.date && <p className="shrink-0 text-xs font-medium text-muted">{i.date}</p>}
        </div>
        <p className="text-sm text-muted">{i.place}</p>
        {!compact && i.detail && <p className="mt-2 text-sm leading-relaxed text-body">{i.detail}</p>}
      </div>
    </div>
  )
}

// Cursos plegables: uno visible y «Ver todas» despliega el resto.
function Courses({ items, limit = 1 }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  return (
    <div className="glass rounded-[2rem] p-6 md:col-span-4">
      <p className={cardTitle}>Cursos y certificaciones</p>
      <ul className="mt-1 divide-y divide-line">
        {items.slice(0, limit).map((i) => <li key={i.title}><Item i={i} compact={!open} /></li>)}
        <AnimatePresence initial={false}>
          {open && items.slice(limit).map((i, n) => (
            <motion.li key={i.title} className="overflow-hidden"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1, transition: { duration: 0.45, delay: n * 0.05, ease: [0.22, 1, 0.36, 1] } }}
              exit={reduce ? undefined : { height: 0, opacity: 0, transition: { duration: 0.25 } }}>
              <Item i={i} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {items.length > limit && (
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn mt-2 bg-white/70 px-4 py-2 text-ink">
          {open ? 'Ver menos' : `Ver todas (${items.length})`}
          <FiChevronDown aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
    </div>
  )
}

export default function Experience() {
  const main = education.find((e) => e.main)
  const secondary = education.filter((e) => !e.main)
  return (
    <Section id="recorrido" eyebrow="Mi recorrido" title="Experiencia y formación" intro="Lo hecho, lo que está en marcha y lo que viene.">
      <div className="grid gap-4 md:grid-cols-6">
        {main && (
          <div className="glass rounded-[2rem] p-6 md:col-span-3">
            <p className={cardTitle}>Formación principal</p>
            <Item i={main} done={false} />
          </div>
        )}
        <div className="glass rounded-[2rem] p-6 md:col-span-3">
          <p className={cardTitle}>Experiencia</p>
          {experience.map((e) => <Item key={e.title} i={e} done={false} />)}
        </div>
        <Courses items={secondary} />
        <div className="glass rounded-[2rem] p-6 md:col-span-2">
          <p className={cardTitle}>Idiomas</p>
          <ul className="mt-3 space-y-4">
            {languages.map((l) => (
              <li key={l.title}>
                <div className="flex justify-between text-sm"><span className="font-semibold text-ink">{l.title}</span><span className="text-muted">{l.place}</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.div className="h-full rounded-full bg-caramel" initial={{ width: 0 }} whileInView={{ width: `${l.level}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut' }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
