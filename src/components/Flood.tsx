import { WaterDrop } from "./WaterDrop";
import { Wave } from "./Wave";

const LINES = ["Sip", "by sip", "by sip."];
const BUBBLES = [
  { left: "12%", size: "1.25rem", delay: "0s" },
  { left: "31%", size: "0.75rem", delay: "-2.1s" },
  { left: "48%", size: "1.75rem", delay: "-4.4s" },
  { left: "66%", size: "1rem", delay: "-1.2s" },
  { left: "83%", size: "1.5rem", delay: "-3.3s" },
];

/** The page stands still while scrolling fills the window with water, and Sippy floats up. */
export function Flood() {
  return (
    <section data-scroll="pin" aria-labelledby="flood-title" className="flood relative h-[220vh]">
      <div className="flood-window sticky top-0 h-dvh overflow-hidden">
        <div aria-hidden className="flood-water absolute inset-0 text-water">
          <div className="absolute right-[8%] bottom-[calc(100%-1.75rem)] w-32 lg:right-[14%] lg:w-52">
            <div className="float flow">
              <WaterDrop className="character is-idle block w-full overflow-visible" />
            </div>
          </div>
          <Wave className="absolute inset-x-0 bottom-[calc(100%-1px)] [--wave-speed:7s]" />
          <div className="absolute inset-0 overflow-hidden bg-current">
            {BUBBLES.map(({ left, size, delay }) => (
              <span
                key={left}
                className="air flow absolute bottom-0 rounded-full border-2 border-white/70"
                style={{ left, width: size, height: size, animationDelay: delay }}
              />
            ))}
          </div>
        </div>
        <div className="relative flex h-full flex-col justify-center px-5 sm:px-10 lg:px-16">
          <h2
            id="flood-title"
            className="font-display text-[min(25vw,27vh)] leading-[0.92] tracking-[-0.01em]"
          >
            {LINES.map((line, index) => (
              <span key={index} className={`flood-line flood-line-${index} block`}>
                {line}{" "}
              </span>
            ))}
          </h2>
        </div>
      </div>
      <Wave className="absolute inset-x-0 bottom-0 translate-y-px text-forest" />
    </section>
  );
}
