import { motion, useReducedMotion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiImage, FiLock } from 'react-icons/fi'
import Contact from '../components/Contact'
import { projects } from '../data/projects'

// Página de presentación (caso de estudio) de HomeOps.
// Capturas en /public/projects/homeops/ (simulador de iPhone). Si a una funcionalidad le falta `src`, <Shot> muestra un hueco.

const base = import.meta.env.BASE_URL
const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

function Shot({ src, alt, label }) {
  return (
    <figure className="card mx-auto w-full max-w-[17rem] overflow-hidden rounded-[2.2rem] bg-[radial-gradient(120%_90%_at_50%_0%,#FFFFFF_0%,#F3F1EE_55%,#E9E6E1_100%)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
      {src
        ? <img src={`${base}${src}`} alt={alt} loading="lazy" width="720" height="1565" className="zoom block h-auto w-full" />
        : (
          <div className="flex aspect-[9/19] flex-col items-center justify-center gap-3 px-4 text-center text-muted">
            <img src={`${base}projects/homeops-icon.png`} alt="" className="zoom h-14 w-14 rounded-2xl opacity-90 shadow-[0_12px_28px_-12px_rgba(30,60,140,0.45)]" />
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-body"><FiImage aria-hidden />{label}</p>
            <p className="-mt-2 text-xs">Captura próximamente</p>
          </div>
        )}
    </figure>
  )
}

function H2({ children, kicker }) {
  return (
    <>
      {kicker && <p className="text-sm font-medium text-caramel">{kicker}</p>}
      <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">{children}</h2>
    </>
  )
}

const meta = [
  ['Rol', 'Producto, diseño y desarrollo (proyecto individual)'],
  ['Plataforma', 'iPhone · iOS'],
  ['Estado', 'v1.0 completa · preparando TestFlight'],
  ['Stack', 'React Native, Expo, TypeScript, SQLite'],
]

const tldr = [
  ['Reto', 'Las rutinas de casa estaban repartidas entre varias apps y ninguna respondía a lo importante: qué toca hoy y dónde.'],
  ['Solución', 'Una sola lista organizada por módulos, los lugares donde ocurren las tareas, con una vista «Hoy» que lo reúne todo.'],
  ['Enfoque', 'Local-first y sin cuenta, con arquitectura limpia por capas y cada decisión documentada en un ADR.'],
  ['Resultado', 'Una v1.0 completa con 131 tests, CI en dos zonas horarias y lista para probar en TestFlight.'],
]

const features = [
  { kicker: 'Hoy', title: 'Lo de hoy, de un vistazo', text: 'El progreso del día, una barra para filtrar por módulo y pestañas para pendientes, vencidas y hechas. Se completa una tarea deslizando o tocando el círculo, y se puede posponer a otra hora, siempre con deshacer.', label: 'Pantalla Hoy', src: 'projects/homeops/hoy.webp', alt: 'Pantalla Hoy de HomeOps con pestañas Pendientes, Vencidas y Hechas y filtro por módulo' },
  { kicker: 'Módulos', title: 'Las tareas, agrupadas por lugares', text: 'Mi casa, la casa de un amigo, el trabajo. Cada módulo tiene su color, icono y fotos informativas, como dónde está la comida de los gatos.', label: 'Módulos', src: 'projects/homeops/modulo.webp', alt: 'Detalle del módulo Casa de Juan con sus tareas recurrentes' },
  { kicker: 'Recurrencia inteligente', title: 'Desde la última vez, o con calendario fijo', text: 'La comida húmeda toca cada 3 días desde la última vez que se dio; la basura, los lunes y jueves. HomeOps entiende las dos formas, algo que la mayoría de apps de recordatorios mezclan.', label: 'Editor de tareas', src: 'projects/homeops/recurrencia.webp', alt: 'Editor de tarea con recurrencia cada 2 días contando desde la última vez' },
  { kicker: 'Recordatorios amables', title: 'Avisos que no agobian', text: 'Un aviso principal, uno previo opcional y un único segundo aviso, con horas de silencio y acciones para completar o posponer desde la propia notificación.', label: 'Notificaciones', src: 'projects/homeops/avisos.webp', alt: 'Ajustes de recordatorio con aviso previo y segundo aviso' },
  { kicker: 'Progreso', title: 'Rachas y estadísticas', text: 'Tareas completadas por semana y mes, porcentaje de cumplimiento, racha actual y mejor racha, con un gráfico semanal y logros.', label: 'Progreso', src: 'projects/homeops/progreso.webp', alt: 'Pantalla de progreso con gráfica semanal y logros' },
]

