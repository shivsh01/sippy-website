import type { CSSProperties } from "react";

/** A paragraph whose words surface one after another. */
export function Intro({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p data-reveal className={`intro text-lg leading-relaxed text-pretty ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, index) => [
          index > 0 && " ",
          <span key={index} style={{ "--i": index } as CSSProperties}>
            {word}
          </span>,
        ])}
      </span>
    </p>
  );
}
