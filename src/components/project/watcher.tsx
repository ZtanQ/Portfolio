/**
 * Gabriel from behind, in a desk chair, looking up at the wall of screens.
 * Same hair, glasses and dark coat as in the photo. Decorative.
 */
export function Watcher() {
  return (
    <svg
      viewBox="0 0 400 440"
      className="watcher"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="watcher-glow">
          <stop offset="0" stopColor="#f3c37a" stopOpacity="0.34" />
          <stop offset="1" stopColor="#f3c37a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="watcher-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#53617a" />
          <stop offset="1" stopColor="#2a3242" />
        </linearGradient>
        <linearGradient id="watcher-chair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a2692a" />
          <stop offset="1" stopColor="#6b420f" />
        </linearGradient>
      </defs>

      <ellipse cx="200" cy="170" rx="200" ry="170" fill="url(#watcher-glow)" />
      <ellipse cx="200" cy="430" rx="130" ry="8" fill="#0c0a08" />

      {/* Chair base */}
      <path
        d="M200 366v36M200 400l-84 20M200 400l84 20M200 400l-34 26M200 400l34 26"
        fill="none"
        stroke="#4a4238"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g fill="#0c0a08" stroke="#4a4238" strokeWidth="2">
        <circle cx="116" cy="424" r="8" />
        <circle cx="166" cy="429" r="8" />
        <circle cx="234" cy="429" r="8" />
        <circle cx="284" cy="424" r="8" />
      </g>

      {/* Neck, ears and the glasses that show at the sides */}
      <path d="M176 118h48v48h-48z" fill="#b98560" />
      <ellipse cx="149" cy="92" rx="8" ry="14" fill="#cf9a74" />
      <ellipse cx="251" cy="92" rx="8" ry="14" fill="#cf9a74" />
      <path
        d="M140 80l14 5M260 80l-14 5"
        stroke="#e9e1d2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Hair */}
      <path
        d="M200 20c-36-3-55 24-53 60 1 22 6 38 15 49l8-7 6 13 9-9 8 11 9-10 9 10 8-11 8 9 6-13 9 7c8-12 13-28 13-49 1-25-7-42-21-51-9-7-21-9-34-9z"
        fill="#14110f"
      />
      <path
        d="M158 62c5-18 18-29 36-31M170 74c5-15 15-24 29-27M243 66c-4-13-11-21-21-26M232 82c-2-12-7-20-15-25"
        fill="none"
        stroke="#5a5046"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Shirt collar and coat */}
      <path d="M168 146c20 9 44 9 64 0l6 24h-76z" fill="#f7f3ea" />
      <path
        d="M164 158c22 12 50 12 72 0 14 10 37 13 54 22 16 9 22 27 26 50l14 74c3 16-6 26-20 26H90c-14 0-23-10-20-26l14-74c4-23 10-41 26-50 17-9 40-12 54-22z"
        fill="url(#watcher-coat)"
      />
      <path
        d="M164 158c-14 10-37 13-54 22-16 9-22 27-26 50M236 158c14 10 37 13 54 22 16 9 22 27 26 50"
        fill="none"
        stroke="#f3c37a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M113 232l-8 72M287 232l8 72"
        stroke="#1e2531"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Armrests, backrest and seat */}
      <path
        d="M66 322h44M290 322h44M88 326v34h30M312 326v34h-30"
        fill="none"
        stroke="#4a4238"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M140 212h120c12 0 19 8 18 20l-8 106c-1 10-8 16-18 16H148c-10 0-17-6-18-16l-8-106c-1-12 6-20 18-20z"
        fill="url(#watcher-chair)"
      />
      <path
        d="M142 246h116M145 282h110M148 318h104"
        stroke="#4f300a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="112" y="350" width="176" height="20" rx="10" fill="#4f300a" />
    </svg>
  );
}