const decisions = [
  ['SQLite local como fuente de verdad', 'La app funciona sin red ni cuenta. SQL escrito a mano, con índices, transacciones y migraciones versionadas.'],
  ['Ocurrencias virtuales', 'Una tarea diaria no genera 365 filas: se guarda la regla y solo las excepciones (hecha, saltada o pospuesta).'],
  ['«Vencida» nunca se guarda', 'Se calcula comparando con un reloj inyectado, así que no hacen falta procesos en segundo plano.'],
  ['Preparada para sincronizar', 'UUID, updated_at y borrado lógico desde el principio, pensando en la v2 con varios dispositivos.'],
]

const layers = [
  ['Presentación', 'Expo Router y NativeWind'],
  ['Estado', 'Zustand como caché de SQLite'],
  ['Aplicación', 'Casos de uso y puertos'],
  ['Dominio', 'TypeScript puro, date-fns y Zod'],
]

const stats = [
  ['131', 'tests automatizados'],
  ['15', 'suites de Jest'],
  ['2', 'zonas horarias en CI'],
  ['15', 'decisiones documentadas en ADRs'],
]

const learnings = [
  ['Diseñar el modelo antes que las pantallas', 'Separar la regla de recurrencia de sus ocurrencias simplificó todo lo demás: la vista Hoy, el calendario y las rachas salen del mismo cálculo.'],
  ['Las fechas son más difíciles de lo que parecen', 'Días 31, años bisiestos y cambios de hora. Por eso los tests corren en UTC y en Europe/Madrid.'],
  ['Documentar es parte del trabajo', 'Escribir un ADR por decisión me obligó a comparar alternativas y a poder explicar el porqué de cada cosa.'],
]

const roadmap = [
  ['Siguiente', 'Prueba en iPhone real, accesibilidad completa y TestFlight.'],
  ['v1.1', 'Importar copias, exportar a calendario, widgets y atajos de Siri.'],
  ['v2.0', 'Cuentas y sincronización entre dispositivos.'],
  ['v3.0', 'Módulos compartidos, tareas asignadas y pase de cuidador.'],
]

