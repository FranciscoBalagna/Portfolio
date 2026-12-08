import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiDownload, FiChevronRight } from 'react-icons/fi'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/site'

const base = import.meta.env.BASE_URL
const pill = 'btn bg-black/[0.04] text-ink hover:bg-black/[0.07]'

export default function Contact() {
  const reduce = useReducedMotion()
  return (
    <section id="contacto" aria-labelledby="contacto-t">
      <motion.div className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-6 md:py-32"
        initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <div className="relative mx-auto w-36">
          <div className="steam absolute left-[34%] top-[36%] z-10 flex gap-1.5 text-caramel/40" aria-hidden><span /><span /><span /></div>
          <img src={`${base}avatar.png`} alt="Avatar ilustrado de Francisco con un café" loading="lazy" className="w-full" />
        </div>
        <h2 id="contacto-t" className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-6xl">
          ¿Un café y hablamos <span className="text-caramel">de prácticas</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">Me falta una tarea de la lista de hoy. Respondo rápido, y el café lo pongo yo.</p>
        <div className="mt-9 flex flex-col items-center gap-4">
          <a href={`mailto:${site.email}`} className="btn btn-primary px-6 py-3 text-base"><FiMail aria-hidden />{site.email}</a>
          <div className="flex flex-wrap justify-center gap-2">
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={pill}><FaLinkedin aria-hidden />LinkedIn</a>
            <a href={site.github} target="_blank" rel="noreferrer" className={pill}><FaGithub aria-hidden />GitHub</a>
            <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf" className={pill}><FiDownload aria-hidden />CV</a>
          </div>
          <a href="#top" className="link-more mt-3 text-sm">Volver arriba<FiChevronRight aria-hidden /></a>
        </div>
      </motion.div>
    </section>
  )
}
