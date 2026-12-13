"use client";

import { useEffect } from "react";

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;
const COUNT_MS = 1400;
const DRIFT_MAX_PX = 20;

/**
 * Page motion, all of it off under prefers-reduced-motion:
 * - [data-reveal] elements fade up as they scroll into view, staggered when several arrive together.
 * - [data-count-to] numbers count up once when they come into view.
 * - [data-drift] (the hero image) drifts down by at most 20px as the page scrolls.
 * Only elements that start below the fold are hidden or reset, so the first
 * screen paints immediately and everything stays visible without JavaScript.
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const viewport = window.innerHeight;
    const startsBelowFold = (el: Element) => el.getBoundingClientRect().top >= viewport;
    const frames = new Set<number>();

    // Reveal
    const reveal = new IntersectionObserver(
      (entries) => {
        const arrived = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return Math.round(ra.top - rb.top) || ra.left - rb.left;
          });
        arrived.forEach((el, i) => {
          el.style.setProperty("--reveal-delay", `${Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);
          el.dataset.reveal = "shown";
          reveal.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (!startsBelowFold(el)) return;
      el.dataset.reveal = "hidden";
      reveal.observe(el);
    });

    // Count-up
    const format = (el: HTMLElement, value: number) => {
      const decimals = Number(el.dataset.countDecimals ?? 0);
      el.textContent = `${el.dataset.countPrefix ?? ""}${value.toFixed(decimals)}${el.dataset.countSuffix ?? ""}`;
    };
    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.countTo);
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / COUNT_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        format(el, target * eased);
        if (progress < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    };
    const counter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          counter.unobserve(entry.target);
          countUp(entry.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>("[data-count-to]").forEach((el) => {
      if (!startsBelowFold(el)) return;
      format(el, 0);
      counter.observe(el);
    });

    // Hero drift
    const drift = document.querySelector<HTMLElement>("[data-drift]");
    let ticking = false;
    const updateDrift = () => {
      ticking = false;
      if (!drift) return;
      const y = Math.min(DRIFT_MAX_PX, Math.max(0, window.scrollY * 0.06));
      drift.style.setProperty("translate", `0 ${y.toFixed(2)}px`);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frames.add(requestAnimationFrame(updateDrift));
    };
    if (drift) {
      updateDrift();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      reveal.disconnect();
      counter.disconnect();
      window.removeEventListener("scroll", onScroll);
      frames.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  return null;
}
