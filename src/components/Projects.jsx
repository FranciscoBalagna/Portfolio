import { motion } from 'framer-motion'
import { FiArrowUpRight, FiFolder } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import Section from './Section'
import { projects } from '../data/projects'

const base = import.meta.env.BASE_URL

export default function Projects() {
  return (
    <Section id="proyectos" title="Proyectos" intro="Lo que construyo mientras aprendo." center>
      <ul className={`grid gap-x-8 gap-y-12 ${projects.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}>
        {projects.map((p) => {
          const href = p.demo || p.github
          return (
            <li key={p.name}>
              <motion.a href={href} target="_blank" rel="noreferrer" whileHover={{ y: -4 }}
                className="group relative block overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
                {p.image
                  ? <img src={`${base}${p.image}`} alt={`Captura de ${p.name}`} loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                  : <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand/10 to-violet/20 text-brand"><FiFolder size={36} aria-hidden /></div>}
                {p.badge && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink shadow-sm backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />{p.badge}
                  </span>
                )}
              </motion.a>
              <div className="mt-4 flex items-start justify-between gap-4 px-1">
                <div>
                  <h3 className="text-lg font-medium text-ink">{p.name}</h3>
                  <p className="text-sm text-muted">{p.tag}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4 text-sm font-medium">
                  {p.github && p.demo && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-ink" aria-label={`Código de ${p.name}`}><FaGithub aria-hidden />Código</a>}
                  <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink hover:underline"><FiArrowUpRight aria-hidden />Ver proyecto</a>
                </div>
              </div>
              <p className="mt-2 px-1 text-sm text-muted">{p.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2 px-1">
                {p.tech.map((t) => <li key={t} className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-medium text-body">{t}</li>)}
              </ul>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
