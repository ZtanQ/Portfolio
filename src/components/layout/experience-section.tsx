"use client";

import { useState } from "react";
import Link from "next/link";
import { pages, type Entry } from "@/data/experience";

/**
 * A tablet with one page per category. Every page is in the HTML and the
 * inactive ones are hidden, so the content doesn't depend on a click to exist.
 */
export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const turn = (step: number) =>
    setActive((i) => (i + step + pages.length) % pages.length);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="desk"
    >
      <div className="wrap section">
        <div className="section-head">
          <h2 id="experience-title" className="title">
            Experience and education
          </h2>
        </div>

        <div className="tablet">
          <div className="tablet-screen">
            <div
              role="group"
              aria-label="Categories"
              className="tablet-tabs"
            >
              {pages.map((page, i) => (
                <button
                  key={page.label}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {page.label}
                </button>
              ))}
            </div>

            <div className="tablet-page">
              <div aria-live="polite">
                {pages.map((page, i) => (
                  <div
                    key={page.label}
                    hidden={i !== active}
                    className="tablet-entries"
                  >
                    <h3>{page.label}</h3>
                    {page.entries.map((entry) => (
                      <article key={entry.title} className="entry">
                        <p className="entry-period">{entry.period}</p>
                        <div>
                          <h4>{entry.title}</h4>
                          <p>{entry.detail}</p>
                          {entry.link && (
                            <EntryLink title={entry.title} link={entry.link} />
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>

              <div className="tablet-pager">
                <button
                  type="button"
                  className="button"
                  onClick={() => turn(-1)}
                >
                  Previous
                </button>
                <span>
                  Page {active + 1} of {pages.length}
                </span>
                <button type="button" className="button" onClick={() => turn(1)}>
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EntryLink({
  title,
  link,
}: {
  title: string;
  link: NonNullable<Entry["link"]>;
}) {
  const text = (
    <>
      {link.label}
      <span className="sr-only">: {title}</span>
    </>
  );
  return link.href.startsWith("/writing") ? (
    <Link href={link.href}>{text}</Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}
