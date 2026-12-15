"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Screen } from "@/data/projects";
import type { ToolGroup } from "@/data/stack";
import { localePath, type Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";
import { useToolFilter } from "./tool-filter";

type Props = {
  lang: Lang;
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
export function ProjectsSection({ lang, screens, groups, otherWork }: Props) {
  const t = ui[lang].gallery;
  const { tool, setTool } = useToolFilter();
  const lit = tool
    ? groups
        .flatMap((g) => g.tools)
        .find((item) => item.name === tool)
        ?.projects.map((p) => p.slug)
    : undefined;

  const render = (screen: Screen) => (
    <ScreenLink
      key={screen.slug}
      lang={lang}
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
                {t.lit} <strong>{tool}</strong>
              </span>
              <button
                type="button"
                className="button button-light"
                onClick={() => setTool(null)}
              >
                {t.showAll}
              </button>
            </div>
          )}
        </div>

        <div className="section-head">
          <h2 id="projects-title" className="title">
            {t.title}
          </h2>
          <p className="lead">
            {t.lead}
          </p>
        </div>

        <div className="wall">
          <div className="wall-center">
            {screens.filter((s) => s.size === "large").map(render)}
            <div className="watcher">
              <Image
                src="/img/gabriel-reyna-back.webp"
                alt={t.watcher}
                width={618}
                height={1400}
                sizes="16rem"
              />
            </div>
          </div>
          {screens.filter((s) => s.size !== "large").map(render)}
        </div>

        <div className="other-work">
          <h3>{t.other}</h3>
          <ul>
            {otherWork.map((p) => (
              <li key={p.slug}>
                <strong>{p.title}</strong>
                {p.line}
                <br />
                <Link href={localePath(lang, `/projects/${p.slug}`)}>
                  {t.openTitle(p.title)}
                </Link>
              </li>
            ))}
            <li>
              <strong>{t.crypto.title}</strong>
              {t.crypto.line}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ScreenLink({
  lang,
  screen,
  off,
}: {
  lang: Lang;
  screen: Screen;
  off: boolean;
}) {
  const id = `screen-${screen.slug}`;
  return (
    <Link
      href={localePath(lang, `/projects/${screen.slug}`)}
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
          <b>{ui[lang].gallery.open}</b>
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
