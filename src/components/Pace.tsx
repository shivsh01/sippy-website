"use client";

import { useState, type CSSProperties } from "react";

const INTERVALS = [30, 45, 60, 90];
const WORKDAY_MIN = 9 * 60;

/** Pick an interval and see the visits spread over a working day. */
export function Pace() {
  const [interval, setInterval] = useState(45);
  const visits = Math.floor(WORKDAY_MIN / interval);

  return (
    <div>
      <fieldset>
        <legend className="sr-only">Minutes between visits</legend>
        <div className="grid max-w-md grid-cols-4 gap-2">
          {INTERVALS.map((minutes) => (
            <label
              key={minutes}
              className="grid min-h-12 cursor-pointer place-items-center rounded-full font-bold whitespace-nowrap ring-2 ring-copper transition-colors ring-inset hover:bg-copper/40 has-checked:bg-copper has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="interval"
                className="sr-only"
                checked={interval === minutes}
                onChange={() => setInterval(minutes)}
              />
              {minutes} min
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative mt-10 h-3 rounded-full bg-white/15" aria-hidden>
        {/* The bar runs from 8 AM to 7 PM, and the working hours from 9 AM to 6 PM. */}
        <div className="@container absolute inset-y-0 right-[9.09%] left-[9.09%] rounded-full bg-white/30">
          {/* The sun of this day. It starts again together with new drops. */}
          <span
            key={interval}
            className="sun flow absolute top-1/2 left-0 -mt-2.5 -ml-2.5 size-5 rounded-full bg-ember ring-4 ring-ember/35"
          />
          {Array.from({ length: visits }, (_, index) => (
            <span
              key={`${interval}-${index}`}
              className="visit absolute bottom-1 -translate-x-1/2"
              style={{
                left: `${(((index + 1) * interval) / WORKDAY_MIN) * 100}%`,
                animationDelay: `${index * 30}ms`,
              }}
            >
              <svg
                viewBox="26 4 108 164"
                className="hop flow block h-6 w-auto overflow-visible"
                style={{ "--at": ((index + 1) * interval) / WORKDAY_MIN } as CSSProperties}
              >
                <path
                  d="M80 8 C88 38 130 72 130 114 A50 50 0 0 1 30 114 C30 72 72 38 80 8 Z"
                  fill="#2f95ee"
                  stroke="#ffffff"
                  strokeWidth="8"
                />
              </svg>
            </span>
          ))}
          <span className="absolute top-6 left-0 -translate-x-1/2 text-sm whitespace-nowrap">
            9 AM
          </span>
          <span className="absolute top-6 right-0 translate-x-1/2 text-sm whitespace-nowrap">
            6 PM
          </span>
        </div>
      </div>
      <p className="mt-14 text-sm" aria-live="polite">
        About {visits} visits in a day from 9 to 6
      </p>
    </div>
  );
}
