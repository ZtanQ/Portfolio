import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects, getProject } from "@/data/projects";
import { findTool } from "@/data/stack";
import { ToolMark } from "@/components/layout/tool-mark";
import { architectureDiagrams } from "@/components/project/architecture";
import { ProjectChart } from "@/components/project/project-chart";
import { ProjectGallery } from "@/components/project/project-gallery";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.line,
  };
}

const parts = [
  "Overview",
  "Problem",
  "Objective",
  "Data",
  "Methodology",
  "Process",
  "Results",
  "Technologies",
];

/**
 * Same eight parts for every project, so a reader who opened one knows where
 * to look in the next. Facts that have not been confirmed leave no empty row.
 */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const [cover, ...screenshots] = project.images;
  const Architecture = architectureDiagrams[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    { label: "My part", value: project.myPart },
    { label: "Team", value: project.team },
    { label: "Course", value: project.course },
  ].filter((f) => f.value);
  // Short points read better side by side; sentences need the full line.
  const shortPoints = project.methodology.points.every((p) => p.length < 40);

  return (
    <article>
      <header className="case-hero">
        <div className="wrap">
          <Link href="/#projects" className="case-back">
            All projects
          </Link>
          <div className="case-head">
            <div>
              <h1>{project.title}</h1>
              <p className="case-lede">{project.lede}</p>
            </div>
            <dl className="case-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              {project.repos.length > 0 && (
                <div>
                  <dt>Code</dt>
                  <dd>
                    <RepoLinks repos={project.repos} className="button-light" />
                  </dd>
                </div>
              )}
            </dl>
          </div>
          {cover && (
            <div className="case-screen">
              <span className="bezel">
                <ViewTransition
                  name={`screen-${project.slug}`}
                  share="screen-open"
                  default="none"
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1200px) 70rem, 94vw"
                    preload
                  />
                </ViewTransition>
              </span>
            </div>
          )}
        </div>
      </header>
      {cover && <div className="case-screen-space" aria-hidden="true" />}

      <div className="wrap case">
        <nav aria-label="On this page" className="case-index">
          {parts.map((part) => (
            <a key={part} href={`#${part.toLowerCase()}`}>
              {part}
            </a>
          ))}
        </nav>

        <div className="case-body">
          <section id="overview">
            <h2>Overview</h2>
            <p>{project.overview}</p>
          </section>

          <section id="problem">
            <h2>Problem</h2>
            <p>{project.problem}</p>
          </section>

          <section id="objective">
            <h2>Objective</h2>
            <p>{project.objective}</p>
          </section>

          <section id="data">
            <h2>Data</h2>
            {project.data.facts && (
              <dl className="case-numbers">
                {project.data.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p>{project.data.text}</p>
          </section>

          <section id="methodology">
            <h2>Methodology</h2>
            <p>{project.methodology.text}</p>
            <ul
              className={
                shortPoints ? "case-points case-points-short" : "case-points"
              }
            >
              {project.methodology.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.methodology.note && <p>{project.methodology.note}</p>}
          </section>

          <section id="process">
            <h2>Process</h2>
            <ol className="steps">
              {project.process.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  {step.text}
                </li>
              ))}
            </ol>
            {Architecture && (
              <>
                <h3>How the parts connect</h3>
                <Architecture />
              </>
            )}
            {screenshots.length > 0 && (
              <>
                <h3>Screens</h3>
                <p>The interface is in Spanish.</p>
                <ProjectGallery images={screenshots} />
              </>
            )}
          </section>

          <section id="results">
            <h2>Results</h2>
            {project.results.charts?.map((chart) => (
              <ProjectChart key={chart.title} chart={chart} />
            ))}
            <ul className="case-points">
              {project.results.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <h3>Limits</h3>
            <ul className="case-points">
              {project.limitations.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </section>

          <section id="technologies">
            <h2>Technologies</h2>
            <div className="chips">
              {project.technologies.map((name) => {
                const tool = findTool(name);
                return tool ? (
                  <Link key={name} href="/#stack" className="chip">
                    <ToolMark tool={tool} />
                    {name}
                  </Link>
                ) : (
                  <span key={name} className="chip">
                    {name}
                  </span>
                );
              })}
            </div>
            {project.repos.length > 0 && (
              <div className="actions">
                <RepoLinks repos={project.repos} className="button-solid" />
              </div>
            )}
          </section>

          <nav aria-label="More projects" className="case-next">
            <Link href="/#projects" className="button">
              All projects
            </Link>
            <Link href={`/projects/${next.slug}`} className="button">
              Next: {next.title}
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}

function RepoLinks({
  repos,
  className,
}: {
  repos: (typeof projects)[number]["repos"];
  className: string;
}) {
  return repos.map((repo) => (
    <a
      key={repo.url}
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`button ${className}`}
    >
      {repo.label}
    </a>
  ));
}
