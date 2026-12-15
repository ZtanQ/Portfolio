/**
 * Single source of truth for site metadata.
 * Change it here, not on each page.
 */
export const site = {
  name: "Gabriel Reyna",
  role: "Data Science and Data Analytics",
  location: "Lima, Peru",

  // Vercel default domain. Swap here if a custom domain is set up later.
  url: "https://portfolio-ztanq.vercel.app",

  description:
    "Data science and data analytics projects by Gabriel Reyna: the data, the method, the result and the limits of each one.",

  headline:
    "Computer Science student working in data science and data analytics",

  intro:
    "I work on the step between a dataset and a decision: cleaning the data, modeling it and showing the result so someone can use it. So far that has meant stock forecasts for a children’s shelter, food waste in home kitchens and apartment prices in Lima.",

  /**
   * Flip to true once the PDF is actually in public/cv/. While false, the
   * download links don't render at all — better than a 404 on the main CTA.
   */
  cvAvailable: true,
  cvPath: "/cv/gabriel-reyna-cv.pdf",
} as const;
