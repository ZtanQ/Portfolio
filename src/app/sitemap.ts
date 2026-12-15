import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getProjects } from "@/data/projects";
import { alternates, langs, localePath } from "@/i18n/lang";
import { getPostMetas } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) =>
    new URL(path, site.url).href.replace(/\/$/, "");

  /** One entry per language, each one listing both. */
  const entries = (
    path: string,
    options: Omit<MetadataRoute.Sitemap[number], "url">,
  ): MetadataRoute.Sitemap =>
    langs.map((lang) => ({
      url: absolute(localePath(lang, path)),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternates(lang, path).languages).map(
            ([key, value]) => [key, absolute(value)],
          ),
        ),
      },
      ...options,
    }));

  return [
    ...["/", "/writing"].flatMap((path) =>
      entries(path, {
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.8,
      }),
    ),
    ...getProjects("en").flatMap((p) =>
      entries(`/projects/${p.slug}`, {
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.7,
      }),
    ),
    ...getPostMetas("en").flatMap((post) =>
      entries(`/writing/${post.slug}`, {
        lastModified: new Date(post.date),
        changeFrequency: "yearly",
        priority: 0.6,
      }),
    ),
  ];
}
