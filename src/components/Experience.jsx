import { useState } from 'react'
import Section from './Section'
import { experience, education, languages } from '../data/site'

function List({ title, items, limit = items.length }) {
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, limit)
  return (
    <div>
      <h3 className="mb-4 text-xl font-medium text-ink">{title}</h3>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {shown.map((i) => (
          <li key={i.title} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-semibold text-ink">{i.title}</p>
              <p className="text-sm text-muted">{i.place}</p>
              {i.detail && <p className="mt-2 max-w-xl text-sm text-body">{i.detail}</p>}
            </div>
            {i.date && <p className="shrink-0 text-sm text-muted">{i.date}</p>}
          </li>
        ))}
      </ul>
      {items.length > limit && (
        <div className="mt-4 text-center">
          <button onClick={() => setAll(!all)} className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium shadow-sm hover:border-ink">
            {all ? 'Ver menos' : 'Ver todo'}
          </button>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <Section id="experiencia" title="Experiencia y formación">
      <div className="grid gap-12">
        <List title="Experiencia" items={experience} />
        <List title="Formación" items={education} />
        <List title="Idiomas" items={languages} />
      </div>
    </Section>
  )
}
