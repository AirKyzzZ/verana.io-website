"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const THRESHOLDS = Array.from({ length: 41 }, (_, i) => i / 40);

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTimeline<T extends HTMLElement = HTMLElement>(
  delays: number[],
  { amount = 0.5 }: { amount?: number } = {}
) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const plan = useRef(delays);
  plan.current = delays;
  const timers = useRef<number[]>([]);
  const frame = useRef(0);
  const observer = useRef<IntersectionObserver | null>(null);

  const cancel = useCallback(() => {
    observer.current?.disconnect();
    observer.current = null;
    cancelAnimationFrame(frame.current);
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const run = useCallback(() => {
    timers.current = plan.current.map((ms, i) => window.setTimeout(() => setStep(i + 1), ms));
  }, []);

  const go = useCallback(
    (next: number) => {
      cancel();
      setStep(next);
    },
    [cancel]
  );

  const replay = useCallback(() => {
    if (prefersStill()) return go(plan.current.length);
    go(0);
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(run);
    });
  }, [go, run]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersStill()) {
      setStep(plan.current.length);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const screen = entry.rootBounds?.height ?? window.innerHeight;
        const needed = amount * Math.min(entry.boundingClientRect.height, screen);
        if (!entry.isIntersecting || entry.intersectionRect.height < needed) return;
        cancel();
        run();
      },
      { threshold: THRESHOLDS }
    );
    observer.current = io;
    io.observe(el);
    return cancel;
  }, [amount, cancel, run]);

  return { ref, step, go, replay };
}
