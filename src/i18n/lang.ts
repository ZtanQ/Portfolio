/**
 * English lives at the root and Spanish under /es. Every route sits in
 * app/[lang]; next.config.ts rewrites the addresses without a prefix to /en.
 */
export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

/** Public address of a route: "/#stack" is "/es#stack" in Spanish. */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return `/${lang}${path.replace(/^\/(?=#|$)/, "")}`;
}

/** The route without its language. Accepts the rewritten /en paths too. */
export function routeOf(pathname: string): string {
  return pathname.replace(/^\/(?:en|es)(?=\/|$)/, "") || "/";
}

/** Canonical address plus the same page in each language, for metadata. */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: localePath(lang, path),
    languages: {
      en: path,
      es: localePath("es", path),
      "x-default": path,
    },
  };
}
