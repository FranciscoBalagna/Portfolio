// Añade tus proyectos aquí. Se muestran en tarjetas grandes de dos en dos.
// Imágenes: guárdalas en /public/projects/ y usa la ruta 'projects/nombre.png'.
// Si no pones image, puedes poner icon + tagline para una portada con degradado.
//
// Plantilla:
// {
//   name: 'Nombre del proyecto',
//   tag: 'App Android',              // etiqueta corta bajo el título
//   badge: 'Proyecto de clase',      // opcional: chip sobre la imagen
//   description: 'Qué problema resuelve y qué aprendiste construyéndolo.',
//   image: 'projects/mi-proyecto.png',
//   tech: ['Kotlin', 'Android Studio'],
//   github: 'https://github.com/FranciscoBalagna/mi-proyecto',
//   demo: '',
// },

export const projects = [
  {
    name: 'HomeOps',
    tag: 'App iOS · React Native',
    badge: 'En desarrollo',
    description: 'Rutinas personales y tareas del hogar en una sola lista, agrupadas por los lugares donde ocurren. Local-first, con recurrencias inteligentes, recordatorios, calendario y estadísticas de progreso. Arquitectura limpia por capas y 131 tests.',
    icon: 'projects/homeops-icon.png', // portada generada con el icono mientras no haya capturas
    tagline: '¿Qué tengo que hacer hoy, y dónde?',
    tech: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zustand', 'NativeWind', 'Jest'],
    github: '', // repositorio privado
    demo: '',
    note: 'Repositorio privado · código disponible bajo petición',
    page: '#/homeops', // página de presentación del proyecto (src/pages/HomeOps.jsx)
  },
  {
    name: 'Portfolio personal',
    tag: 'Web · React',
    badge: 'Publicado',
    description: 'Esta web: diseño, maquetación responsive y despliegue automático en GitHub Pages.',
    image: 'projects/portfolio.jpg',
    tech: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/FranciscoBalagna/Portfolio',
    demo: 'https://franciscobalagna.github.io/Portfolio/',
  },
]
