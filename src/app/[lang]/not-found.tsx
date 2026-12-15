import Link from "next/link";
import { localePath } from "@/i18n/lang";
import { getLang } from "@/i18n/server";
import { ui } from "@/i18n/ui";

export default async function NotFound() {
  const lang = await getLang();
  const t = ui[lang].notFound;
  return (
    <div className="mx-auto max-w-[52rem] px-6 md:px-12 py-24 md:py-32">
      <p className="font-mono tabular text-meta text-ink-muted mb-4">404</p>
      <h1 className="font-display text-[2.125rem] md:text-display tracking-tight">
        {t.title}
      </h1>
      <p className="mt-6 max-w-[var(--measure)] text-ink-muted">
        {t.text}
      </p>
      <Link
        href={localePath(lang, "/")}
        className="mt-8 inline-block text-accent border-b border-accent pb-[2px] hover:opacity-75 transition-opacity duration-150"
      >
        {t.back}
      </Link>
    </div>
  );
}
