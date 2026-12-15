import Image from "next/image";
import { site, siteText } from "@/data/site";
import type { Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";

export function AboutSection({ lang }: { lang: Lang }) {
  const t = ui[lang].about;
  return (
    <section id="about" aria-label={t.label} className="wrap about">
      <div className="about-text">
        <h1>{site.name}</h1>
        <p className="about-role">{siteText[lang].headline}</p>
        <p className="lead">{siteText[lang].intro}</p>
        <div className="actions">
          <a href="#projects" className="button button-solid">
            {t.projects}
          </a>
          {site.cvAvailable && (
            <a href={site.cvPath} className="button">
              {t.cv}
            </a>
          )}
        </div>
      </div>

      <Image
        src="/img/gabriel-reyna-lentes.webp"
        alt={t.photo}
        width={1200}
        height={1500}
        sizes="(min-width: 720px) 36vw, 90vw"
        className="about-photo"
        preload
      />
    </section>
  );
}
