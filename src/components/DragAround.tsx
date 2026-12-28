"use client";

import { useRef } from "react";
import { WaterDrop } from "./WaterDrop";

/** Sippy can be picked up and put down anywhere in the box. */
export function DragAround() {
  const box = useRef<HTMLDivElement>(null);
  const held = useRef<{ x: number; y: number } | undefined>(undefined);

  return (
    <div
      ref={box}
      aria-hidden
      className="relative h-60 overflow-hidden rounded-2xl bg-forest [background-image:radial-gradient(rgb(255_255_255/0.16)_1.5px,transparent_1.5px)] [background-size:1.5rem_1.5rem]"
    >
      <div
        className="absolute top-[calc(100%-7rem)] left-[calc(100%-6rem)] w-20 cursor-grab touch-none select-none active:cursor-grabbing"
        onPointerDown={(event) => {
          const { left, top } = event.currentTarget.getBoundingClientRect();
          held.current = { x: event.clientX - left, y: event.clientY - top };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!held.current || !box.current) return;
          const area = box.current.getBoundingClientRect();
          const drop = event.currentTarget;
          const keepInside = (value: number, max: number) => Math.min(Math.max(value, 0), max);
          drop.style.left = `${keepInside(event.clientX - area.left - held.current.x, area.width - drop.offsetWidth)}px`;
          drop.style.top = `${keepInside(event.clientY - area.top - held.current.y, area.height - drop.offsetHeight)}px`;
        }}
        onLostPointerCapture={() => {
          held.current = undefined;
        }}
      >
        <WaterDrop className="character is-idle block w-full overflow-visible" />
      </div>
    </div>
  );
}
