import { FaJava } from 'react-icons/fa'
import {
  SiKotlin, SiPython, SiJavascript, SiReact, SiTailwindcss, SiMysql, SiGit, SiGithub,
  SiDocker, SiAndroidstudio, SiIntellijidea, SiFigma, SiTypescript, SiExpo,
} from 'react-icons/si'
import Section from './Section'
import { stack, principles } from '../data/site'

const icons = {
  Java: FaJava, Kotlin: SiKotlin, Python: SiPython, JavaScript: SiJavascript, React: SiReact,
  Tailwind: SiTailwindcss, MySQL: SiMysql, Git: SiGit, GitHub: SiGithub, Docker: SiDocker,
  'Android Studio': SiAndroidstudio, 'IntelliJ IDEA': SiIntellijidea, Figma: SiFigma,
  TypeScript: SiTypescript, Expo: SiExpo,
}

export default function HowIWork() {
  return (
    <Section id="como-trabajo" eyebrow="Ingredientes y receta" title="Cómo trabajo">
      <div className="glass rounded-[2rem] p-6 sm:p-8">
        <p className="font-serif text-lg italic text-caramel-dark">Ingredientes</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.map((name) => {
            const Icon = icons[name]
            return (
              <li key={name} className="group relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 text-xl text-ink shadow-sm ring-1 ring-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" aria-label={name} role="img" title={name}>
                  {Icon ? <Icon aria-hidden /> : name[0]}
                </span>
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-xs text-foam opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>{name}</span>
              </li>
            )
          })}
        </ul>

        <p className="mt-10 font-serif text-lg italic text-caramel-dark">La receta</p>
        {/* Al pasar el ratón (o enfocar/tocar en móvil) la fila se oscurece y despliega la descripción. */}
        <ol className="mt-2">
          {principles.map(([title, text], i) => (
            <li key={title} tabIndex={0}
              className="group cursor-default border-t border-line outline-none transition-transform duration-300 first:border-t-0 hover:-translate-y-px focus:-translate-y-px">
              <div className="flex min-h-20 items-center sm:min-h-24">
                <span className="w-14 font-serif text-xl italic text-muted/70 transition-colors duration-300 group-hover:text-caramel group-focus:text-caramel sm:w-20 sm:text-3xl">{String(i + 1).padStart(3, '0')}</span>
                <h3 className="text-xl font-medium tracking-tight text-muted transition-colors duration-300 group-hover:text-ink group-focus:text-ink sm:text-3xl">{title}</h3>
              </div>
              <p className="ml-14 max-h-0 -translate-y-1.5 overflow-hidden text-[15px] leading-relaxed text-body opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:mb-6 group-hover:max-h-36 group-hover:translate-y-0 group-hover:opacity-100 group-focus:mb-6 group-focus:max-h-36 group-focus:translate-y-0 group-focus:opacity-100 sm:ml-20">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
