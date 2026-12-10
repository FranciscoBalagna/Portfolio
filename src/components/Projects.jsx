import { FiChevronRight, FiFolder, FiLock } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import Section from './Section'
import { projects } from '../data/projects'

const base = import.meta.env.BASE_URL

function Cover({ p, featured }) {
  if (p.image) return <img src={`${base}${p.image}`} alt={`Captura de ${p.name}`} loading="lazy" className="zoom h-full w-full object-cover object-top" />
  // Portada neutra al estilo de las páginas de producto de Apple: fondo suave y el icono como único punto de color.
  if (p.icon) return (
    <div className="flex h-full flex-col items-center justify-center gap-5 bg-[radial-gradient(120%_90%_at_50%_0%,#FFFFFF_0%,#F3F1EE_55%,#E9E6E1_100%)] px-6 text-center">
      <img src={`${base}${p.icon}`} alt="" loading="lazy" className={`zoom rounded-[1.6rem] shadow-[0_18px_40px_-14px_rgba(30,60,140,0.45)] ${featured ? 'h-28 w-28' : 'h-20 w-20'}`} />
      <div>
        <p className="text-2xl font-semibold tracking-tight text-ink">{p.name}</p>
        {p.tagline && <p className="mt-1 text-sm text-muted">{p.tagline}</p>}
      </div>
    </div>
  )
  return <div className="flex h-full items-center justify-center bg-latte text-caramel"><FiFolder size={36} aria-hidden /></div>
}

export default function Projects() {
  return (
    <Section id="proyectos" title="Proyectos" intro="Lo que construyo mientras aprendo.">
      <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => {
          const featured = i === 0
          const href = p.page || p.demo || p.github
          const external = !p.page
          return (
            <li key={p.name} className={`card-plain group flex flex-col `}>
              <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} aria-label={`Abrir ${p.name}`} className="card relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
                <Cover p={p} featured={featured} />
                {p.badge && (
                  <span className="glass absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden />{p.badge}
                  </span>
                )}
              </a>
              <div className="flex flex-1 flex-col px-1 pt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted">{p.tag}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => <li key={t} className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-xs font-medium text-body">{t}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {href && <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="link-more">{p.page ? 'Ver presentación' : 'Ver proyecto'}<FiChevronRight aria-hidden /></a>}
                  {p.github && p.demo && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"><FaGithub aria-hidden />Código</a>}
                  {p.note && <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted"><FiLock aria-hidden />{p.note}</span>}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
