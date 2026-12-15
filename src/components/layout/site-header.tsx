"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/**
 * The five home sections are the navigation, from any page. On the home page
 * the link of the section in view is marked; the progress bar is CSS only.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [isHome]);

  const current = isHome
    ? inView
    : pathname.startsWith("/projects/")
      ? "projects"
      : null;

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="site-name">
          {site.name}
        </Link>
        <nav aria-label="Sections" className="site-nav">
          {sections.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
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
          <ThemeToggle
            toLight="Switch to light mode"
            toDark="Switch to dark mode"
          />
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
