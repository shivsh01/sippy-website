import type { CSSProperties } from "react";

const LINES = ["Someone’s here", "about your", "water."];

/** The letters fall in like drops, and later react to Sippy. See globals.css. */
export function Headline() {
  // Counts through all lines, so that the letters land one after another.
  const firstLetter = LINES.map(
    (_, line) => LINES.slice(0, line).join("").length,
  );

  return (
    <h1 className="headline font-display text-[min(12vw,6rem)] leading-[0.95] tracking-[-0.01em] lg:text-[clamp(4.5rem,7.6vw,8.5rem)]">
      {/* Screen readers would spell out the separate letters. */}
      <span className="sr-only">{LINES.join(" ")}</span>
      {LINES.map((text, line) => (
        <span key={text} aria-hidden className="block whitespace-pre">
          {Array.from(text, (letter, index) => (
            <span
              key={index}
              className="letter"
              style={
                {
                  "--i": firstLetter[line] + index,
                  "--in-line": index,
                } as CSSProperties
              }
            >
              <span>{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
