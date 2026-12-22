"use client";

import "./story.css";
import type { Story } from "./use-story";

export function Step({
  n,
  title,
  story,
  children,
  className = "",
}: {
  n: number;
  title: string;
  story: Story;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`ucp-step ${className}`}
      data-step={n}
      data-on={story.shown(n)}
      data-now={story.now === n || undefined}
    >
      <h3>
        <button
          type="button"
          className="ucp-step-head"
          aria-current={story.now === n ? "step" : undefined}
          onClick={() => story.play(n)}
        >
          <span className="ucp-num">{n}</span>
          <span className="display ucp-step-title">{title}</span>
          <span className="sr-only">, show it in the picture</span>
        </button>
      </h3>
      <p className="ucp-step-text">{children}</p>
    </div>
  );
}
