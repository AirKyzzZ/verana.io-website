"use client";

import { useEffect, useState } from "react";
import { useTimeline } from "../home/kit/use-timeline";

const INNER = 238;
const OUTER = 392;
const SPAN = Math.PI / 5;
const JOINT = 0.009;

const at = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;

function stone(slot: number, outer: number) {
  const from = Math.PI - slot * SPAN - JOINT;
  const to = Math.PI - (slot + 1) * SPAN + JOINT;
  return `M${at(INNER, from)}L${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(INNER, to)}A${INNER} ${INNER} 0 0 0 ${at(INNER, from)}Z`;
}

const STONES = [
  { slot: 0, words: ["Identifier"] },
  { slot: 1, words: ["Credentials"] },
  { slot: 3, words: ["Trust", "checks"] },
  { slot: 4, words: ["Registry", "work"] },
].map(({ slot, words }) => {
  const angle = Math.PI - (slot + 0.5) * SPAN;
  return {
    words,
    d: stone(slot, OUTER),
    x: ((INNER + OUTER) / 2) * Math.cos(angle),
    y: -((INNER + OUTER) / 2) * Math.sin(angle),
    out: {
      "--ux": Math.cos(angle).toFixed(3),
      "--uy": (-Math.sin(angle)).toFixed(3),
    } as React.CSSProperties,
  };
});
const KEYSTONE = stone(2, 420);

export function AgentArch() {
  const { ref, step } = useTimeline<HTMLDivElement>([200, 420, 640, 860, 1300], { amount: 0.6 });
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const state = (needed: number) => (step >= needed ? "yes" : ready ? "wait" : undefined);

  return (
    <div ref={ref} className="infp-arch" aria-hidden>
      <svg viewBox="-392 -424 784 426">
        {STONES.map((s, i) => (
          <g
            key={s.words[0]}
            className="infp-stone"
            data-stone={i}
            data-on={state(i + 1)}
            style={s.out}
          >
            <path d={s.d} />
            <text x={s.x} y={s.y}>
              {s.words.map((word, line) => (
                <tspan
                  key={word}
                  x={s.x}
                  dy={line ? "1.2em" : s.words.length > 1 ? "-0.25em" : "0.35em"}
                >
                  {word}
                </tspan>
              ))}
            </text>
          </g>
        ))}
        <g className="infp-stone infp-stone-key" data-on={state(5)}>
          <path d={KEYSTONE} />
          <text y="-322">VS-Agent</text>
        </g>
        <text className="infp-arch-service" y="-88">
          Your service
        </text>
        <path d="M-392 0H392" className="infp-arch-ground" />
      </svg>
    </div>
  );
}
