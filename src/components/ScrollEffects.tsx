"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/**
 * Tells the styles what the visitor sees:
 * - [data-reveal] gets data-in once it scrolls into view.
 * - [data-scroll] gets --p, from 0 to 1: how far it has left the top of the window ("leave"),
 *   or how far a pinned scene has played ("pin"). Only for browsers without scroll timelines.
 * - Each part of the page gets data-away while it is outside the window.
 */
export function ScrollEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-in", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    for (const element of document.querySelectorAll("[data-reveal]")) observer.observe(element);

    const presence = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        target.toggleAttribute("data-away", !isIntersecting);
      }
    });
    for (const part of document.querySelectorAll("main > *, main ~ div, .card")) {
      presence.observe(part);
    }
    const disconnect = () => {
      observer.disconnect();
      presence.disconnect();
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      CSS.supports("animation-timeline: view()")
    ) {
      return disconnect;
    }

    const scenes = document.querySelectorAll<HTMLElement>("[data-scroll]");
    let frame = 0;
    const measure = () => {
      frame = 0;
      for (const scene of scenes) {
        const { top, height } = scene.getBoundingClientRect();
        const length = scene.dataset.scroll === "pin" ? height - window.innerHeight : height;
        scene.style.setProperty("--p", clamp(-top / length).toFixed(4));
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
