import type { CSSProperties } from "react";

/** How the letters arrive. Each one acts out what its title says. See globals.css. */
type Act = "type" | "pop" | "leave" | "wave" | "walk" | "rise";

export function Title({ id, text, act }: { id: string; text: string; act: Act }) {
  const words = text.split(" ");
  const firstLetter = words.map((_, index) => words.slice(0, index).join("").length);

  return (
    <h2
      id={id}
      data-reveal
      className={`title title-${act} font-display text-[min(11vw,4rem)] leading-none text-balance lg:text-[clamp(3.25rem,4.6vw,5.5rem)]`}
    >
      {/* Screen readers would spell out the separate letters. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wordIndex) => [
          wordIndex > 0 && " ",
          <span key={wordIndex} className="word inline-block whitespace-nowrap">
            {Array.from(word, (letter, index) => (
              <span
                key={index}
                className="letter"
                style={{ "--i": firstLetter[wordIndex] + index } as CSSProperties}
              >
                <span>{letter}</span>
              </span>
            ))}
          </span>,
        ])}
      </span>
    </h2>
  );
}
