"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ProjectImage } from "@/data/projects";

/**
 * Arrows over a stack of screenshots, plus a full-size view. No library, no
 * autoplay. The large view is a native `<dialog>`: `showModal()` brings
 * Escape, focus containment and an inert page behind it for free.
 */
export function ProjectGallery({
  images,
}: {
  images: readonly ProjectImage[];
}) {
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
      <Arrow direction="left" onClick={() => go(-1)} />
      <Arrow direction="right" onClick={() => go(1)} />
    </>
  );

  // The dialog stays inside the group, so its key events reach this handler.
  return (
    <div
      role="group"
      aria-label={`Screenshots, ${count} of them`}
      onKeyDown={onKeyDown}
      className="viewer"
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`View full size: ${current.caption}`}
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
          {current.caption} ({index + 1} of {count})
        </p>
        {arrows}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Screenshot, full size"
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
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}

function Arrow({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        direction === "left" ? "Previous screenshot" : "Next screenshot"
      }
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
