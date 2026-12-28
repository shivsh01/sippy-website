"use client";

import { useRef } from "react";
import { WaterDrop } from "./WaterDrop";

/** A hand carries Sippy around, until visitors pick it up themselves. */
export function DragAround() {
  const box = useRef<HTMLDivElement>(null);
  const held = useRef<{ x: number; y: number } | undefined>(undefined);

  const moveTo = (place: HTMLElement, x: number, y: number) => {
    if (!box.current) return;
    const area = box.current.getBoundingClientRect();
    const keepInside = (value: number, max: number) => Math.min(Math.max(value, 0), max);
    place.style.left = `${keepInside(x - area.left, area.width - place.offsetWidth)}px`;
    place.style.top = `${keepInside(y - area.top, area.height - place.offsetHeight)}px`;
  };

  return (
    <div
      ref={box}
      aria-hidden
      className="@container-size relative h-60 overflow-hidden rounded-2xl bg-forest [background-image:radial-gradient(rgb(255_255_255/0.16)_1.5px,transparent_1.5px)] [background-size:1.5rem_1.5rem]"
    >
      <div
        className="drag-place pointer-events-none absolute top-[calc(100%-7rem)] left-[calc(100%-6rem)] w-20"
        onPointerDown={(event) => {
          const place = event.currentTarget;
          // Take over from the hand at the spot where Sippy is right now.
          const { left, top } = (place.firstElementChild ?? place).getBoundingClientRect();
          place.dataset.taken = "";
          moveTo(place, left, top);
          held.current = { x: event.clientX - left, y: event.clientY - top };
          place.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!held.current) return;
          moveTo(
            event.currentTarget,
            event.clientX - held.current.x,
            event.clientY - held.current.y,
          );
        }}
        onLostPointerCapture={() => {
          held.current = undefined;
        }}
      >
        <div className="carry flow pointer-events-auto relative cursor-grab touch-none select-none active:cursor-grabbing">
          <WaterDrop className="character is-idle block w-full overflow-visible" />
          <svg viewBox="0 0 24 24" className="hand flow absolute top-[45%] left-[48%] size-9">
            <path
              d="M8 11V5.500a1.500 1.500 0 0 1 3 0V10m0-.5V4a1.500 1.500 0 0 1 3 0v6m0-4.500a1.500 1.500 0 0 1 3 0V11m0-3a1.500 1.500 0 0 1 3 0v6.500a6.500 6.500 0 0 1-6.500 6.500h-1c-2.300 0-3.900-1-5.100-2.900L4.300 13.700a1.500 1.500 0 0 1 2.500-1.600L8 13.500z"
              fill="white"
              stroke="#072b1c"
              strokeWidth="1.300"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
