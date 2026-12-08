import { motion, useReducedMotion } from 'framer-motion'
import { FiDownload, FiChevronRight } from 'react-icons/fi'
import Check from './Check'
import { site, today } from '../data/site'

const base = import.meta.env.BASE_URL

export default function Hero() {
  const reduce = useReducedMotion()
  const item = (i) => reduce ? {} : {
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { delay: 0.1 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }
  const doneCount = today.filter((t) => t.done).length
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-16 pt-16 sm:px-6 md:pt-28">
      <motion.p {...item(0)} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-sage" /></span>
        <span className="font-medium text-ink">Disponible para prácticas</span> · Barcelona · DAM 2º año
      </motion.p>

      {/* Titular tipográfico con la foto integrada en la frase */}
      <motion.h1 {...item(1)} className="mt-6 text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-6xl md:text-7xl">
        Hola, soy{' '}
        <span className="relative inline-block h-[0.85em] w-[1.5em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline ring-4 ring-white shadow-lg">
          <img src={`${base}profile.jpg`} alt="" className="h-full w-full object-cover object-[50%_30%]" />
        </span>{' '}
        Francisco.
        <br />
        <span className="text-muted">Diseño y programo apps que se usan </span>
        <span className="text-caramel">sin pensar</span><span className="text-muted">.</span>
      </motion.h1>

      <motion.p {...item(2)} className="mt-7 max-w-xl text-lg leading-relaxed text-body">
        Estudio Desarrollo de Aplicaciones Multiplataforma en Digitech. Me apasionan el front-end y la experiencia de usuario,
        y trabajo de encargado en una cafetería, donde he aprendido que los detalles lo son todo.
      </motion.p>

      <motion.div {...item(3)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf" className="btn btn-primary"><FiDownload aria-hidden />Descargar CV</a>
        <a href="#proyectos" className="link-more">Ver proyectos<FiChevronRight aria-hidden /></a>
      </motion.div>

      {/* «Hoy», al estilo de HomeOps: una lista sencilla, sin tarjeta */}
      <motion.div {...item(4)} className="mt-20 max-w-md">
        <div className="flex items-baseline justify-between border-b border-line pb-3">
          <p className="text-sm font-semibold text-ink">Hoy</p>
          <p className="text-xs text-muted">{doneCount} de {today.length}</p>
        </div>
        <ul>
          {today.map((t) => (
            <li key={t.label} className="flex items-center gap-3 border-b border-line py-3">
              <Check done={!!t.done} progress={!!t.progress} size={20} />
              <span className={`text-sm ${t.done ? 'text-muted line-through decoration-black/20' : 'text-ink'}`}>{t.label}</span>
              {t.highlight && <a href="#contacto" className="link-more ml-auto text-sm">¿Me ayudas?<FiChevronRight aria-hidden /></a>}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
