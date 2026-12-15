import type { Lang } from "@/i18n/lang";
import { getProjects } from "./projects";
import { groupsEs, toolsEs } from "./stack.es";

/**
 * Every tool here points at something that proves it was used: one or more
 * projects, or a job. If a tool has no evidence, it stays out of the list.
 * Related projects come from each project's `technologies`, so the phone, the
 * gallery filter and the project pages always agree.
 */
export type RelatedProject = { slug: string; title: string; src?: string };

export type Tool = {
  name: string;
  /** File in public/logos. Tools without an official logo use `monogram`. */
  logo?: string;
  monogram?: string;
  what: string;
  how: string;
  projects: readonly RelatedProject[];
  /** Evidence outside the projects. */
  elsewhere?: string;
};

export type ToolGroup = { label: string; tools: readonly Tool[] };

type ToolSource = Omit<Tool, "projects">;

const source: readonly { label: string; tools: readonly ToolSource[] }[] = [
  {
    label: "Programming Languages",
    tools: [
      {
        name: "Python",
        logo: "python",
        what: "A general-purpose language, and the most common one for working with data.",
        how: "In every data project on this page, from cleaning tables to training models.",
      },
      {
        name: "SQL",
        monogram: "SQL",
        what: "The language for asking a database questions.",
        how: "To model users, assessments and results in the Career Assessment Platform.",
      },
      {
        name: "Java",
        logo: "java",
        what: "A language often used for large server applications.",
        how: "For the server side of the Career Assessment Platform.",
      },
    ],
  },
  {
    label: "Data Analysis & Processing",
    tools: [
      {
        name: "Polars",
        logo: "polars",
        what: "A Python library for working with large tables quickly.",
        how: "For the cleaning pipeline in Smart Kitchen: 25,819 stock movements and six quality rules.",
      },
      {
        name: "Pandas",
        logo: "pandas",
        what: "A Python library for working with tables.",
        how: "To prepare the LendingClub loans, and to repeat the Smart Kitchen cleaning and confirm both versions agree.",
      },
    ],
  },
  {
    label: "Data Visualization",
    tools: [
      {
        name: "Tableau",
        logo: "tableau",
        what: "A tool for building interactive dashboards.",
        how: "For the Smart Kitchen dashboard: ten sheets, four key figures and a filter by household.",
      },
      {
        name: "Power BI",
        logo: "powerbi",
        what: "Microsoft’s tool for reports and dashboards.",
        how: "To present results during my internship at Cirion Technologies.",
        elsewhere: "Data Analytics Intern, Cirion",
      },
      {
        name: "Streamlit",
        logo: "streamlit",
        what: "A way to turn Python code into a web app.",
        how: "For the ALDIMI, recommender and Lima prices apps, so people can use the models without writing code.",
      },
      {
        name: "Gradio",
        logo: "gradio",
        what: "A quick way to give a model a screen people can try.",
        how: "To let anyone upload a photo to FruitGuard and get an answer.",
      },
    ],
  },
  {
    label: "Databases",
    tools: [
      {
        name: "SQLite",
        logo: "sqlite",
        what: "A small database that lives in a single file.",
        how: "To keep stock and patient records together behind the ALDIMI dashboard.",
      },
      {
        name: "PostgreSQL",
        logo: "postgresql",
        what: "A database for applications with many linked tables.",
        how: "To store users, assessments and results in the Career Assessment Platform.",
      },
    ],
  },
  {
    label: "Machine Learning",
    tools: [
      {
        name: "scikit-learn",
        logo: "scikitlearn",
        what: "A Python library with the standard machine learning methods.",
        how: "To group consumption patterns in the recommender and to train models in the Lima prices project.",
      },
      {
        name: "XGBoost",
        monogram: "XG",
        what: "A model that combines many small decision trees.",
        how: "To classify clinical risk in ALDIMI. Macro F1 went from 0.61 with a single tree to 0.75.",
      },
      {
        name: "SHAP",
        monogram: "SH",
        what: "A method that shows what pushed a prediction up or down.",
        how: "To explain each risk result in ALDIMI, because the staff need to check it.",
      },
      {
        name: "OpenCV",
        logo: "opencv",
        what: "A library for working with images.",
        how: "To measure color, texture and shape in FruitGuard, and to find the grid in a Kakuro photo.",
      },
      {
        name: "OR-Tools",
        monogram: "OR",
        what: "Google’s library for problems made of rules.",
        how: "To solve the Kakuro board once its numbers are read. 54 of 58 came out right.",
      },
    ],
  },
  {
    label: "Tools & Platforms",
    tools: [
      {
        name: "Git",
        logo: "git",
        what: "Keeps the history of a project’s code.",
        how: "In every project. The project pages link to the public repositories.",
      },
    ],
  },
  {
    label: "Web Development",
    tools: [
      {
        name: "Spring Boot",
        logo: "springboot",
        what: "A Java framework for building web services.",
        how: "For the API of the Career Assessment Platform.",
      },
    ],
  },
];

function translate(group: (typeof source)[number]): (typeof source)[number] {
  const label = groupsEs[group.label];
  if (!label) throw new Error(`stack.es.ts: missing "${group.label}"`);
  return {
    label,
    tools: group.tools.map((tool) => {
      const text = toolsEs[tool.name];
      if (!text) throw new Error(`stack.es.ts: missing "${tool.name}"`);
      return { ...tool, ...text };
    }),
  };
}

export function getStack(lang: Lang): readonly ToolGroup[] {
  const projects = getProjects(lang);
  return (lang === "es" ? source.map(translate) : source).map((group) => ({
    label: group.label,
    tools: group.tools.map((tool) => ({
      ...tool,
      projects: projects
        .filter(
          (p) => tool.name === "Git" || p.technologies.includes(tool.name),
        )
        .map((p) => ({ slug: p.slug, title: p.title, src: p.images[0]?.src })),
    })),
  }));
}

/** Only the mark of the tool: its name is the same in both languages. */
export function findTool(
  name: string,
): Pick<Tool, "logo" | "monogram"> | undefined {
  return source.flatMap((g) => g.tools).find((t) => t.name === name);
}
