import type { Metadata } from "next";
import { getPostMetas } from "@/lib/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { alternates } from "@/i18n/lang";
import { getLang } from "@/i18n/server";
import { ui } from "@/i18n/ui";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: ui[lang].writing,
    description: ui[lang].blog.description,
    alternates: alternates(lang, "/writing"),
  };
}

export default async function WritingPage() {
  const lang = await getLang();
  const t = ui[lang];
  const posts = getPostMetas(lang);

  return (
    <div className="mx-auto max-w-[70rem] px-6 md:px-12 py-16 md:py-24">
      <header className="mb-12 md:mb-16 max-w-[var(--measure)]">
        <h1 className="font-display text-[2.125rem] md:text-display tracking-tight">
          {t.writing}
        </h1>
        <p className="mt-6 text-ink-muted">
          {t.blog.intro}
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-ink-muted">{t.blog.empty}</p>
      ) : (
        <div>
          {posts.map((post) => (
            <BlogCard key={post.slug} lang={lang} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
