"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Screen } from "@/data/projects";
import type { ToolGroup } from "@/data/stack";
import { useToolFilter } from "./tool-filter";

type Props = {
  screens: readonly Screen[];
  groups: readonly ToolGroup[];
  otherWork: readonly { slug: string; title: string; line: string }[];
};

const sizes: Record<Screen["size"], string> = {
  large: "(min-width: 721px) 40vw, 92vw",
  small: "(min-width: 721px) 27vw, 46vw",
};

/**
 * Televisions stacked around Gabriel, seen from behind, who looks at them.
 * The main project sits in the center and the rest alternate left and right,
 * in the order of the data.
 *
 * Title and category are always visible; results stay on the project page.
 * The one-line description slides over the screen on hover or focus.
 */
export function ProjectsSection({ screens, groups, otherWork }: Props) {
  const { tool, setTool } = useToolFilter();
  const lit = tool
    ? groups
        .flatMap((g) => g.tools)
        .find((t) => t.name === tool)
        ?.projects.map((p) => p.slug)
    : undefined;

  const render = (screen: Screen) => (
    <ScreenLink
      key={screen.slug}
      screen={screen}
      off={lit ? !lit.includes(screen.slug) : false}
    />
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="gallery">
      <div className="wrap">
        <div role="status">
          {tool && (
            <div className="filter-note">
              <span>
                Lit screens use <strong>{tool}</strong>
              </span>
              <button
                type="button"
                className="button button-light"
                onClick={() => setTool(null)}
              >
                Show all projects
              </button>
            </div>
          )}
        </div>

        <div className="section-head">
          <h2 id="projects-title" className="title">
            Featured projects
          </h2>
          <p className="lead">
            Seven projects, each one on its own screen. Open any of them to
            see the data, the method and the result.
          </p>
        </div>

        <div className="wall">
          <div className="wall-center">
            {screens.filter((s) => s.size === "large").map(render)}
            <div className="watcher">
              <Image
                src="/img/gabriel-reyna-back.webp"
                alt="Gabriel Reyna from behind, sitting in a desk chair and looking at the screens."
                width={618}
                height={1400}
                sizes="16rem"
              />
            </div>
          </div>
          {screens.filter((s) => s.size !== "large").map(render)}
        </div>

        <div className="other-work">
          <h3>Other work</h3>
          <ul>
            {otherWork.map((p) => (
              <li key={p.slug}>
                <strong>{p.title}</strong>
                {p.line}
                <br />
                <Link href={`/projects/${p.slug}`}>
                  Open {p.title}
                </Link>
              </li>
            ))}
            <li>
              <strong>Crypto price loading</strong>
              Loads about 7,500 CSV files in parallel. Python and Pandas.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ScreenLink({ screen, off }: { screen: Screen; off: boolean }) {
  const id = `screen-${screen.slug}`;
  return (
    <Link
      href={`/projects/${screen.slug}`}
      aria-labelledby={id}
      aria-describedby={`${id}-line`}
      className={`screen screen-${screen.size}${off ? " screen-off" : ""}`}
    >
      <span className="bezel">
        <ViewTransition name={id} share="screen-open" default="none">
          <Image
            src={screen.src}
            alt={screen.alt}
            width={1600}
            height={1000}
            sizes={sizes[screen.size]}
          />
        </ViewTransition>
        <span className="screen-over" aria-hidden="true">
          {screen.line}
          <b>Open project</b>
        </span>
      </span>
      <div className="screen-text">
        <h3 id={id}>{screen.title}</h3>
        <span className="screen-category">{screen.category}</span>
        <p id={`${id}-line`} className="screen-line">
          {screen.line}
        </p>
      </div>
    </Link>
  );
}
