"use client";

import { useState } from "react";

/** Stops everything that moves by itself. Sippy still answers to clicks. */
export function StillButton() {
  const [still, setStill] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={still}
      aria-label="Stop the moving water"
      title={still ? "Let the water flow" : "Stop the moving water"}
      className="grid size-11 place-items-center rounded-full ring-2 ring-copper transition-colors ring-inset hover:bg-copper/40 aria-pressed:bg-copper"
      onClick={() => {
        document.documentElement.toggleAttribute("data-still", !still);
        setStill(!still);
      }}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
        {still ? (
          <path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800A.8.8 0 0 0 8 5.200z" />
        ) : (
          <path d="M6.500 5h3.500v14H6.500zM14 5h3.500v14H14z" />
        )}
      </svg>
    </button>
  );
}
