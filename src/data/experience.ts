import type { Lang } from "@/i18n/lang";
import { pagesEs } from "./experience.es";

/**
 * Pages of the tablet, each one from the oldest entry to the newest.
 *
 * The two game studios are mentions only: role, studio and dates. That work
 * has its own portfolio and is not described here.
 *
 * Certificates live in public/certificates as images. Only documents without
 * an ID number or grades go there.
 */
export type Entry = {
  period: string;
  title: string;
  detail: string;
  link?: { label: string; href: string };
};

export type Page = { label: string; entries: readonly Entry[] };

const certificate = (file: string) => ({
  label: "View certificate",
  href: `/certificates/${file}.webp`,
});

const pagesEn: readonly Page[] = [
  {
    label: "Education",
    entries: [
      {
        period: "Final terms",
        title: "BSc in Computer Science",
        detail:
          "Universidad Peruana de Ciencias Aplicadas (UPC), Lima. Preparing my thesis.",
      },
      {
        period: "English",
        title: "B2 level",
        detail:
          "Full program at Británico and the Cambridge First (FCE) exam, 2025.",
      },
      {
        period: "French",
        title: "B1 level",
        detail: "CAF and DELF exams taken.",
      },
    ],
  },
  {
    label: "Professional Experience",
    entries: [
      {
        period: "Jan to Mar 2024",
        title: "Data Analytics Intern",
        detail:
          "Cirion Technologies, Next Generation program. I reviewed and cleaned data, updated documentation and presented the results in Power BI.",
        link: certificate("cirion-next-generation"),
      },
      {
        period: "Since Sep 2025",
        title: "Co-founder and project supervisor",
        detail: "Camote Studio",
      },
      {
        period: "Sep to Dec 2026",
        title: "Unity Developer Lead",
        detail: "Rural Games Studio",
      },
    ],
  },
  {
    label: "Certifications",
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
    label: "Courses",
    entries: [
      {
        period: "Jul 2025",
        title: "Computer Vision, Artificial Intelligence",
        detail:
          "UPC Winter School. Five days with Nils Murrugarra-Llerena, from the University of Pittsburgh.",
        link: certificate("computer-vision-winter-school"),
      },
      {
        period: "Nov 2025",
        title: "Excel Skills for Business: Intermediate II",
        detail: "Macquarie University, on Coursera",
        link: certificate("excel-intermediate-ii"),
      },
    ],
  },
  {
    label: "Achievements",
    entries: [
      {
        period: "2026",
        title: "PMI LATAM hackathon",
        detail:
          "URBIX, an app for Lima’s traffic built on data that already exists. I proposed the app flow and defended the idea before the jury.",
        link: certificate("pmi-latam-hackathon"),
      },
      {
        period: "2026",
        title: "Stellar Odyssey hackathon",
        detail:
          "MergePay. I connected the AI service that suggests ideas when a user adds a placeholder.",
        link: {
          label: "View repository",
          href: "https://github.com/CodyLionVivo/mergepay",
        },
      },
      {
        period: "Published note",
        title: "When a perfect score is bad news",
        detail: "What an F1 of exactly 1.0 told me about my own data.",
        link: {
          label: "Read the note",
          href: "/writing/when-a-perfect-score-is-bad-news",
        },
      },
    ],
  },
];

export const pages: Record<Lang, readonly Page[]> = {
  en: pagesEn,
  es: pagesEs,
};
