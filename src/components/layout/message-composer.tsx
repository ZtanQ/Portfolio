"use client";

import { useState } from "react";
import { email } from "@/data/socials";
import type { Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";

/**
 * Prepares an email and hands it to the visitor's own app. Nothing is sent
 * or stored by the site, so there is no backend behind this window.
 */
export function MessageComposer({ lang }: { lang: Lang }) {
  const t = ui[lang].contact;
  const [subject, setSubject] = useState(t.subjects[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is on the page and can be selected.
    }
  }

  return (
    <div className="composer">
      <p className="composer-title">{t.window}</p>
      <div>
        <span className="composer-label">{t.to}</span>
        {email}
      </div>
      <div role="group" aria-labelledby="message-subject">
        <span id="message-subject" className="composer-label">
          {t.subject}
        </span>
        <div className="chips">
          {t.subjects.map((s) => (
            <button
              key={s}
              type="button"
              className="chip"
              aria-pressed={s === subject}
              onClick={() => setSubject(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="composer-label">
          {t.message}
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.placeholder}
        />
      </div>
      <div className="actions">
        <a href={href} className="button button-solid">
          {t.open}
        </a>
        <button
          type="button"
          className="button"
          onClick={copy}
          aria-live="polite"
        >
          {copied ? t.copied : t.copy}
        </button>
      </div>
    </div>
  );
}
