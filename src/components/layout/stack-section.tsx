"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ToolGroup } from "@/data/stack";
import { localePath, type Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";
import { useToolFilter } from "@/components/project/tool-filter";
import { ToolMark } from "./tool-mark";

/** How many related projects the phone shows before it only counts them. */
const SHOWN = 3;

/**
 * The stack as a conversation: pick a tool and the phone answers what it is,
 * where it was used and in which projects. No percentages.
 */
export function StackSection({
  lang,
  groups,
}: {
  lang: Lang;
  groups: readonly ToolGroup[];
}) {
  const t = ui[lang].stack;
  const { setTool } = useToolFilter();
  const [name, setName] = useState(groups[0].tools[0].name);

  const group = groups.find((g) => g.tools.some((t) => t.name === name))!;
  const tool = group.tools.find((t) => t.name === name)!;
  const hidden = tool.projects.length - SHOWN;

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="wrap section"
    >
      <div className="section-head">
        <h2 id="stack-title" className="title">
          {t.title}
        </h2>
        <p className="lead">
          {t.lead}
        </p>
      </div>

      <div className="stack">
        <div className="tool-groups">
          {groups.map((g) => (
            <div key={g.label} className="tool-group">
              <h3>{g.label}</h3>
              <div className="chips">
                {g.tools.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className="chip"
                    aria-pressed={item.name === name}
                    onClick={() => setName(item.name)}
                  >
                    <ToolMark tool={item} />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="phone">
          <div className="phone-screen">
            <div className="phone-head">
              <ToolMark tool={tool} />
              <div>
                <strong>{tool.name}</strong>
                <small>{group.label}</small>
              </div>
            </div>
            <div className="thread" aria-live="polite">
              {/* The key restarts the messages when the tool changes. */}
              <div key={tool.name} className="thread-messages">
                <p className="message message-out">{t.what}</p>
                <p className="message message-in">{tool.what}</p>
                <p className="message message-out">{t.how}</p>
                <p className="message message-in">{tool.how}</p>
                {tool.projects.slice(0, SHOWN).map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(lang, `/projects/${p.slug}`)}
                    className="attachment"
                  >
                    {p.src && (
                      <Image
                        src={p.src}
                        alt=""
                        width={1600}
                        height={1000}
                        sizes="84px"
                      />
                    )}
                    <span>{p.title}</span>
                  </Link>
                ))}
                {tool.elsewhere && (
                  <a href="#experience" className="attachment">
                    <span>{tool.elsewhere}</span>
                  </a>
                )}
                {hidden > 0 && (
                  <p className="thread-more">{t.more(hidden)}</p>
                )}
                {tool.projects.some((p) => p.src) && (
                  <a
                    href="#projects"
                    className="button"
                    onClick={() => setTool(tool.name)}
                  >
                    {t.light}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
