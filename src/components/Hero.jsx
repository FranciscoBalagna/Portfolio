import { motion, useReducedMotion } from 'framer-motion'
import { FiDownload, FiMapPin } from 'react-icons/fi'
import { site } from '../data/site'

const base = import.meta.env.BASE_URL

export default function Hero() {
  const reduce = useReducedMotion()
  const item = (i) => reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.08, duration: 0.5 } }
  return (
    <section id="top" className="mx-auto max-w-3xl px-6 pb-20 pt-16 text-center md:pt-24">
      <motion.div {...item(0)} className="mx-auto w-fit">
        <img src={`${base}profile.jpg`} alt={`Fotografía de ${site.name}`} width="112" height="112"
          className="h-28 w-28 rounded-full object-cover shadow-md ring-4 ring-white" />
      </motion.div>
      <motion.p {...item(1)} className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-body">
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />Buscando prácticas DAM
        <span className="text-line" aria-hidden>|</span><FiMapPin aria-hidden className="text-muted" />{site.location.split(',')[0]}
      </motion.p>
      <motion.h1 {...item(2)} className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
        Creo apps que <span className="text-gradient">se entienden</span> a la primera.
      </motion.h1>
      <motion.p {...item(3)} className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">
        Hola, soy Francisco, estudiante de segundo año de Desarrollo de Aplicaciones Multiplataforma en Digitech.
        Me apasiona el front-end, la experiencia de usuario y el diseño de interfaces: participar en todo el proceso,
        desde la idea inicial hasta un producto intuitivo, eficiente y atractivo.
      </motion.p>
      <motion.div {...item(4)} className="mt-8 flex flex-col items-center gap-3">
        <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5">
          <FiDownload aria-hidden />Descargar CV
        </a>
        <p className="text-sm text-muted">¿Sigues leyendo? <a href="#contacto" className="font-medium text-ink underline underline-offset-4">Hablemos de prácticas</a>.</p>
      </motion.div>
    </section>
  )
}
