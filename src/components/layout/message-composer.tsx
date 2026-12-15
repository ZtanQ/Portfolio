"use client";

import { useState } from "react";
import { email } from "@/data/socials";

const subjects = [
  "A role or internship",
  "A data project",
  "A question about a project",
];

/**
 * Prepares an email and hands it to the visitor's own app. Nothing is sent
 * or stored by the site, so there is no backend behind this window.
 */
export function MessageComposer() {
  const [subject, setSubject] = useState(subjects[0]);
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
      <p className="composer-title">New message</p>
      <div>
        <span className="composer-label">To</span>
        {email}
      </div>
      <div role="group" aria-labelledby="message-subject">
        <span id="message-subject" className="composer-label">
          Subject
        </span>
        <div className="chips">
          {subjects.map((s) => (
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
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi Gabriel,"
        />
      </div>
      <div className="actions">
        <a href={href} className="button button-solid">
          Open in my email app
        </a>
        <button
          type="button"
          className="button"
          onClick={copy}
          aria-live="polite"
        >
          {copied ? "Address copied" : "Copy address"}
        </button>
      </div>
    </div>
  );
}
