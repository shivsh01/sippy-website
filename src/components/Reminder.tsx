import { useEffect, useRef, type Dispatch, type RefObject } from "react";
import type { Visit, VisitEvent } from "@/lib/visit";
import { splash } from "@/lib/water";
import { WaterDrop } from "./WaterDrop";

export const DEFAULT_MESSAGE = "Psst… time for a sip of water!";

interface Props {
  visit: Visit;
  dispatch: Dispatch<VisitEvent>;
  message?: string;
}

/**
 * Sippy with the speech bubble. Stands at the bottom of the nearest positioned parent, which
 * sets the size with --drop and the distance from the right side with --edge.
 */
export function Reminder({ visit, dispatch, message = DEFAULT_MESSAGE }: Props) {
  const { phase, visits } = visit;
  const character = useRef<SVGSVGElement>(null);
  useLookAtPointer(character);

  return (
    <>
      <div
        className={`walker walker-${phase} absolute right-(--edge) bottom-0 w-(--drop)`}
        onAnimationEnd={(event) => {
          // Ignore the arms and legs.
          if (event.target === event.currentTarget) dispatch("actEnded");
        }}
      >
        <WaterDrop
          ref={character}
          className={`character is-${phase} block w-full overflow-visible`}
        />
      </div>

      {phase === "talk" && (
        <section
          aria-label="A reminder from Sippy"
          className="bubble pointer-events-auto absolute right-(--edge) bottom-[calc(var(--drop)*1.25+1.5rem)] w-72 max-w-[calc(100%-2*var(--edge))] rounded-3xl bg-white p-5 text-forest"
        >
          <p
            className={`line-clamp-3 leading-snug font-bold wrap-anywhere ${message.length > 40 ? "text-base" : "text-lg"}`}
          >
            {message}
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              ref={visits > 1 ? takeLostFocus : undefined}
              className="min-h-11 cursor-pointer rounded-full bg-copper px-5 font-bold whitespace-nowrap text-white transition-colors hover:bg-copper-deep"
              onClick={() => {
                const box = character.current?.getBoundingClientRect();
                if (box) splash(box.left + box.width / 2, box.top + box.height * 0.3, 40);
                dispatch("drank");
              }}
            >
              Drank it
            </button>
            <button
              type="button"
              className="min-h-11 cursor-pointer rounded-full px-5 font-bold ring-2 ring-forest/20 transition-colors ring-inset hover:bg-forest/8"
              onClick={() => dispatch("later")}
            >
              Later
            </button>
          </div>
        </section>
      )}

      {phase === "away" && visits > 0 && (
        <button
          type="button"
          ref={takeLostFocus}
          className="pointer-events-auto absolute right-(--edge) bottom-10 min-h-12 cursor-pointer rounded-full bg-copper px-6 font-bold transition-colors hover:bg-copper-deep"
          onClick={() => dispatch("call")}
        >
          Call Sippy back
        </button>
      )}
    </>
  );
}

/** The clicked button disappears, so keyboard users would have to start again from the top. */
function takeLostFocus(button: HTMLButtonElement | null) {
  if (document.activeElement === document.body) button?.focus({ preventScroll: true });
}

function useLookAtPointer(character: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const look = ({ clientX, clientY }: PointerEvent) => {
      const svg = character.current;
      if (!svg) return;
      const box = svg.getBoundingClientRect();
      const x = clientX - (box.left + box.width * 0.45);
      const y = clientY - (box.top + box.height * 0.5);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(distance / 60, 5);
      svg.style.setProperty("--look-x", `${(x / distance) * reach}px`);
      svg.style.setProperty("--look-y", `${(y / distance) * reach}px`);
    };
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, [character]);
}
