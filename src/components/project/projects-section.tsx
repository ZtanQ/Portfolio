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
  large: "(min-width: 1081px) 55vw, (min-width: 721px) 46vw, 92vw",
  wide: "(min-width: 1081px) 38vw, (min-width: 721px) 46vw, 92vw",
  medium: "(min-width: 1081px) 30vw, (min-width: 721px) 46vw, 78vw",
  small: "(min-width: 1081px) 22vw, (min-width: 721px) 46vw, 78vw",
};

/**
 * A wall of screens. Size sets the hierarchy: the two main projects keep
 * their place and the rest becomes a row to swipe on a phone.
 *
 * Title, category and figure are always visible. The one-line description
 * slides over the screen on hover or focus, and stays in view where there is
 * no hover.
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
  const isMain = (s: Screen) => s.size === "large" || s.size === "wide";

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

        <div className="wall">
          <div className="wall-head">
            <h2 id="projects-title" className="title">
              Featured projects
            </h2>
            <p className="lead">
              Seven projects, each one on its own screen. Open any of them to
              see the data, the method and the result.
            </p>
          </div>

          {screens.filter(isMain).map(render)}
          <div className="wall-row">
            {screens.filter((s) => !isMain(s)).map(render)}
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
      <span className="screen-stand" aria-hidden="true" />
      <div className="screen-text">
        <h3 id={id}>{screen.title}</h3>
        <span className="screen-figure">{screen.figure}</span>
        <span className="screen-category">{screen.category}</span>
        <p id={`${id}-line`} className="screen-line">
          {screen.line}
        </p>
      </div>
    </Link>
  );
}
