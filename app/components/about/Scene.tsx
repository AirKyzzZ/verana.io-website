"use client";

import { useTimeline } from "../home/kit/use-timeline";

export function Scene({
  delays = [0],
  amount = 0.4,
  className = "",
  children,
}: {
  delays?: number[];
  amount?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, step } = useTimeline<HTMLDivElement>(delays, { amount });

  return (
    <div ref={ref} className={className} data-step={step}>
      {children}
    </div>
  );
}
