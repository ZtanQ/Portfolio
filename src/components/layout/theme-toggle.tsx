"use client";

import { useLayoutEffect } from "react";

/**
 * Dark unless the visitor chose light. The theme lives in an attribute of
 * <html> and CSS shows the icon that applies, so there is no React state that
 * could disagree with the page while it loads.
 */
export function ThemeToggle({
  toLight,
  toDark,
}: {
  toLight: string;
  toDark: string;
}) {
  // The script in layout.tsx already did this on every normal load. Next.js
  // builds the 404 page in the browser, where that script doesn't run.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("theme") === "light") {
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      // Storage blocked: stays dark.
    }
  }, []);

  function toggle() {
    const root = document.documentElement;
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // Storage blocked: the theme still changes, it just isn't remembered.
    }
  }

  return (
    <button type="button" onClick={toggle} className="theme-toggle">
      <span className="to-light">
        <span className="sr-only">{toLight}</span>
        <Icon>
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4" />
        </Icon>
      </span>
      <span className="to-dark">
        <span className="sr-only">{toDark}</span>
        <Icon>
          <path d="M17 11.8A7.2 7.2 0 0 1 8.2 3a7.2 7.2 0 1 0 8.8 8.8Z" />
        </Icon>
      </span>
    </button>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
