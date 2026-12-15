import type { Lang } from "@/i18n/lang";

/**
 * Single source of truth for site metadata.
 * Change it here, not on each page.
 */
export const site = {
  name: "Gabriel Reyna",

  // Vercel default domain. Swap here if a custom domain is set up later.
  url: "https://portfolio-ztanq.vercel.app",

  /**
   * Flip to true once the PDF is actually in public/cv/. While false, the
   * download links don't render at all — better than a 404 on the main CTA.
   */
  cvAvailable: true,
  cvPath: "/cv/gabriel-reyna-cv.pdf",
} as const;

type SiteText = {
  role: string;
  location: string;
  description: string;
  headline: string;
  intro: string;
};

export const siteText: Record<Lang, SiteText> = {
  en: {
    role: "Data Science and Data Analytics",
    location: "Lima, Peru",
    description:
      "Data science and data analytics projects by Gabriel Reyna: the data, the method, the result and the limits of each one.",
    headline:
      "Computer Science student working in data science and data analytics",
    intro:
      "I work on the step between a dataset and a decision: cleaning the data, modeling it and showing the result so someone can use it. So far that has meant stock forecasts for a children’s shelter, food waste in home kitchens and apartment prices in Lima.",
  },
  es: {
    role: "Ciencia de datos y análisis de datos",
    location: "Lima, Perú",
    description:
      "Proyectos de ciencia de datos y análisis de datos de Gabriel Reyna: los datos, el método, el resultado y los límites de cada uno.",
    headline:
      "Estudiante de Ciencias de la Computación con enfoque en ciencia y análisis de datos",
    intro:
      "Trabajo en el paso entre un conjunto de datos y una decisión: limpiar los datos, modelarlos y mostrar el resultado para que alguien pueda usarlo. Hasta ahora eso ha sido pronosticar el stock de un albergue infantil, medir el desperdicio de comida en hogares y estimar precios de departamentos en Lima.",
  },
};
