import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import Section from './Section'
import { experience, education, languages } from '../data/site'

function Row({ i, compact = false }) {
  return (
    <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="font-semibold text-ink">{i.title}</p>
        <p className="text-sm text-muted">{i.place}</p>
        {!compact && i.detail && <p className="mt-2 max-w-xl text-sm text-body">{i.detail}</p>}
      </div>
      {i.date && <p className="shrink-0 text-sm text-muted">{i.date}</p>}
    </div>
  )
}

function List({ title, items }) {
  return (
    <div>
      <h3 className="mb-4 text-xl font-medium text-ink">{title}</h3>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {items.map((i) => <li key={i.title}><Row i={i} /></li>)}
      </ul>
    </div>
  )
}

// Lista plegable: muestra `limit` filas compactas y un botón «Ver todas» que despliega el resto con detalle.
function Collapsible({ title, items, limit = 1 }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const rest = items.slice(limit)
  return (
    <div>
      <h3 className="mb-4 text-lg font-medium text-ink">{title}</h3>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {items.slice(0, limit).map((i) => <li key={i.title}><Row i={i} compact={!open} /></li>)}
        <AnimatePresence initial={false}>
          {open && rest.map((i, n) => (
            <motion.li key={i.title}
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1, transition: { duration: 0.4, delay: n * 0.04, ease: [0.22, 1, 0.36, 1] } }}
              exit={reduce ? undefined : { height: 0, opacity: 0, transition: { duration: 0.25 } }}
              className="overflow-hidden">
              <Row i={i} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {rest.length > 0 && (
        <div className="mt-4 text-center">
          <button onClick={() => setOpen(!open)} aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink">
            {open ? 'Ver menos' : `Ver todas (${items.length})`}
            <FiChevronDown aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  const main = education.filter((e) => e.main)
  const secondary = education.filter((e) => !e.main)
  return (
    <Section id="experiencia" title="Experiencia y formación">
      <div className="grid gap-12">
        <List title="Experiencia" items={experience} />
        <div>
          <h3 className="mb-4 text-xl font-medium text-ink">Formación</h3>
          {main.map((e) => (
            <div key={e.title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-ink">{e.title}</p>
                  <p className="text-sm text-muted">{e.place}</p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />{e.date}
                </span>
              </div>
              {e.detail && <p className="mt-3 max-w-2xl text-body">{e.detail}</p>}
            </div>
          ))}
          <div className="mt-8">
            <Collapsible title="Cursos y certificaciones" items={secondary} limit={1} />
          </div>
        </div>
        <List title="Idiomas" items={languages} />
      </div>
    </Section>
  )
}
