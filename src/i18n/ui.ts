import type { Lang } from "./lang";

/** Text of the interface. Content lives in src/data and content/blog. */
const en = {
  skip: "Skip to content",
  writing: "Writing",
  email: "Email",
  header: {
    label: "Sections",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    /** The keys are the anchors of the home page. */
    sections: {
      about: "About",
      projects: "Projects",
      stack: "Stack",
      experience: "Experience",
      contact: "Contact",
    },
  },
  about: {
    label: "About me",
    projects: "See the projects",
    cv: "Download CV",
    photo:
      "Gabriel Reyna in glasses, a white shirt and a dark coat, hands in the pockets, with a garden behind.",
  },
  gallery: {
    title: "Featured projects",
    lead: "Seven projects, each one on its own screen. Open any of them to see the data, the method and the result.",
    lit: "Lit screens use",
    showAll: "Show all projects",
    watcher:
      "Gabriel Reyna from behind, sitting in a desk chair and looking at the screens.",
    open: "Open project",
    openTitle: (title: string) => `Open ${title}`,
    other: "Other work",
    crypto: {
      title: "Crypto price loading",
      line: "Loads about 7,500 CSV files in parallel. Python and Pandas.",
    },
  },
  stack: {
    title: "Tech stack",
    lead: "Pick a tool to see what it is and where I used it.",
    what: "What is it?",
    how: "Where did you use it?",
    more: (count: number) => `and ${count} more`,
    light: "Light up these projects",
  },
  experience: {
    title: "Experience and education",
    categories: "Categories",
    previous: "Previous",
    next: "Next",
    page: (page: number, count: number) => `Page ${page} of ${count}`,
  },
  contact: {
    title: "Have a role in mind, or a question about a project?",
    lead: "Write to me. Email is the best way to reach me.",
    window: "New message",
    to: "To",
    subject: "Subject",
    subjects: [
      "A role or internship",
      "A data project",
      "A question about a project",
    ],
    message: "Message",
    placeholder: "Hi Gabriel,",
    open: "Open in my email app",
    copy: "Copy address",
    copied: "Address copied",
  },
  project: {
    all: "All projects",
    next: (title: string) => `Next: ${title}`,
    more: "More projects",
    myPart: "My part",
    team: "Team",
    course: "Course",
    code: "Code",
    github: "View on GitHub",
    index: "On this page",
    /** The keys are the anchors of the project page. */
    parts: {
      overview: "Overview",
      problem: "Problem",
      objective: "Objective",
      data: "Data",
      methodology: "Methodology",
      process: "Process",
      results: "Results",
      technologies: "Technologies",
    },
    architecture: "How the parts connect",
    screens: "Screens",
    screensNote: "The interface is in Spanish.",
    limits: "Limits",
    numbers: "See the numbers",
  },
  viewer: {
    label: (count: number) => `Screenshots, ${count} of them`,
    open: (caption: string) => `View full size: ${caption}`,
    position: (index: number, count: number) => `(${index} of ${count})`,
    dialog: "Screenshot, full size",
    previous: "Previous screenshot",
    next: "Next screenshot",
    close: "Close",
  },
  blog: {
    description:
      "Short notes on methodological decisions in data projects, plus post-mortems when something didn't go as planned.",
    intro:
      "Short pieces about decisions I made on a project, things I picked up from reading, and post-mortems when something didn't go the way I expected.",
    empty: "Nothing published yet.",
    breadcrumb: "Breadcrumb",
    minutes: "min read",
  },
  notFound: {
    title: "This page doesn't exist.",
    text: "The link may have changed, or it may never have existed.",
    back: "Back to home",
  },
};

export type Ui = typeof en;

const es: Ui = {
  skip: "Saltar al contenido",
  writing: "Notas",
  email: "Correo",
  header: {
    label: "Secciones",
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
    sections: {
      about: "Sobre mí",
      projects: "Proyectos",
      stack: "Stack",
      experience: "Experiencia",
      contact: "Contacto",
    },
  },
  about: {
    label: "Sobre mí",
    projects: "Ver los proyectos",
    cv: "Descargar CV",
    photo:
      "Gabriel Reyna con lentes, camisa blanca y abrigo oscuro, las manos en los bolsillos y un jardín detrás.",
  },
  gallery: {
    title: "Proyectos destacados",
    lead: "Siete proyectos, cada uno en su propia pantalla. Abre cualquiera para ver los datos, el método y el resultado.",
    lit: "Las pantallas encendidas usan",
    showAll: "Ver todos los proyectos",
    watcher:
      "Gabriel Reyna de espaldas, en una silla de escritorio, mirando las pantallas.",
    open: "Abrir proyecto",
    openTitle: (title) => `Abrir ${title}`,
    other: "Otros trabajos",
    crypto: {
      title: "Carga de precios de criptomonedas",
      line: "Carga unos 7,500 archivos CSV en paralelo. Python y Pandas.",
    },
  },
  stack: {
    title: "Stack tecnológico",
    lead: "Elige una herramienta para ver qué es y dónde la usé.",
    what: "¿Qué es?",
    how: "¿Dónde la usaste?",
    more: (count) => `y ${count} más`,
    light: "Encender estos proyectos",
  },
  experience: {
    title: "Experiencia y educación",
    categories: "Categorías",
    previous: "Anterior",
    next: "Siguiente",
    page: (page, count) => `Página ${page} de ${count}`,
  },
  contact: {
    title: "¿Tienes un puesto en mente o una pregunta sobre un proyecto?",
    lead: "Escríbeme. El correo es la mejor forma de contactarme.",
    window: "Mensaje nuevo",
    to: "Para",
    subject: "Asunto",
    subjects: [
      "Un puesto o práctica",
      "Un proyecto de datos",
      "Una pregunta sobre un proyecto",
    ],
    message: "Mensaje",
    placeholder: "Hola, Gabriel:",
    open: "Abrir en mi app de correo",
    copy: "Copiar dirección",
    copied: "Dirección copiada",
  },
  project: {
    all: "Todos los proyectos",
    next: (title) => `Siguiente: ${title}`,
    more: "Más proyectos",
    myPart: "Mi parte",
    team: "Equipo",
    course: "Curso",
    code: "Código",
    github: "Ver en GitHub",
    index: "En esta página",
    parts: {
      overview: "Resumen",
      problem: "Problema",
      objective: "Objetivo",
      data: "Datos",
      methodology: "Metodología",
      process: "Proceso",
      results: "Resultados",
      technologies: "Tecnologías",
    },
    architecture: "Cómo se conectan las partes",
    screens: "Pantallas",
    screensNote: "",
    limits: "Límites",
    numbers: "Ver los números",
  },
  viewer: {
    label: (count) => `Capturas, ${count} en total`,
    open: (caption) => `Ver en grande: ${caption}`,
    position: (index, count) => `(${index} de ${count})`,
    dialog: "Captura en grande",
    previous: "Captura anterior",
    next: "Captura siguiente",
    close: "Cerrar",
  },
  blog: {
    description:
      "Notas cortas sobre decisiones de método en proyectos de datos y sobre lo que no salió como esperaba.",
    intro:
      "Textos cortos sobre decisiones que tomé en un proyecto, cosas que aprendí leyendo y análisis de lo que no salió como esperaba.",
    empty: "Todavía no hay nada publicado.",
    breadcrumb: "Ruta de navegación",
    minutes: "min de lectura",
  },
  notFound: {
    title: "Esta página no existe.",
    text: "Puede que el enlace haya cambiado o que nunca haya existido.",
    back: "Volver al inicio",
  },
};

export const ui: Record<Lang, Ui> = { en, es };
