import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiDownload, FiChevronRight } from 'react-icons/fi'
import Check from './Check'
import { site } from '../data/site'

const base = import.meta.env.BASE_URL
const pill = 'btn bg-white/70 text-ink ring-1 ring-white'

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="px-5 pb-16 pt-10 sm:px-6">
      <div className="glass relative mx-auto max-w-[69rem] overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:py-20">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-body">
          <Check done={false} size={16} /> Encontrar mis prácticas
        </div>
        <h2 id="contacto-t" className="mx-auto mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          ¿Nos tomamos un <span className="font-serif font-normal italic text-caramel">café</span> y hablamos de prácticas?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-body">Ayúdame a marcar la última tarea de la lista. Respondo rápido, y el café lo pongo yo.</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <a href={`mailto:${site.email}`} className="btn btn-primary px-6 py-3 text-base"><FiMail aria-hidden />{site.email}</a>
          <div className="flex flex-wrap justify-center gap-2">
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={pill}><FaLinkedin aria-hidden />LinkedIn</a>
            <a href={site.github} target="_blank" rel="noreferrer" className={pill}><FaGithub aria-hidden />GitHub</a>
            <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf" className={pill}><FiDownload aria-hidden />CV</a>
          </div>
          <a href="#top" className="link-more mt-2 text-sm">Volver arriba<FiChevronRight aria-hidden /></a>
        </div>
      </div>
    </section>
  )
}
