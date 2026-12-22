"use client";

import { useEffect, useRef, useState } from "react";

const MESSAGES = { idle: "Copy", done: "Copied", failed: "Not copied" } as const;

export function CopyCode({ value, large = false }: { value: string; large?: boolean }) {
  const [state, setState] = useState<keyof typeof MESSAGES>("idle");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button type="button" className="brp-copy" data-large={large} data-state={state} onClick={copy}>
      <span className="font-mono brp-copy-value">{value}</span>
      <span className="brp-copy-word" aria-live="polite">
        {MESSAGES[state]}
      </span>
    </button>
  );
}
