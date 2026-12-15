import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Lang } from "@/i18n/lang";

/**
 * Inglés en content/blog y español en content/blog/es, con el mismo nombre de
 * archivo: el cambio de idioma lleva de una versión a la otra.
 */
function blogDir(lang: Lang): string {
  const dir = path.join(process.cwd(), "content", "blog");
  return lang === "en" ? dir : path.join(dir, lang);
}

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string; // ISO
  description?: string;
  tags: readonly string[];
  readingMinutes: number;
};

export type BlogPost = BlogPostMeta & {
  content: string; // Cuerpo MDX crudo
};

function readingMinutes(text: string): number {
  // 220 palabras por minuto, mínimo 1.
  const words = text.trim().split(/\s+/u).length;
  return Math.max(1, Math.round(words / 220));
}

function readPost(dir: string, fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx?$/u, "");
  const raw = fs.readFileSync(path.join(dir, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? new Date().toISOString().slice(0, 10)),
    description: data.description ? String(data.description) : undefined,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    readingMinutes: readingMinutes(content),
    content,
  };
}

export function getAllPosts(lang: Lang): readonly BlogPost[] {
  const dir = blogDir(lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/u.test(f))
    .map((f) => readPost(dir, f))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostMetas(lang: Lang): readonly BlogPostMeta[] {
  return getAllPosts(lang).map(({ content: _content, ...meta }) => meta);
}

export function getPost(lang: Lang, slug: string): BlogPost | undefined {
  return getAllPosts(lang).find((p) => p.slug === slug);
}
