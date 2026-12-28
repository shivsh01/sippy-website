"use client";

import { useEffect, useRef } from "react";
import { Liquid } from "@/lib/liquid";
import { onSplash } from "@/lib/water";

const GRAVITY = 1500;
const MAX_DROPS = 160;
/** The mouse loses a drop after moving this far, in pixels. */
const TRAIL_STEP = 140;
const DRIP_EVERY_MS = 1300;
const COLORS = ["#2f95ee", "#6bb7f7", "#9fd2ff"];

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  /** Seconds until it is gone. */
  life: number;
  /** Seconds that it still hangs from a letter. */
  hang: number;
  /** Where it bursts, in window coordinates. */
  floor: number;
}

interface Ring {
  x: number;
  y: number;
  age: number;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Draws all loose water: the cursor, splashes, and drips from the headline. */
export function WaterLayer() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!canvas.current || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const surface = canvas.current;
    const isStill = () => document.documentElement.hasAttribute("data-still");

    let drops: Drop[] = [];
    let rings: Ring[] = [];
    const liquid = new Liquid();
    let frame = 0;
    let last = 0;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = window.innerWidth * scale;
      surface.height = window.innerHeight * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const add = (drop: Partial<Drop> & { x: number; y: number }) => {
      if (drops.length >= MAX_DROPS) return;
      drops.push({
        vx: 0,
        vy: 0,
        radius: between(2, 5),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1.2,
        hang: 0,
        floor: Infinity,
        ...drop,
      });
      start();
    };

    /** Runs only while something moves. */
    const start = () => {
      if (frame) return;
      last = performance.now();
      surface.style.visibility = "visible";
      frame = requestAnimationFrame(draw);
    };

    const burst = (x: number, y: number, count: number) => {
      if (isStill()) return;
      rings.push({ x, y, age: 0 });
      const power = count > 8 ? 1 : 0.45;
      for (let i = 0; i < count; i++) {
        add({
          x,
          y,
          vx: between(-260, 260) * power,
          vy: between(-620, -160) * power,
          radius: between(2, 6) * (power + 0.2),
          life: between(0.6, 1.1),
        });
      }
    };

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const drop of drops) {
        if (drop.hang > 0) {
          drop.hang -= seconds;
        } else {
          drop.vy += GRAVITY * seconds;
          drop.x += drop.vx * seconds;
          drop.y += drop.vy * seconds;
          drop.life -= seconds;
        }
        if (drop.y >= drop.floor) {
          drop.life = 0;
          burst(drop.x, drop.floor, 5);
        }
        drawDrop(context, drop);
      }
      drops = drops.filter((drop) => drop.life > 0 && drop.y < window.innerHeight + 20);

      for (const ring of rings) {
        ring.age += seconds;
        const progress = Math.min(ring.age / 0.6, 1);
        context.globalAlpha = 1 - progress;
        context.strokeStyle = COLORS[2];
        context.lineWidth = 2;
        context.beginPath();
        context.ellipse(ring.x, ring.y, 6 + progress * 38, 2 + progress * 13, 0, 0, Math.PI * 2);
        context.stroke();
      }
      rings = rings.filter((ring) => ring.age < 0.6);
      context.globalAlpha = 1;
      const flows = liquid.step(seconds);
      liquid.draw(context);
      frame = drops.length || rings.length || flows ? requestAnimationFrame(draw) : 0;
    };

    let trail: { x: number; y: number } | undefined;
    const onMove = ({ clientX: x, clientY: y, pointerType, target }: PointerEvent) => {
      if (pointerType !== "mouse") return;
      if (isStill()) return;
      // The styles swap the normal cursor for a dot while there is water around it.
      document.documentElement.setAttribute("data-liquid", "");
      liquid.moveTo(x, y, whatIsAt(target));
      start();
      trail ??= { x, y };
      const moved = { x: x - trail.x, y: y - trail.y };
      if (Math.hypot(moved.x, moved.y) < TRAIL_STEP) return;
      trail = { x, y };
      add({
        x,
        y,
        vx: moved.x * 0.6 + between(-30, 30),
        vy: between(-40, 40),
        life: 0.8,
      });
    };
    const onLeave = () => {
      liquid.hide();
      start();
    };
    /** The button in the header may just have stopped the water. */
    const onClick = () => {
      if (!isStill()) return;
      document.documentElement.removeAttribute("data-liquid");
      onLeave();
    };
    const onDown = ({ clientX, clientY }: PointerEvent) => {
      liquid.press();
      burst(clientX, clientY, 14);
    };

    const drip = () => {
      if (isStill() || document.hidden) return;
      const letters = document.querySelectorAll(".headline > :last-child .letter");
      const letter = letters[Math.floor(Math.random() * letters.length)];
      const floor = document.querySelector("[data-floor]")?.getBoundingClientRect().top;
      if (!letter || floor === undefined) return;
      const box = letter.getBoundingClientRect();
      const y = box.top + box.height * 0.86;
      if (y < 0 || y > window.innerHeight) return;
      add({
        x: between(box.left + box.width * 0.3, box.right - box.width * 0.3),
        y,
        radius: between(4, 6),
        hang: 0.5,
        life: 3,
        floor,
      });
    };

    resize();
    const dripTimer = setInterval(drip, DRIP_EVERY_MS);
    const stopSplashes = onSplash(burst);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(dripTimer);
      stopSplashes();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeAttribute("data-liquid");
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none invisible fixed inset-0 z-50 size-full"
    />
  );
}

function whatIsAt(target: EventTarget | null) {
  if (!(target instanceof Element)) return "page";
  if (target.closest("textarea, input:not([type=radio])")) return "text";
  return target.closest("a, button, summary, label") ? "link" : "page";
}

/** A round drop with a tail that grows with its speed. */
function drawDrop(context: CanvasRenderingContext2D, drop: Drop) {
  const { x, y, vx, vy, life, hang, color } = drop;
  // A hanging drop swells up before it lets go.
  const radius = hang > 0 ? drop.radius * (1 - hang) : drop.radius;
  const tail = radius * (1.6 + Math.min(Math.hypot(vx, vy) / 500, 1.6));
  context.save();
  context.translate(x, y);
  if (hang <= 0) context.rotate(Math.atan2(vy, vx) - Math.PI / 2);
  context.globalAlpha = Math.min(1, Math.max(life, 0) * 3);
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -tail);
  context.quadraticCurveTo(radius * 0.35, -radius, radius, 0);
  context.arc(0, 0, radius, 0, Math.PI);
  context.quadraticCurveTo(-radius * 0.35, -radius, 0, -tail);
  context.fill();
  context.restore();
}
