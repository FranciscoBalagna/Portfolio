import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { nav, site } from '../data/site'
import useActiveSection from '../hooks/useActiveSection'

const ids = nav.map(([id]) => id)
const icon = 'flex h-9 w-9 items-center justify-center rounded-full text-ink transition-all duration-300 hover:scale-110 hover:bg-ink hover:text-foam'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const link = (id) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${active === id ? 'bg-ink text-foam' : 'text-body hover:bg-white/60'}`
  return (
    <header className="sticky top-3 z-40 px-4">
      <nav className="glass mx-auto flex max-w-[61rem] items-center justify-between rounded-full py-2 pl-5 pr-2" aria-label="Principal">
        <a href="#top" className="flex items-center gap-2 leading-tight">
          <span className="font-semibold tracking-tight text-ink">Francisco Balagna</span>
          <span className="hidden text-xs text-muted sm:inline">· {site.role}</span>
        </a>
        <ul className="hidden gap-1 md:flex">
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={link(id)} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={icon} aria-label="LinkedIn"><FaLinkedin aria-hidden /></a>
          <a href={site.github} target="_blank" rel="noreferrer" className={icon} aria-label="GitHub"><FaGithub aria-hidden /></a>
          <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="glass mx-auto mt-2 max-w-[61rem] rounded-3xl p-2 md:hidden">
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block ${link(id)}`}>{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
