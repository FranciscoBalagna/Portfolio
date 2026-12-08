import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import Section from './Section'
import Check from './Check'
import { experience, education, languages } from '../data/site'

function Item({ i, done = true, compact = false }) {
  return (
    <div className="flex gap-3 border-b border-line py-5">
      <Check done={done} progress={!done} size={20} className="mt-0.5" />
      <div className="flex-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="font-medium text-ink">{i.title}</p>
          {i.date && <p className="shrink-0 text-sm text-muted">{i.date}</p>}
        </div>
        <p className="text-sm text-muted">{i.place}</p>
        {!compact && i.detail && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-body">{i.detail}</p>}
      </div>
    </div>
  )
}

// Bloque con etiqueta a la izquierda y contenido a la derecha (en móvil, una columna).
function Block({ label, children }) {
  return (
    <div className="grid gap-2 md:grid-cols-[11rem_1fr] md:gap-8">
      <h3 className="pt-5 text-sm font-medium text-muted">{label}</h3>
      <div>{children}</div>
    </div>
  )
}

function Courses({ items, limit = 1 }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  return (
    <>
      <ul>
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
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn mt-4 bg-black/[0.04] px-4 py-2 text-ink hover:bg-black/[0.07]">
          {open ? 'Ver menos' : `Ver todas (${items.length})`}
          <FiChevronDown aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
    </>
  )
}

export default function Experience() {
  const main = education.find((e) => e.main)
  const secondary = education.filter((e) => !e.main)
  return (
    <Section id="recorrido" eyebrow="Recorrido" title="Experiencia y formación">
      <div className="space-y-10">
        <Block label="Formación">{main && <Item i={main} done={false} />}</Block>
        <Block label="Experiencia">{experience.map((e) => <Item key={e.title} i={e} done={false} />)}</Block>
        <Block label="Cursos y certificaciones"><Courses items={secondary} /></Block>
        <Block label="Idiomas">
          <ul>
            {languages.map((l) => (
              <li key={l.title} className="flex items-baseline justify-between border-b border-line py-4 text-[15px]">
                <span className="font-medium text-ink">{l.title}</span><span className="text-muted">{l.place}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </Section>
  )
}
