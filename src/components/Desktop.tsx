"use client";

import { useEffect } from "react";
import { useVisit } from "@/lib/visit";
import { Reminder } from "./Reminder";
import { Tray } from "./Tray";

const DAILY_GOAL = 8;

/** The lower part of the opening screen, where Sippy walks in on a taskbar. */
export function Desktop() {
  const [visit, dispatch] = useVisit();

  useEffect(() => {
    const timer = setTimeout(dispatch, 500, "call");
    return () => clearTimeout(timer);
  }, [dispatch]);

  return (
    <>
      <div className="pointer-events-none relative mt-auto h-[25rem] lg:absolute lg:inset-x-0 lg:bottom-14 lg:h-[36rem]">
        <div className="absolute inset-0 overflow-hidden">
          <Ripples />
        </div>
        <Reminder visit={visit} dispatch={dispatch} />
      </div>
      <Taskbar sips={visit.sips} />
    </>
  );
}

function Taskbar({ sips }: { sips: number }) {
  const shown = Math.min(sips, DAILY_GOAL);
  return (
    <div
      data-floor
      className="flex h-14 items-center justify-between border-t border-white/10 bg-taskbar px-5 text-sm sm:px-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-16"
    >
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
          {sips >= DAILY_GOAL ? "Daily goal reached" : `${shown} of ${DAILY_GOAL} sips today`}
        </span>
      </div>
      <Tray className="max-[24rem]:hidden" />
    </div>
  );
}

/** Rings on the floor, as if the drop had just landed there. */
function Ripples() {
  return (
    <svg
      viewBox="-600 -150 1200 300"
      className="absolute right-[calc(var(--edge)-20rem)] bottom-[-7rem] ripples w-[52rem] lg:right-[calc(var(--edge)-29rem)] lg:bottom-[-10rem] lg:w-[76rem]"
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
