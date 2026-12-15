import Link from "next/link";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          {site.name}, {site.location}, {new Date().getFullYear()}
        </p>
        <ul>
          <li>
            <Link href="/writing">Writing</Link>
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
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
