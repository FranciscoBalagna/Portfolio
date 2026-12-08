// Cambia aquí tus datos: se usan en toda la web.
export const site = {
  name: 'Francisco Martín Balagna',
  shortName: 'Francisco Balagna',
  role: 'Desarrollador DAM',
  location: 'Barcelona, España',
  github: 'https://github.com/FranciscoBalagna',
  linkedin: 'https://www.linkedin.com/in/franciscobalagna/',
  email: 'franciscobalagna@gmail.com',
  cv: 'cv.pdf', // el CV está en /public/cv.pdf
}

export const nav = [
  ['proyectos', 'Proyectos'], ['recorrido', 'Recorrido'],
  ['como-trabajo', 'Cómo trabajo'], ['contacto', 'Contacto'],
]

// Tarjeta «Hoy» del hero, al estilo de HomeOps. done: hecho · progress: en curso · nada: pendiente
export const today = [
  { label: 'Clase de DAM en Digitech', done: true },
  { label: 'Turno en Cafetería Changui', done: true },
  { label: 'Avanzar en HomeOps', progress: true },
  { label: 'Encontrar mis prácticas', highlight: true },
]

// Experiencia y formación: se muestran como lista, de más reciente a más antigua.
// En formación, la entrada con main: true se destaca; el resto va en «Cursos y certificaciones».
export const experience = [
  { title: 'Encargado', place: 'Cafetería Changui · Barcelona', date: '2025 – Actualidad',
    detail: 'Supervisión de operaciones diarias, coordinación de equipos, gestión de proveedores y resolución de incidencias.' },
]

export const education = [
  { main: true, title: 'Desarrollo de Aplicaciones Multiplataforma (DAM)', place: 'Digitech · Barcelona', date: 'En curso · 2º año',
    detail: 'Programación en Java y Kotlin, desarrollo Android, bases de datos SQL, POO, testing, control de versiones y sistemas ERP.' },
  { title: 'Formación Full Stack Development', place: 'Curso de especialización', date: '',
    detail: 'Desarrollo web de front-end a back-end: HTML5, CSS3, JavaScript y bases de datos.' },
  { title: 'Fundamentos de UX Research y Prototipado', place: 'Google', date: '',
    detail: 'Investigación con usuarios, wireframes y prototipos para diseñar interfaces centradas en las personas.' },
  { title: 'Python Essentials 1', place: 'Cisco Networking Academy', date: '',
    detail: 'Fundamentos de programación con Python: sintaxis, estructuras de datos, funciones y lógica.' },
  { title: 'Bachillerato con orientación en Economía', place: 'Argentina', date: '' },
]

export const languages = [
  { title: 'Español', place: 'Nativo', level: 100 },
  { title: 'Inglés', place: 'Intermedio (B1-B2)', level: 60 },
]

// Iconos de react-icons (ver Stack.jsx). Añade o quita herramientas aquí.
export const stack = [
  'Java', 'Kotlin', 'Python', 'JavaScript', 'TypeScript', 'React', 'Expo', 'Tailwind', 'MySQL',
  'Git', 'GitHub', 'Docker', 'Android Studio', 'IntelliJ IDEA', 'Figma',
]

export const principles = [
  ['Entender antes de programar', 'Antes de escribir código, me aseguro de entender el problema y a quién va dirigido.'],
  ['Pensar en quien lo usa', 'Diseño interfaces intuitivas: si alguien necesita instrucciones, todavía se puede mejorar.'],
  ['Código claro y mantenible', 'Escribo código ordenado y legible, pensado para que otra persona pueda continuarlo.'],
]

// Galería opcional: capturas en /public/gallery/. Si está vacía, la sección no se muestra.
export const gallery = [
  // { src: 'gallery/app-1.png', alt: 'Pantalla principal de mi app' },
]
