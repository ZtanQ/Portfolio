"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { localePath, routeOf, type Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";
import { ThemeToggle } from "./theme-toggle";

/**
 * The five home sections are the navigation, from any page. On the home page
 * the link of the section in view is marked; the progress bar is CSS only.
 */
export function SiteHeader({ lang }: { lang: Lang }) {
  const t = ui[lang].header;
  const route = routeOf(usePathname());
  const isHome = route === "/";
  const [inView, setInView] = useState("about");

  useEffect(() => {
    if (!isHome) return;
    // A thin band a third of the way down: only one section crosses it.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setInView(entry.target.id);
        }
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const id of Object.keys(ui.en.header.sections)) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [isHome]);

  const current = isHome
    ? inView
    : route.startsWith("/projects/")
      ? "projects"
      : null;
  const other: Lang = lang === "en" ? "es" : "en";
  // Same page in the other language and, on the home page, same section.
  const otherHref =
    localePath(other, route) +
    (isHome && inView !== "about" ? `#${inView}` : "");

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href={localePath(lang, "/")} className="site-name">
          {site.name}
        </Link>
        <nav aria-label={t.label} className="site-nav">
          {Object.entries(t.sections).map(([id, label]) => (
            <Link
              key={id}
              href={localePath(lang, `/#${id}`)}
              aria-current={id === current ? "true" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-tools">
          {site.cvAvailable && (
            <a href={site.cvPath} className="site-cv">
              CV
            </a>
          )}
          {/* A full load, so nothing on the page stays in the old language. */}
          <a
            href={otherHref}
            lang={other}
            hrefLang={other}
            className="site-lang"
          >
            {other === "es" ? "Español" : "English"}
          </a>
          <ThemeToggle toLight={t.toLight} toDark={t.toDark} />
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
