import Section from './Section'
import { gallery } from '../data/site'

const base = import.meta.env.BASE_URL

// Solo se muestra si hay imágenes en `gallery` (src/data/site.js).
export default function Gallery() {
  if (gallery.length === 0) return null
  return (
    <Section id="galeria" title="Un vistazo a mi trabajo">
      <ul className="flex snap-x gap-4 overflow-x-auto pb-4">
        {gallery.map((g) => (
          <li key={g.src} className="shrink-0 snap-start">
            <a href={`${base}${g.src}`} target="_blank" rel="noreferrer">
              <img src={`${base}${g.src}`} alt={g.alt} loading="lazy" className="h-72 w-auto rounded-2xl border border-line bg-white object-cover shadow-sm" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
