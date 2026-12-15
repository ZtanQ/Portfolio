import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProject, getProjects, type Project } from "@/data/projects";
import { findTool } from "@/data/stack";
import { ToolMark } from "@/components/layout/tool-mark";
import { architectureDiagrams } from "@/components/project/architecture";
import { ProjectChart } from "@/components/project/project-chart";
import { ProjectGallery } from "@/components/project/project-gallery";
import { alternates, localePath } from "@/i18n/lang";
import { getLang } from "@/i18n/server";
import { ui } from "@/i18n/ui";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProjects("en").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const project = getProject(lang, slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.line,
    alternates: alternates(lang, `/projects/${slug}`),
  };
}

/**
 * Same eight parts for every project, so a reader who opened one knows where
 * to look in the next. Facts that have not been confirmed leave no empty row.
 */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const lang = await getLang();
  const project = getProject(lang, slug);
  if (!project) notFound();

  const projects = getProjects(lang);
  const t = ui[lang].project;
  const [cover, ...screenshots] = project.images;
  const Architecture = architectureDiagrams[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    { label: t.myPart, value: project.myPart },
    { label: t.team, value: project.team },
    { label: t.course, value: project.course },
  ].filter((f) => f.value);
  // Short points read better side by side; sentences need the full line.
  const shortPoints = project.methodology.points.every((p) => p.length < 40);

  return (
    <article>
      <header className="case-hero">
        <div className="wrap">
          <Link href={localePath(lang, "/#projects")} className="case-back">
            {t.all}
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
                  <dt>{t.code}</dt>
                  <dd>
                    <RepoLinks
                      repos={project.repos}
                      label={t.github}
                      className="button-light"
                    />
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
        <nav aria-label={t.index} className="case-index">
          {Object.entries(t.parts).map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="case-body">
          <section id="overview">
            <h2>{t.parts.overview}</h2>
            <p>{project.overview}</p>
          </section>

          <section id="problem">
            <h2>{t.parts.problem}</h2>
            <p>{project.problem}</p>
          </section>

          <section id="objective">
            <h2>{t.parts.objective}</h2>
            <p>{project.objective}</p>
          </section>

          <section id="data">
            <h2>{t.parts.data}</h2>
            {project.data.facts && project.data.facts.length > 0 && (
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
            <h2>{t.parts.methodology}</h2>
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
            <h2>{t.parts.process}</h2>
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
                <h3>{t.architecture}</h3>
                <Architecture lang={lang} />
              </>
            )}
            {screenshots.length > 0 && (
              <>
                <h3>{t.screens}</h3>
                {t.screensNote && <p>{t.screensNote}</p>}
                <ProjectGallery lang={lang} images={screenshots} />
              </>
            )}
          </section>

          <section id="results">
            <h2>{t.parts.results}</h2>
            {project.results.charts?.map((chart) => (
              <ProjectChart
                key={chart.title}
                chart={chart}
                numbers={t.numbers}
              />
            ))}
            <ul className="case-points">
              {project.results.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <h3>{t.limits}</h3>
            <ul className="case-points">
              {project.limitations.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </section>

          <section id="technologies">
            <h2>{t.parts.technologies}</h2>
            <div className="chips">
              {project.technologies.map((name) => {
                const tool = findTool(name);
                return tool ? (
                  <Link key={name} href={localePath(lang, "/#stack")} className="chip">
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
                <RepoLinks
                  repos={project.repos}
                  label={t.github}
                  className="button-solid"
                />
              </div>
            )}
          </section>

          <nav aria-label={t.more} className="case-next">
            <Link href={localePath(lang, "/#projects")} className="button">
              {t.all}
            </Link>
            <Link
              href={localePath(lang, `/projects/${next.slug}`)}
              className="button"
            >
              {t.next(next.title)}
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}

function RepoLinks({
  repos,
  label,
  className,
}: {
  repos: Project["repos"];
  label: string;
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
      {label}
    </a>
  ));
}