export default function HomeOps() {
  const reduce = useReducedMotion()
  const others = projects.filter((p) => p.name !== 'HomeOps')
  const item = (i) => reduce ? {} : {
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { delay: 0.05 + i * 0.1, duration: 0.9, ease },
  }
  return (
    <article>
      {/* Cabecera */}
      <header className="mx-auto max-w-5xl px-5 pt-10 sm:px-6 md:pt-14">
        <motion.a {...item(0)} href="#proyectos" className="link-more text-sm"><FiChevronLeft aria-hidden />Volver a proyectos</motion.a>
        <motion.p {...item(1)} className="mt-10 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <span className="font-medium text-ink">Proyecto personal</span> · 2026 ·
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden />En desarrollo</span>
        </motion.p>
        <motion.h1 {...item(2)} className="mt-5 max-w-4xl text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-6xl">
          HomeOps: <span className="text-muted">tus rutinas y las tareas del hogar,</span> ordenadas por lugares.
        </motion.h1>
        <motion.p {...item(3)} className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Una app para iPhone que responde a una sola pregunta: <b className="font-semibold text-ink">«¿Qué tengo que hacer hoy, y dónde?»</b>.
          Funciona sin conexión y sin cuenta, y la he diseñado y programado de principio a fin.
        </motion.p>
      </header>

      {/* Portada */}
      <motion.div {...item(4)} className="mx-auto mt-12 max-w-6xl px-5 sm:px-6">
        <div className="card overflow-hidden rounded-[2rem] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
          <img src={`${base}projects/homeops/portada.jpg`} alt="Tres pantallas de HomeOps: Hoy en modo claro, Hoy en modo oscuro y el detalle del módulo Casa de Juan" width="1600" height="1200" className="zoom block aspect-[4/3] w-full object-cover object-top md:aspect-[16/9]" />
        </div>
      </motion.div>

      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Ficha */}
        <Reveal className="mt-12 grid gap-6 border-y border-line py-8 sm:grid-cols-2 md:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k}>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">{k}</p>
              <p className="mt-1.5 text-[15px] text-ink">{v}</p>
            </div>
          ))}
        </Reveal>

        {/* En resumen */}
        <Reveal className="mt-24">
          <H2 kicker="En resumen">El proyecto en cuatro líneas</H2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {tldr.map(([k, v], i) => (
              <li key={k} className="flex gap-4">
                <span className="text-lg font-medium text-caramel">{String(i + 1).padStart(2, '0')}</span>
                <div><p className="font-semibold text-ink">{k}</p><p className="mt-1 leading-relaxed text-body">{v}</p></div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Contexto */}
        <Reveal className="mt-28 grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div><H2 kicker="Contexto">Por qué existe</H2></div>
          <div className="space-y-5 text-lg leading-relaxed text-body">
            <p>HomeOps nació cuidando durante dos meses la casa y los dos gatos de un amigo mientras él estaba en Brasil.</p>
            <p>Las rutinas estaban repartidas entre una app de riego, los recordatorios del móvil, la lista del trabajo y el calendario personal.
              <b className="font-semibold text-ink"> Ninguna respondía a lo único que importaba cada mañana: qué toca hoy y en qué casa.</b></p>
            <p>La respuesta fueron los <b className="font-semibold text-ink">módulos</b>: contextos como «Mi casa», «Casa de Juan» o «Trabajo» que agrupan tareas puntuales y recurrentes.</p>
          </div>
        </Reveal>

        {/* Funcionalidades */}
        <div className="mt-28 space-y-20 md:space-y-28">
          {features.map((f, i) => (
            <Reveal key={f.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <H2 kicker={f.kicker}>{f.title}</H2>
                <p className="mt-4 text-lg leading-relaxed text-body">{f.text}</p>
              </div>
              <Shot label={f.label} src={f.src} alt={f.alt} />
            </Reveal>
          ))}
        </div>

        {/* Arquitectura */}
        <Reveal className="mt-32">
          <H2 kicker="Bajo el capó">Arquitectura limpia por capas</H2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
            El dominio es TypeScript puro y no sabe que existe React Native. Las reglas entre capas no solo se documentan: ESLint las hace cumplir y la CI falla si alguien las rompe.
          </p>
          <ol className="mt-10 max-w-xl">
            {layers.map(([k, v], i) => (
              <li key={k} className="flex items-center gap-4 border-b border-line py-4 first:border-t">
                <span className="w-8 text-sm text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="w-32 font-semibold text-ink">{k}</span>
                <span className="text-body">{v}</span>
              </li>
            ))}
            <li className="pt-3 text-sm text-muted">La infraestructura (expo-sqlite, notificaciones, ficheros) implementa los puertos de la aplicación.</li>
          </ol>
          <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {decisions.map(([k, v]) => (
              <li key={k}><p className="font-semibold text-ink">{k}</p><p className="mt-1 leading-relaxed text-body">{v}</p></li>
            ))}
          </ul>
        </Reveal>

        {/* Calidad */}
        <Reveal className="mt-32">
          <H2 kicker="Calidad">Probado como un producto real</H2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-5xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl">{n}</dd>
                <dd className="mt-2 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-2xl leading-relaxed text-body">
            Tests unitarios, de integración contra SQLite real y de componentes. Cada pull request pasa lint, typecheck y tests en GitHub Actions.
          </p>
        </Reveal>

        {/* Aprendizajes */}
        <Reveal className="mt-32">
          <H2 kicker="Aprendizajes">Lo que me llevo</H2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {learnings.map(([k, v]) => (
              <div key={k}><h3 className="text-lg font-semibold tracking-tight text-ink">{k}</h3><p className="mt-2 leading-relaxed text-body">{v}</p></div>
            ))}
          </div>
        </Reveal>

        {/* Próximos pasos */}
        <Reveal className="mt-32">
          <H2 kicker="Próximos pasos">Hacia dónde va</H2>
          <ul className="mt-8 max-w-2xl">
            {roadmap.map(([k, v]) => (
              <li key={k} className="flex gap-6 border-b border-line py-4 first:border-t">
                <span className="w-24 shrink-0 font-semibold text-ink">{k}</span><span className="text-body">{v}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted"><FiLock aria-hidden />Repositorio privado · código disponible bajo petición</p>
        </Reveal>

        {/* Más proyectos */}
        {others.length > 0 && (
          <Reveal className="mt-32">
            <H2>Más proyectos</H2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((p) => {
                const href = p.page || p.demo || p.github
                return (
                  <li key={p.name}>
                    <a href={href} {...(!p.page ? { target: '_blank', rel: 'noreferrer' } : {})} className="group block">
                      <div className="card aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
                        {p.image && <img src={`${base}${p.image}`} alt={`Captura de ${p.name}`} loading="lazy" className="zoom h-full w-full object-cover object-top" />}
                      </div>
                      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">{p.tag}</p>
                      <p className="mt-1 text-lg font-semibold text-ink">{p.name}</p>
                      <span className="link-more mt-1 text-sm">Ver proyecto<FiChevronRight aria-hidden /></span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        )}
      </div>

      <Contact />
    </article>
  )
}
