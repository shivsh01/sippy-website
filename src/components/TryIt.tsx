"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useVisit } from "@/lib/visit";
import { DEFAULT_MESSAGE, Reminder } from "./Reminder";
import { Tray } from "./Tray";

/** The same limit as in the app. */
const MAX_LENGTH = 80;

const IDEAS = [
  { text: "Your plants got water today. Did you?" },
  { text: "Boss says: drink." },
  { text: "पानी पी लो, दोस्त!", lang: "hi" },
];

/** Visitors write a message, and Sippy says it on a small Windows screen. */
export function TryIt() {
  const [visit, dispatch] = useVisit();
  const [message, setMessage] = useState("");
  const screen = useRef<HTMLDivElement>(null);
  const id = useId();

  // Sippy walks in when visitors get here, not while they are still at the top of the page.
  useEffect(() => {
    if (!screen.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        dispatch("call");
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(screen.current);
    return () => observer.disconnect();
  }, [dispatch]);

  const say = (text: string) => {
    setMessage(text);
    // Comes back to say it, if Sippy had already left.
    dispatch("call");
  };

  return (
    <section
      id="try"
      aria-labelledby={`${id}-title`}
      className="grid gap-x-16 gap-y-10 px-5 py-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-16 lg:py-32"
    >
      <div className="lg:self-end">
        <h2
          id={`${id}-title`}
          className="font-display text-[min(11vw,4rem)] leading-none text-balance lg:text-[clamp(3.25rem,4.6vw,5.5rem)]"
        >
          Put words in Sippy’s mouth.
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty">
          Be nice, be bossy, or use your own language. Sippy says whatever you
          write.
        </p>
      </div>

      <div
        ref={screen}
        className="relative h-[29rem] overflow-hidden rounded-3xl border-8 border-[#03170f] bg-copper [--drop:8.5rem] [--edge:0.75rem] sm:[--edge:1.25rem] lg:row-span-2 lg:h-[36rem] lg:[--drop:11rem] lg:[--edge:2rem]"
      >
        <Wallpaper />
        <Notepad />
        <div className="absolute inset-x-0 top-0 bottom-11">
          <Reminder
            visit={visit}
            dispatch={dispatch}
            message={message.trim() || undefined}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-end bg-forest px-5 text-sm">
          <Tray />
        </div>
      </div>

      <div className="lg:self-start">
        <label htmlFor={`${id}-message`} className="block font-semibold">
          Your message
        </label>
        <input
          id={`${id}-message`}
          type="text"
          value={message}
          maxLength={MAX_LENGTH}
          placeholder={DEFAULT_MESSAGE}
          autoComplete="off"
          aria-describedby={`${id}-count`}
          onChange={(event) => say(event.target.value)}
          className="mt-3 block h-14 w-full rounded-2xl bg-white px-5 text-lg text-forest placeholder:text-forest/65"
        />
        <p
          id={`${id}-count`}
          className="mt-2 text-sm text-white/80 tabular-nums"
        >
          {message.length} of {MAX_LENGTH} characters
        </p>

        <p className="mt-7 font-semibold" id={`${id}-ideas`}>
          Or borrow one
        </p>
        <ul
          aria-labelledby={`${id}-ideas`}
          className="mt-3 flex flex-wrap gap-2.5"
        >
          {IDEAS.map(({ text, lang }) => (
            <li key={text}>
              <button
                type="button"
                lang={lang}
                aria-pressed={message === text}
                onClick={() => say(text)}
                className="min-h-11 cursor-pointer rounded-3xl px-5 py-2 text-left font-medium ring-2 ring-copper transition-colors ring-inset hover:bg-copper/40 aria-pressed:bg-copper"
              >
                {text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Wallpaper() {
  return (
    <svg
      viewBox="0 0 800 560"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
      aria-hidden
    >
      <path
        d="M0 330 C140 230 260 260 380 330 S640 430 800 290 V560 H0 Z"
        className="fill-ember"
      />
      <path
        d="M0 440 C160 360 300 470 460 440 S700 380 800 430 V560 H0 Z"
        className="fill-copper-deep"
      />
    </svg>
  );
}

/** Someone's unfinished work, to show that Sippy only visits. */
function Notepad() {
  return (
    <div
      aria-hidden
      className="absolute top-6 left-5 w-[min(24rem,82%)] overflow-hidden rounded-xl bg-[#0b3524] shadow-[0_1rem_2.5rem_rgb(3_23_15/0.35)] lg:top-10 lg:left-8"
    >
      <div className="flex items-center justify-between bg-white/10 px-4 py-2.5 text-xs font-medium">
        Report.txt
        <span className="flex gap-3.5">
          {["M1 6h10", "M1.5 1.5h9v9h-9z", "M1.5 1.5l9 9m0-9l-9 9"].map((d) => (
            <svg
              key={d}
              viewBox="0 0 12 12"
              className="size-3"
              fill="none"
              stroke="currentColor"
            >
              <path d={d} />
            </svg>
          ))}
        </span>
      </div>
      <p className="h-64 p-4 text-sm leading-relaxed lg:h-80">
        Hi team,
        <br />
        the report is almost done. I only need to check the last three numbers
        and then I will
        <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-white" />
      </p>
    </div>
  );
}
