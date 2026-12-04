"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

// Two scroll effects for the new site. Both only change CSS on their own box, run only while
// the box is on screen, and do nothing for people who ask for less motion.

function useScrollProgress(onProgress: (p: number, el: HTMLElement) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let on = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as the box enters at the bottom, 1 as it leaves at the top
      onProgress(Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))), el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !on) {
        on = true;
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else if (!entry.isIntersecting && on) {
        on = false;
        window.removeEventListener("scroll", onScroll);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [onProgress]);
  return ref;
}

// A strip that slides sideways as you scroll past it, like the work rows on Lama Lama.
export function ScrollDrift({ children, direction = 1, distance = 60, className = "" }: { children: ReactNode; direction?: 1 | -1; distance?: number; className?: string }) {
  const onProgress = useCallback(
    (p: number, el: HTMLElement) => {
      el.style.transform = `translate3d(${((p - 0.5) * 2 * distance * direction).toFixed(1)}px, 0, 0)`;
    },
    [direction, distance],
  );
  const ref = useScrollProgress(onProgress);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

// A big statement whose words light up one by one as you scroll through it.
const lightWords = (p: number, el: HTMLElement) => {
  const words = el.querySelectorAll<HTMLElement>("[data-w]");
  const lit = Math.round(Math.max(0, Math.min(1, (p - 0.18) / 0.42)) * words.length);
  words.forEach((w, i) => {
    w.style.opacity = i < lit ? "1" : "0.22";
  });
};
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useScrollProgress(lightWords);
  return (
    <div ref={ref} className={className}>
      <p>
        {text.split(" ").map((word, i) => (
          <span key={i} data-w className="transition-opacity duration-300">
            {word}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}
