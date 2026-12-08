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
    <section id="como-trabajo" className="border-t border-line" aria-labelledby="como-trabajo-t">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 id="como-trabajo-t" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          <span className="text-muted">Un poco sobre </span><span className="text-ink">cómo trabajo.</span>
        </h2>
        <p className="mt-10 text-sm font-medium text-ink">Mi stack</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stack.map((name) => {
            const Icon = icons[name]
            return (
              <li key={name} className="group relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-xl text-ink shadow-sm" aria-label={name} role="img" title={name}>
                  {Icon ? <Icon aria-hidden /> : name[0]}
                </span>
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-0.5 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>{name}</span>
              </li>
            )
          })}
        </ul>
        {/* Al pasar el ratón (o enfocar/tocar en móvil) la fila se oscurece y despliega la descripción. */}
        <ol className="mt-12 border-b border-line">
          {principles.map(([title, text], i) => (
            <li key={title} tabIndex={0}
              className="group cursor-default border-t border-line outline-none transition-transform duration-300 hover:-translate-y-px focus-within:-translate-y-px focus:-translate-y-px">
              <div className="flex min-h-24 items-center sm:min-h-28">
                <span className="w-16 text-xl font-medium text-[#858585] transition-colors duration-300 group-hover:text-ink group-focus:text-ink sm:w-24 sm:text-3xl">{String(i + 1).padStart(3, '0')}</span>
                <h3 className="text-xl font-medium tracking-tight text-[#858585] transition-colors duration-300 group-hover:text-ink group-focus:text-ink sm:text-3xl">{title}</h3>
              </div>
              <p className="ml-16 max-h-0 -translate-y-1.5 overflow-hidden text-[15px] leading-relaxed text-ink/70 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:mb-6 group-hover:max-h-36 group-hover:translate-y-0 group-hover:opacity-100 group-focus:mb-6 group-focus:max-h-36 group-focus:translate-y-0 group-focus:opacity-100 sm:ml-24">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
