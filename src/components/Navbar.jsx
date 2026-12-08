import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { nav, site } from '../data/site'
import useActiveSection from '../hooks/useActiveSection'

const ids = nav.map(([id]) => id)
const icon = 'flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white transition-transform hover:-translate-y-0.5'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const link = (id) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active === id ? 'text-ink' : 'text-muted hover:text-ink'}`
  return (
    <header className="sticky top-3 z-40 px-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-line bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur" aria-label="Principal">
        <a href="#top" className="leading-tight">
          <span className="block font-semibold italic text-ink">{site.shortName}</span>
          <span className="block text-xs text-muted">{site.role}</span>
        </a>
        <ul className="hidden gap-1 md:flex">
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={link(id)} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={icon} aria-label="LinkedIn"><FaLinkedin aria-hidden /></a>
          <a href={site.github} target="_blank" rel="noreferrer" className={icon} aria-label="GitHub"><FaGithub aria-hidden /></a>
          <button className="ml-1 rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-5xl rounded-2xl border border-line bg-white px-3 py-2 shadow-sm md:hidden">
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block ${link(id)}`}>{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
