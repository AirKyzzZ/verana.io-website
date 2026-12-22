"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTimeline } from "../home/kit/use-timeline";

const FIRST = 400;
const PACE = 1700;

export type Shown = "yes" | "wait" | undefined;

export type Story = {
  ref: React.RefObject<HTMLElement | null>;
  now: number | undefined;
  shown: (n: number) => Shown;
  play: (n: number) => void;
};

export function useStory(count: number): Story {
  const delays = Array.from({ length: count + 1 }, (_, i) => FIRST + i * PACE);
  const { ref, step, go } = useTimeline<HTMLElement>(delays, { amount: 0.6 });
  const [ready, setReady] = useState(false);
  const reached = useRef(0);
  const frame = useRef(0);

  useEffect(() => {
    setReady(true);
    const root = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || still || window.matchMedia("(min-width: 64rem)").matches) return;

    go(0);
    let rest = 0;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number((entry.target as HTMLElement).dataset.step));
        const next = Math.max(reached.current, ...seen);
        if (next === reached.current) return;
        reached.current = next;
        go(next);
        if (next === count) rest = window.setTimeout(() => go(count + 1), PACE);
      },
      { rootMargin: "0px 0px -32% 0px" }
    );
    root.querySelectorAll("[data-step]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      clearTimeout(rest);
      reached.current = 0;
    };
  }, [count, go, ref]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const play = useCallback(
    (n: number) => {
      cancelAnimationFrame(frame.current);
      go(n - 1);
      frame.current = requestAnimationFrame(() => {
        frame.current = requestAnimationFrame(() => go(n));
      });
    },
    [go]
  );

  return {
    ref,
    now: step > 0 && step <= count ? step : undefined,
    shown: (n) => (step >= n ? "yes" : ready ? "wait" : undefined),
    play,
  };
}
