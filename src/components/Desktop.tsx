"use client";

import { useEffect, useReducer, useRef, useSyncExternalStore } from "react";
import { DropIcon, WaterDrop } from "./WaterDrop";

const DAILY_GOAL = 8;

type Phase = "away" | "walkIn" | "talk" | "celebrate" | "walkOut";
type Event = "call" | "drank" | "later" | "actEnded";

interface Visit {
  phase: Phase;
  sips: number;
  /** How often Sippy has walked in. */
  visits: number;
}

const AFTER: Partial<Record<Phase, Phase>> = {
  walkIn: "talk",
  celebrate: "walkOut",
  walkOut: "away",
};

function nextVisit(visit: Visit, event: Event): Visit {
  const { phase, sips, visits } = visit;
  switch (event) {
    case "call":
      return phase === "away"
        ? { phase: "walkIn", sips, visits: visits + 1 }
        : visit;
    case "drank":
      return phase === "talk"
        ? { phase: "celebrate", sips: sips + 1, visits }
        : visit;
    case "later":
      return phase === "talk" ? { phase: "walkOut", sips, visits } : visit;
    case "actEnded":
      return { ...visit, phase: AFTER[phase] ?? phase };
  }
}

/** A working preview of a reminder: Sippy walks in, asks, reacts and leaves. */
export function Desktop() {
  const [{ phase, sips, visits }, dispatch] = useReducer(nextVisit, {
    phase: "away",
    sips: 0,
    visits: 0,
  });
  const character = useRef<SVGSVGElement>(null);
  useLookAtPointer(character);

  useEffect(() => {
    const timer = setTimeout(dispatch, 500, "call");
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="pointer-events-none relative mt-auto h-[25rem] lg:absolute lg:inset-x-0 lg:bottom-14 lg:h-[36rem]">
        <div className="absolute inset-0 overflow-hidden">
          <Ripples />
        </div>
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
            className="bubble pointer-events-auto absolute right-(--edge) bottom-[calc(var(--drop)*1.25+1.5rem)] w-72 rounded-3xl bg-white p-5 text-forest"
          >
            <p className="text-lg leading-snug font-bold">
              Psst… time for a sip of water!
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                // Only after a click on "Call Sippy back", so that keyboard users keep their place.
                autoFocus={visits > 1}
                className="min-h-11 cursor-pointer rounded-full bg-copper px-5 font-bold text-white transition-colors hover:bg-copper-deep"
                onClick={() => dispatch("drank")}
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
            autoFocus
            className="pointer-events-auto absolute right-(--edge) bottom-10 min-h-12 cursor-pointer rounded-full bg-copper px-6 font-bold transition-colors hover:bg-copper-deep"
            onClick={() => dispatch("call")}
          >
            Call Sippy back
          </button>
        )}
      </div>

      <Taskbar sips={sips} />
    </>
  );
}

function Taskbar({ sips }: { sips: number }) {
  const shown = Math.min(sips, DAILY_GOAL);
  return (
    <div className="flex h-14 items-center justify-between border-t border-white/10 bg-taskbar px-5 text-sm sm:px-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-16">
      <div className="flex items-center gap-3">
        <span className="flex gap-1" aria-hidden>
          {Array.from({ length: DAILY_GOAL }, (_, index) => (
            <svg key={index} viewBox="26 4 108 164" className="h-5 w-auto">
              <path
                d="M80 8 C88 38 130 72 130 114 A50 50 0 0 1 30 114 C30 72 72 38 80 8 Z"
                className={`transition-colors duration-300 ${index < shown ? "fill-white" : "fill-white/20"}`}
              />
            </svg>
          ))}
        </span>
        <span aria-live="polite" className="whitespace-nowrap">
          {sips >= DAILY_GOAL
            ? "Daily goal reached"
            : `${shown} of ${DAILY_GOAL} sips today`}
        </span>
      </div>
      <div
        className="flex items-center gap-4 whitespace-nowrap max-[24rem]:hidden"
        aria-hidden
      >
        <DropIcon className="h-5 w-auto" />
        <Clock />
      </div>
    </div>
  );
}

function onTick(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

function Clock() {
  const time = useSyncExternalStore(
    onTick,
    () =>
      new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
    () => "",
  );
  return <span className="tabular-nums">{time}</span>;
}

/** Rings on the floor, as if the drop had just landed there. */
function Ripples() {
  return (
    <svg
      viewBox="-600 -150 1200 300"
      className="absolute right-[calc(var(--edge)-20rem)] bottom-[-7rem] w-[52rem] lg:right-[calc(var(--edge)-29rem)] lg:bottom-[-10rem] lg:w-[76rem]"
      fill="none"
      aria-hidden
    >
      {[1, 2, 3, 4, 5].map((ring) => (
        <ellipse
          key={ring}
          rx={ring * 115}
          ry={ring * 27}
          className="stroke-copper"
          strokeWidth="3"
          opacity={1 - ring * 0.16}
        />
      ))}
    </svg>
  );
}

function useLookAtPointer(character: React.RefObject<SVGSVGElement | null>) {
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
