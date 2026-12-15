"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ToolGroup } from "@/data/stack";
import { useToolFilter } from "@/components/project/tool-filter";
import { ToolMark } from "./tool-mark";

/** How many related projects the phone shows before it only counts them. */
const SHOWN = 3;

/**
 * The stack as a conversation: pick a tool and the phone answers what it is,
 * where it was used and in which projects. No percentages.
 */
export function StackSection({ groups }: { groups: readonly ToolGroup[] }) {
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
          Tech stack
        </h2>
        <p className="lead">
          Pick a tool to see what it is and where I used it.
        </p>
      </div>

      <div className="stack">
        <div className="tool-groups">
          {groups.map((g) => (
            <div key={g.label} className="tool-group">
              <h3>{g.label}</h3>
              <div className="chips">
                {g.tools.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    className="chip"
                    aria-pressed={t.name === name}
                    onClick={() => setName(t.name)}
                  >
                    <ToolMark tool={t} />
                    {t.name}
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
                <p className="message message-out">What is it?</p>
                <p className="message message-in">{tool.what}</p>
                <p className="message message-out">Where did you use it?</p>
                <p className="message message-in">{tool.how}</p>
                {tool.projects.slice(0, SHOWN).map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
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
                  <p className="thread-more">and {hidden} more</p>
                )}
                {tool.projects.some((p) => p.src) && (
                  <a
                    href="#projects"
                    className="button"
                    onClick={() => setTool(tool.name)}
                  >
                    Light up these projects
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
