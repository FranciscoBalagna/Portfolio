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
        <ol className="mt-12 divide-y divide-line border-y border-line">
          {principles.map(([title, text], i) => (
            <li key={title} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr_1.4fr] sm:items-baseline sm:gap-6">
              <span className="text-lg text-muted">{String(i + 1).padStart(3, '0')}</span>
              <h3 className="text-lg font-medium text-ink sm:text-xl">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
