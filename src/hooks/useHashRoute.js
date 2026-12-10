import { useEffect, useState } from 'react'

// Rutas sencillas con hash para que funcionen en GitHub Pages sin configuración:
// '#/homeops' abre una página; cualquier otro hash (#proyectos, #contacto…) es una sección de la portada.
const read = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : '')

export default function useHashRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => {
      const next = read()
      setRoute((prev) => {
        if (prev !== next) {
          // Al cambiar de página: arriba del todo, o a la sección pedida al volver a la portada.
          requestAnimationFrame(() => {
            const id = window.location.hash.slice(1)
            const el = !next && id ? document.getElementById(id) : null
            if (el) el.scrollIntoView()
            else window.scrollTo(0, 0)
          })
        }
        return next
      })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
