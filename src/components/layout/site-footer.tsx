import Link from "next/link";
import { site, siteText } from "@/data/site";
import { socials } from "@/data/socials";
import { localePath, type Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          {site.name}, {siteText[lang].location}, {new Date().getFullYear()}
        </p>
        <ul>
          <li>
            <Link href={localePath(lang, "/writing")}>{ui[lang].writing}</Link>
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                {s.href.startsWith("mailto:") ? ui[lang].email : s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
