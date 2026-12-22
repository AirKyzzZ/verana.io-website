"use client";

import { useTimeline } from "../home/kit/use-timeline";
import "./read-aloud.css";

type Part = string | { say: string; term: string; is: "thing" | "link" };

const SENTENCES: Part[][] = [
  [
    { say: "Zenith Repairs", term: "Did", is: "thing" },
    { say: "belongs to", term: "member of", is: "link" },
    { say: "Vesta’s repair network", term: "Ecosystem", is: "thing" },
    ".",
  ],
  [
    "The network",
    { say: "gives out", term: "grants", is: "link" },
    { say: "a place on its list", term: "Participant", is: "thing" },
    ", which",
    { say: "lets Zenith act", term: "authorizes", is: "link" },
    ".",
  ],
  [
    "Zenith",
    { say: "shows", term: "presents", is: "link" },
    { say: "a repairer card", term: "Credential", is: "thing" },
    ",",
    { say: "made to", term: "of schema", is: "link" },
    { say: "Vesta’s template", term: "CredentialSchema", is: "thing" },
    ",",
  ],
  [
    "and",
    { say: "opens", term: "exposes", is: "link" },
    { say: "an address you can call", term: "ServiceEndpoint", is: "thing" },
    ".",
  ],
];

const PARTS = SENTENCES.flat();

export function ReadAloud() {
  const { ref, step } = useTimeline<HTMLElement>([150], { amount: 0.35 });
  let order = 0;

  return (
    <section ref={ref} className="disp-read on-purple" data-step={step}>
      <div className="wrap">
        <h2 className="display h3">One entry, read aloud</h2>
        <p className="disp-read-text display">
          {PARTS.map((part, i) => {
            const next = PARTS[i + 1];
            const tail = typeof next === "string" ? (next.match(/^[.,]/)?.[0] ?? "") : "";
            if (typeof part === "string") {
              const words = part.replace(/^[.,]\s*/, "");
              return words ? <span key={i}>{words} </span> : null;
            }
            return (
              <span key={i}>
                <span
                  className="disp-term"
                  data-is={part.is}
                  style={{ "--i": order++ } as React.CSSProperties}
                >
                  <span>
                    {part.say}
                    {tail}
                  </span>
                  <span className="sr-only"> (</span>
                  <span className="disp-term-name font-mono">{part.term}</span>
                  <span className="sr-only">)</span>
                </span>{" "}
              </span>
            );
          })}
        </p>
        <div className="disp-read-foot">
          <p>
            Under each phrase is its name in the graph. A thick line marks one of the six things it
            stores, a thin line marks how two of them connect.
          </p>
          <p>Zenith Repairs and Vesta are fictional examples.</p>
        </div>
      </div>
    </section>
  );
}
