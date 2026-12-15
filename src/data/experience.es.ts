import type { Page } from "./experience";

const certificate = (file: string) => ({
  label: "Ver certificado",
  href: `/certificates/${file}.webp`,
});

/** Same pages and entries as the English ones in experience.ts. */
export const pagesEs: readonly Page[] = [
  {
    label: "Educación",
    entries: [
      {
        period: "Últimos ciclos",
        title: "Ciencias de la Computación",
        detail:
          "Universidad Peruana de Ciencias Aplicadas (UPC), Lima. Preparando mi tesis.",
      },
      {
        period: "Inglés",
        title: "Nivel B2",
        detail:
          "Programa completo en el Británico y examen Cambridge First (FCE), 2025.",
      },
      {
        period: "Francés",
        title: "Nivel B1",
        detail: "Exámenes CAF y DELF rendidos.",
      },
    ],
  },
  {
    label: "Experiencia profesional",
    entries: [
      {
        period: "Ene a mar 2024",
        title: "Practicante de Data Analytics",
        detail:
          "Cirion Technologies, programa Next Generation. Revisé y limpié datos, actualicé la documentación y presenté los resultados en Power BI.",
        link: certificate("cirion-next-generation"),
      },
      {
        period: "Desde sep 2025",
        title: "Cofundador y supervisor de proyectos",
        detail: "Camote Studio",
      },
      {
        period: "Sep a dic 2026",
        title: "Unity Developer Lead",
        detail: "Rural Games Studio",
      },
    ],
  },
  {
    label: "Certificaciones",
    entries: [
      {
        period: "Sep 2023",
        title: "Scrum Fundamentals Certified",
        detail: "SCRUMstudy",
        link: certificate("scrum-fundamentals"),
      },
      {
        period: "Nov 2023",
        title: "Introduction to MongoDB",
        detail: "MongoDB",
        link: certificate("introduction-to-mongodb"),
      },
    ],
  },
  {
    label: "Cursos",
    entries: [
      {
        period: "Jul 2025",
        title: "Visión por computadora, inteligencia artificial",
        detail:
          "Escuela de Invierno UPC. Cinco días con Nils Murrugarra-Llerena, de la Universidad de Pittsburgh.",
        link: certificate("computer-vision-winter-school"),
      },
      {
        period: "Nov 2025",
        title: "Excel Skills for Business: Intermediate II",
        detail: "Macquarie University, en Coursera",
        link: certificate("excel-intermediate-ii"),
      },
    ],
  },
  {
    label: "Logros",
    entries: [
      {
        period: "2026",
        title: "Hackathon PMI LATAM",
        detail:
          "URBIX, una app para el tráfico de Lima con datos que ya existen. Propuse el flujo de la app y defendí la idea ante el jurado.",
        link: certificate("pmi-latam-hackathon"),
      },
      {
        period: "2026",
        title: "Hackathon Stellar Odyssey",
        detail:
          "MergePay. Conecté el servicio de IA que sugiere ideas cuando alguien agrega un placeholder.",
        link: {
          label: "Ver repositorio",
          href: "https://github.com/CodyLionVivo/mergepay",
        },
      },
      {
        period: "Nota publicada",
        title: "Cuando un puntaje perfecto es mala noticia",
        detail:
          "Lo que un F1 de exactamente 1.0 me dijo sobre mis propios datos.",
        link: {
          label: "Leer la nota",
          href: "/writing/when-a-perfect-score-is-bad-news",
        },
      },
    ],
  },
];
