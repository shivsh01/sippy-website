"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Intro } from "./Intro";
import { Title } from "./Title";

const TIMES = ["1:00 PM", "12:00 PM", "11:00 AM", "10:00 AM"];

const REACTIONS = [
  "Go on, close them. You know you want to.",
  "One down.",
  "You are quick.",
  "Did you read that one?",
  "Four reminders closed, and still no water.",
];

/** Visitors close ordinary pop-ups themselves, which makes the point better than a claim would. */
export function PopUps() {
  const [closed, setClosed] = useState(0);
  const stack = useRef<HTMLDivElement>(null);

  const show = (count: number) => {
    flushSync(() => setClosed(count));
    // The clicked button is gone, so move keyboard users on to the next one.
    stack.current?.querySelector<HTMLElement>(":scope > :not([inert]) button")?.focus();
  };

  return (
    <section
      aria-labelledby="popups-title"
      className="grid items-center gap-x-16 gap-y-12 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28"
    >
      <div className="order-last lg:order-first">
        <div ref={stack} className="relative mx-auto h-72 max-w-md">
          {closed === TIMES.length && (
            <div className="absolute inset-0 grid place-items-center">
              <button
                type="button"
                className="min-h-12 cursor-pointer rounded-full bg-copper px-6 font-bold transition-colors hover:bg-copper-deep"
                onClick={() => show(0)}
              >
                Bring them back
              </button>
            </div>
          )}
          {TIMES.map((time, index) => {
            const depth = index - closed;
            const isClosed = depth < 0;
            return (
              <div
                key={time}
                inert={depth !== 0}
                className={`absolute inset-x-0 top-0 rounded-2xl bg-white p-5 text-forest shadow-[0_0.75rem_2rem_rgb(3_23_15/0.4)] transition duration-300 ease-out ${isClosed ? "invisible translate-x-1/2 opacity-0" : ""}`}
                style={{
                  zIndex: TIMES.length - index,
                  ...(!isClosed && {
                    transform: `translateY(${depth * 2.25}rem) scale(${1 - depth * 0.05})`,
                  }),
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm">Reminder, {time}</p>
                    <p className="mt-2 text-lg font-bold">It is time to drink water</p>
                    <p>Please remember to drink water.</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Close the ${time} reminder`}
                    className="-mt-2 -mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-forest/10 focus-visible:outline-forest"
                    onClick={() => show(index + 1)}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className="size-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      aria-hidden
                    >
                      <path d="M1.5 1.5l9 9m0-9l-9 9" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <p aria-live="polite" className="text-center font-semibold">
          {REACTIONS[closed]}
        </p>
      </div>

      <div>
        <Title id="popups-title" act="pop" text="You’re too good at closing pop-ups." />
        <Intro
          className="mt-6 max-w-md"
          text="After a week, your hand closes them before you have read a word. A small drop that walks in, looks at you and waits for an answer is much harder to ignore."
        />
      </div>
    </section>
  );
}
