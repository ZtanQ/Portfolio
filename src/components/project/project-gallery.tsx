"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ProjectImage } from "@/data/projects";
import type { Lang } from "@/i18n/lang";
import { ui } from "@/i18n/ui";

/**
 * Arrows over a stack of screenshots, plus a full-size view. No library, no
 * autoplay. The large view is a native `<dialog>`: `showModal()` brings
 * Escape, focus containment and an inert page behind it for free.
 */
export function ProjectGallery({
  lang,
  images,
}: {
  lang: Lang;
  images: readonly ProjectImage[];
}) {
  const t = ui[lang].viewer;
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const current = images[index];

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(e.key === "ArrowLeft" ? -1 : 1);
  }

  const arrows = count > 1 && (
    <>
      <Arrow direction="left" label={t.previous} onClick={() => go(-1)} />
      <Arrow direction="right" label={t.next} onClick={() => go(1)} />
    </>
  );

  // The dialog stays inside the group, so its key events reach this handler.
  return (
    <div
      role="group"
      aria-label={t.label(count)}
      onKeyDown={onKeyDown}
      className="viewer"
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={t.open(current.caption)}
        className="viewer-open"
      >
        <span className="bezel">
          <Image
            src={current.src}
            alt={current.alt}
            width={1600}
            height={1000}
            sizes="(min-width: 800px) 48rem, 92vw"
          />
        </span>
      </button>
      <div className="viewer-bar">
        <p aria-live="polite">
          {current.caption} {t.position(index + 1, count)}
        </p>
        {arrows}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={t.dialog}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="viewer-dialog"
      >
        <Image
          src={current.src}
          alt={current.alt}
          width={1600}
          height={1000}
          sizes="94vw"
        />
        <div className="viewer-bar">
          <p>{current.caption}</p>
          {arrows}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="button button-light"
          >
            {t.close}
          </button>
        </div>
      </dialog>
    </div>
  );
}

function Arrow({
  direction,
  label,
  onClick,
}: {
  direction: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="viewer-arrow"
    >
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path
          d={
            direction === "left"
              ? "M 10 2 L 4 8 L 10 14"
              : "M 6 2 L 12 8 L 6 14"
          }
        />
      </svg>
    </button>
  );
}
