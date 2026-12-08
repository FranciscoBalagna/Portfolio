import { motion, useReducedMotion } from 'framer-motion'
import { FiDownload, FiChevronRight, FiMapPin } from 'react-icons/fi'
import Check from './Check'
import { site, today } from '../data/site'

const base = import.meta.env.BASE_URL

export default function Hero() {
  const reduce = useReducedMotion()
  const item = (i) => reduce ? {} : {
    initial: { opacity: 0, y: 24, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay: 0.1 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }
  const doneCount = today.filter((t) => t.done).length
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-6 md:pt-14">
      <div className="grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
        {/* Presentación */}
        <motion.div {...item(0)} className="glass flex flex-col justify-between rounded-[2rem] p-7 sm:p-9 md:col-span-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-body">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-sage" /></span>
              Buscando prácticas DAM
              <span className="text-muted">·</span><FiMapPin aria-hidden className="text-muted" />{site.location.split(',')[0]}
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Apps hechas <br className="hidden sm:block" />con <span className="font-serif font-normal italic text-caramel">calma</span>, como un buen café.
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-body">
              Soy Francisco, estudiante de 2º de DAM en Digitech. Me apasiona el front-end y el diseño de interfaces:
              cuidar cada detalle, desde la idea hasta una app intuitiva y agradable de usar.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`${base}${site.cv}`} download="CV-Francisco-Balagna.pdf" className="btn btn-primary"><FiDownload aria-hidden />Descargar CV</a>
            <a href="#proyectos" className="link-more">Ver proyectos<FiChevronRight aria-hidden /></a>
          </div>
        </motion.div>

        {/* Foto */}
        <motion.div {...item(1)} className="card glass group relative min-h-80 overflow-hidden rounded-[2rem] md:col-span-2">
          <img src={`${base}profile.jpg`} alt={`Fotografía de ${site.name}`} className="zoom absolute inset-0 h-full w-full object-cover object-[50%_25%]" />
          <div className="glass-dark absolute inset-x-3 bottom-3 rounded-2xl px-4 py-3 text-foam">
            <p className="text-sm font-semibold">{site.shortName}</p>
            <p className="text-xs text-foam/80">Desarrollador DAM · front-end y UX</p>
          </div>
        </motion.div>

        {/* Hoy: checklist estilo HomeOps */}
        <motion.div {...item(2)} className="glass rounded-[2rem] p-6 md:col-span-3">
          <div className="flex items-baseline justify-between">
            <p className="text-lg font-semibold text-ink">Hoy</p>
            <p className="text-xs font-medium text-muted">{doneCount} de {today.length} hechas</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <motion.div className="h-full rounded-full bg-caramel" initial={{ width: 0 }} animate={{ width: `${(doneCount / today.length) * 100}%` }} transition={{ delay: 0.9, duration: 1, ease: 'easeOut' }} />
          </div>
          <ul className="mt-4 space-y-3">
            {today.map((t) => (
              <li key={t.label} className="flex items-center gap-3">
                <Check done={!!t.done} progress={!!t.progress} size={22} />
                <span className={`text-sm ${t.done ? 'text-muted line-through decoration-ink/30' : 'font-medium text-ink'}`}>{t.label}</span>
                {t.highlight && <a href="#contacto" className="ml-auto rounded-full bg-caramel px-2.5 py-0.5 text-xs font-medium text-foam transition-transform hover:scale-105">¿Me ayudas?</a>}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Avatar con café */}
        <motion.div {...item(3)} className="card glass group relative flex items-end overflow-hidden rounded-[2rem] md:col-span-3">
          <div className="relative z-10 p-6 pr-0">
            <p className="font-serif text-lg italic text-caramel-dark">Mi otro yo</p>
            <p className="mt-1 max-w-[13rem] text-sm text-body">Entre turnos de café y clases, programo. Las dos cosas piden lo mismo: <b className="font-semibold text-ink">precisión y cuidado</b>.</p>
          </div>
          <div className="relative ml-auto w-44 shrink-0 sm:w-52">
            <div className="steam absolute left-[34%] top-[38%] z-10 flex gap-1.5 text-white" aria-hidden><span /><span /><span /></div>
            <img src={`${base}avatar.png`} alt="Avatar ilustrado de Francisco con un café y su portátil" className="zoom w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
