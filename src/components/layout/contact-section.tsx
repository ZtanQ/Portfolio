import { site } from "@/data/site";
import { email, socials } from "@/data/socials";
import type { Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";
import { MessageComposer } from "./message-composer";

export function ContactSection({ lang }: { lang: Lang }) {
  const t = ui[lang].contact;
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="wrap section"
    >
      <div className="contact">
        <div className="contact-text">
          <h2 id="contact-title" className="title">
            {t.title}
          </h2>
          <p className="lead">{t.lead}</p>
          <a href={`mailto:${email}`} className="contact-email">
            {email}
          </a>
          <div className="contact-links">
            {socials
              .filter((s) => s.href.startsWith("http"))
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <span>{s.handle}</span>
                </a>
              ))}
            {site.cvAvailable && (
              <a href={site.cvPath}>
                CV<span>PDF</span>
              </a>
            )}
          </div>
        </div>
        <MessageComposer lang={lang} />
      </div>
    </section>
  );
}
