import type { ReactNode } from "react";
import { DragAround } from "./DragAround";
import { Intro } from "./Intro";
import { Pace } from "./Pace";
import { Title } from "./Title";
import { WaterDrop } from "./WaterDrop";

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="max-w-4xl">
        <Title id="features-title" act="leave" text="A good guest knows when to leave." />
        <Intro
          className="mt-6 max-w-xl"
          text="Sippy comes when it suits you, never takes over your keyboard, and is gone again after a click. If you don’t answer, it leaves by itself after a minute."
        />
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        <Feature
          className="bg-taskbar md:col-span-2 lg:col-span-4"
          title="Your hours, your pace"
          text="Choose how often Sippy visits, and between which hours. Night shifts work too."
        >
          <Pace />
        </Feature>
        <Feature
          className="bg-copper lg:col-span-2"
          title="Quiet in fullscreen"
          text="Films, games and presentations come first. Sippy waits until you are done."
        >
          <Film />
        </Feature>
        <Feature
          className="bg-taskbar lg:col-span-2"
          title="Sips add up"
          text="Set a daily goal, see your last seven days, and keep a streak going."
        >
          <Week />
        </Feature>
        <Feature
          className="bg-taskbar lg:col-span-2"
          title="Put it anywhere"
          text="Drag Sippy to the spot you like, even on a second monitor. Try it here."
        >
          <DragAround />
        </Feature>
        <Feature
          className="bg-white text-forest md:col-span-2 lg:col-span-2"
          title="Bring your own character"
          text="Put four short transparent videos in a folder, and your cat does the asking."
        >
          <Clips />
        </Feature>
      </div>

      <p className="mt-10 max-w-3xl text-lg leading-relaxed text-pretty">
        <strong>And the small things:</strong> pause it for an hour, start it with Windows, turn on
        a soft chime, or switch the walking off if you prefer less movement.
      </p>
    </section>
  );
}

function Feature({
  title,
  text,
  className,
  children,
}: {
  title: string;
  text: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <article data-reveal className={`card flex flex-col rounded-3xl p-6 sm:p-8 ${className}`}>
      <h3 className="text-2xl leading-tight font-bold">{title}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-pretty">{text}</p>
      <div className="mt-auto pt-8">{children}</div>
    </article>
  );
}

/** A film in fullscreen, with Sippy waiting outside. */
function Film() {
  return (
    <div className="relative mr-14" aria-hidden>
      <div className="absolute right-0 bottom-0 w-24 translate-x-14">
        <WaterDrop className="character is-idle block w-full overflow-visible" />
      </div>
      <div className="relative flex h-44 flex-col justify-end rounded-xl border-4 border-[#03170f] bg-forest p-4">
        <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto size-14 fill-white">
          <path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.5-6.5a.8.8 0 0 0 0-1.4L9.200 4.800A.8.8 0 0 0 8 5.500z" />
        </svg>
        <div className="h-1.5 rounded-full bg-white/25">
          <div className="h-full w-3/5 rounded-full bg-ember" />
        </div>
      </div>
    </div>
  );
}

const GOAL = 8;
const MOST = 10;
const WEEK = [
  { day: "Tue", sips: 6 },
  { day: "Wed", sips: 8 },
  { day: "Thu", sips: 9 },
  { day: "Fri", sips: 8 },
  { day: "Sat", sips: 10 },
  { day: "Sun", sips: 8 },
  { day: "Mon", sips: 5 },
];

function Week() {
  return (
    <figure>
      <div
        role="img"
        aria-label={`Example week: ${WEEK.map(({ day, sips }) => `${day} ${sips}`).join(", ")} sips. The goal is ${GOAL}.`}
      >
        <div className="relative grid h-40 grid-cols-7 items-end gap-2">
          {WEEK.map(({ day, sips }) => (
            <div
              key={day}
              className={`rounded-t-md ${sips >= GOAL ? "bg-ember" : "bg-white/30"}`}
              style={{ height: `${(sips / MOST) * 100}%` }}
            />
          ))}
          <div
            className="absolute inset-x-0 border-t-2 border-dashed border-white"
            style={{ bottom: `${(GOAL / MOST) * 100}%` }}
          />
        </div>
        <div className="mt-2 grid grid-cols-7 gap-2 text-center text-sm">
          {WEEK.map(({ day }) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm">
        An example week. The dashed line is a goal of {GOAL} sips, reached five days in a row.
      </figcaption>
    </figure>
  );
}

function Clips() {
  return (
    <div>
      <ul className="divide-y divide-forest/15 border-y border-forest/15 font-medium">
        {["walk-in.webm", "idle.webm", "talk.webm", "walk-out.webm"].map((file) => (
          <li key={file} className="py-2.5">
            {file}
          </li>
        ))}
      </ul>
      <a
        href="https://github.com/shivsh01/sippy/blob/main/docs/characters.md"
        className="mt-5 inline-block py-1 font-bold underline underline-offset-4 focus-visible:outline-forest"
      >
        How to make the videos
      </a>
    </div>
  );
}
