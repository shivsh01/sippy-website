import type { CSSProperties, ReactNode } from "react";
import { Cat } from "./Cat";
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
      <h3 className="card-title text-2xl leading-tight font-bold">
        <span className="sr-only">{title}</span>
        <span aria-hidden>
          {title.split(" ").map((word, index, words) => [
            index > 0 && " ",
            <span
              key={index}
              className="card-word inline-block whitespace-nowrap"
              style={{ "--word": index } as CSSProperties}
            >
              {Array.from(word, (letter, position) => (
                <span
                  key={position}
                  className="letter"
                  style={
                    { "--i": words.slice(0, index).join("").length + position } as CSSProperties
                  }
                >
                  <span>{letter}</span>
                </span>
              ))}
            </span>,
          ])}
        </span>
      </h3>
      <p className="mt-3 max-w-md leading-relaxed text-pretty">{text}</p>
      <div className="mt-auto pt-8">{children}</div>
    </article>
  );
}

/** A film plays in fullscreen. Sippy peeks, hides again, and comes out when it is over. */
function Film() {
  return (
    <div className="relative mr-14" aria-hidden>
      <div className="absolute right-0 bottom-0 w-24 translate-x-14">
        <div className="peek flow">
          <WaterDrop className="character is-idle block w-full overflow-visible" />
        </div>
      </div>
      <div className="relative h-44 overflow-hidden rounded-xl border-4 border-[#03170f] bg-forest">
        <div className="film-sun flow absolute top-6 left-[58%] size-12 rounded-full bg-ember" />
        {/* Two equal halves, so that the hills can roll on without a jump. */}
        <svg
          viewBox="0 0 800 100"
          preserveAspectRatio="none"
          className="hills flow absolute bottom-0 left-0 h-24 w-[200%]"
        >
          <path
            d="M0 50 C100 0 100 0 200 50 S300 100 400 50 C500 0 500 0 600 50 S700 100 800 50 V100 H0 Z"
            className="fill-copper-deep"
          />
          <path
            d="M0 70 C50 40 50 40 100 70 S150 100 200 70 S250 40 300 70 S350 100 400 70 S450 40 500 70 S550 100 600 70 S650 40 700 70 S750 100 800 70 V100 H0 Z"
            className="fill-taskbar"
          />
        </svg>
        <p className="the-end flow absolute inset-0 grid place-items-center bg-forest font-display text-3xl opacity-0">
          The end
        </p>
        <div className="absolute inset-x-4 bottom-4 h-1.5 overflow-hidden rounded-full bg-white/30">
          <div className="film-time flow h-full origin-left scale-x-60 rounded-full bg-ember" />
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
          {WEEK.map(({ day, sips }, index) => (
            <div
              key={day}
              className="bar relative"
              style={{ height: `${(sips / MOST) * 100}%`, "--i": index } as CSSProperties}
            >
              <div
                className={`size-full rounded-t-md ${sips >= GOAL ? "bg-ember" : "bg-white/30"} ${index === WEEK.length - 1 ? "gulp flow" : ""}`}
              />
              {index === WEEK.length - 1 && (
                <svg
                  viewBox="26 4 108 164"
                  className="sip flow absolute bottom-full left-1/2 -ml-2 w-4 opacity-0"
                >
                  <path
                    d="M80 8 C88 38 130 72 130 114 A50 50 0 0 1 30 114 C30 72 72 38 80 8 Z"
                    fill="#6bb7f7"
                  />
                </svg>
              )}
            </div>
          ))}
          <div
            className="goal-line absolute inset-x-0 border-t-2 border-dashed border-white"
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
      <div className="flex gap-4">
        <ul className="grow divide-y divide-forest/15 border-y border-forest/15 font-medium">
          {["walk-in.webm", "idle.webm", "talk.webm", "walk-out.webm"].map((file, index) => (
            <li key={file} className="relative px-2 py-2.5">
              <span
                aria-hidden
                className="clip-row flow absolute inset-0 bg-ember/22 opacity-0"
                style={{ "--i": index } as CSSProperties}
              />
              <span className="relative">{file}</span>
            </li>
          ))}
        </ul>
        {/* The cat plays the file that is lit up. */}
        <div aria-hidden className="relative w-28 shrink-0 overflow-hidden">
          <div className="cat flow absolute bottom-0 left-1 w-24">
            <div className="waddle flow">
              <Cat className="block w-full" />
            </div>
          </div>
          <span className="cat-says flow absolute top-1 left-2 rounded-xl bg-forest px-3 py-1.5 text-sm font-bold text-white opacity-0">
            Drink!
          </span>
        </div>
      </div>
      <a
        href="https://github.com/shivsh01/sippy/blob/main/docs/characters.md"
        className="mt-5 inline-block py-1 font-bold underline underline-offset-4 focus-visible:outline-forest"
      >
        How to make the videos
      </a>
    </div>
  );
}
