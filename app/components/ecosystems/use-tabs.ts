import { useRef } from "react";

export function useTabKeys(count: number, active: number, onPick: (index: number) => void) {
  const tabs = useRef<(HTMLElement | SVGElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key === "Enter" || event.key === " ") return event.preventDefault();
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + count) % count;
    onPick(next);
    tabs.current[next]?.focus();
  };

  return { tabs, onKeyDown };
}
