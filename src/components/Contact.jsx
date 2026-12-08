import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiDownload } from 'react-icons/fi'
import { site } from '../data/site'

const base = import.meta.env.BASE_URL
const pill = 'inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-sm transition-transform hover:-translate-y-0.5'

export default function Contact() {
  return (
    <section id="contacto" className="border-t border-line" aria-labelledby="contacto-t">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-2xl font-medium leading-snug text-ink sm:text-3xl">
          “Una buena aplicación no es la que tiene más funciones, sino la que <span className="text-muted">se usa sin pensar.</span>”
        </p>
        <h2 id="contacto-t" className="mt-16 text-sm font-medium uppercase tracking-widest text-muted">Contacto</h2>
        <p className="mt-3 text-lg text-body">¿Tienes una plaza de prácticas o un proyecto en mente? Escríbeme.</p>
        <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5">
          <FiMail aria-hidden />{site.email}
        </a>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={pill}><FaLinkedin aria-hidden />LinkedIn</a>
          <a href={site.github} target="_blank" rel="noreferrer" className={pill}><FaGithub aria-hidden />GitHub</a>
          <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf" className={pill}><FiDownload aria-hidden />CV</a>
        </div>
      </div>
    </section>
  )
}
