"use client";

import { useEffect, useRef, useState } from "react";
import "./ecosystems.css";
import { useTimeline } from "../home/kit/use-timeline";
import { Seal } from "../home/kit/Seal";

type Kind = "earn" | "slash" | "repay";
type Moment = { kind: Kind; total: number; stones: number[] };

const EARNED = [150, 150, 200, 150, 200, 250, 250, 250];
const PEAK = 1600;
const SLASH = 800;

const cut = EARNED.reduce<number[]>((kept, stone) => {
  const room = SLASH - kept.reduce((a, b) => a + b, 0);
  return room > 0 ? [...kept, Math.min(stone, room)] : kept;
}, []);

const MOMENTS: Moment[] = [
  ...EARNED.map((_, i) => ({
    kind: "earn" as const,
    total: EARNED.slice(0, i + 1).reduce((a, b) => a + b, 0),
    stones: EARNED.slice(0, i + 1),
  })),
  { kind: "slash", total: PEAK - SLASH, stones: cut },
  { kind: "repay", total: PEAK, stones: [...cut, SLASH] },
  { kind: "earn", total: PEAK + 100, stones: [...cut, SLASH, 100] },
];

const END = MOMENTS.length;
const DELAYS = [0, 220, 440, 660, 880, 1100, 1320, 1540, 2300, 3700, 4500];

const CAPTIONS: Record<Kind, string> = {
  earn: "Each paid operation adds Trust Units. The score grows with real use.",
  slash:
    "An authority slashes 800 TU for misbehaviour. Until this is repaid, the participant’s permissions are non-trustable.",
  repay: "The participant repays the slash. Its deposit and its score are back.",
};

const units = (value: number) => value.toLocaleString("en-US");

const TERMS = [
  {
    term: "Earned through use",
    text: "TU cannot be bought. There is no path in for capital, only real usage.",
  },
  {
    term: "Fixed in place",
    text: "TU are non-transferable and non-refundable. Their value is fiat-pegged, which means tied to ordinary money.",
  },
  {
    term: "Destroyed on misbehaviour",
    text: "A network or ecosystem authority can destroy TU. That is what makes a bad actor sanctionable.",
  },
  {
    term: "Read by others",
    text: "Relying parties, the services that accept a credential, and the Trust Graph rank and filter by trust score and slashing history.",
  },
];

export function Deposit() {
  const { ref, step, go, replay } = useTimeline<HTMLDivElement>(DELAYS, { amount: 0.6 });
  const [ready, setReady] = useState(false);
  const settled = useRef(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (step === END) settled.current = true;
  }, [step]);

  const again = () => {
    settled.current = false;
    replay();
  };

  const now = ready ? step : END;
  const moment = MOMENTS[Math.max(0, now - 1)];
  const total = now ? moment.total : 0;

  return (
    <section className="ecop-deposit on-aubergine">
      <div className="wrap">
        <div className="ecop-deposit-head">
          <h2 className="display h2">A deposit that grows with use, and can be lost</h2>
          <div className="ecop-prose">
            <p>
              A fraction of every paid trust operation goes into the participant’s trust deposit,
              counted in Trust Units (TU). The balance is its trust score.
            </p>
            <p>It is skin in the game. An authority can slash it when a participant misbehaves.</p>
          </div>
        </div>

        <div ref={ref} className="ecop-ledger" data-step={now}>
          <div className="ecop-readout">
            <p className="ecop-total">
              <span className="display ecop-total-n">{units(total)}</span> TU
            </p>
            <p className="ecop-caption" id="ecop-caption">
              {CAPTIONS[moment.kind]}
            </p>
          </div>
          <fieldset
            className="ecop-steps"
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse" && settled.current) go(END);
            }}
          >
            <legend className="sr-only">Trust deposit over time, illustrative figures</legend>
            {MOMENTS.map((m, i) => (
              <label
                key={i}
                className="ecop-col"
                data-kind={m.kind}
                data-state={i + 1 === now ? "now" : i + 1 < now ? "past" : "next"}
                style={{ "--v": m.total } as React.CSSProperties}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && settled.current) go(i + 1);
                }}
              >
                <input
                  type="radio"
                  name="ecop-moment"
                  className="sr-only"
                  checked={i + 1 === now}
                  onChange={() => {
                    settled.current = true;
                    go(i + 1);
                  }}
                  aria-describedby="ecop-caption"
                  aria-label={`${units(m.total)} TU${m.kind === "slash" ? ", slashed" : m.kind === "repay" ? ", slash repaid" : ""}`}
                />
                {m.kind === "slash" ? (
                  <span className="ecop-lost" aria-hidden>
                    <Seal state="unknown" />
                    <span>−800 TU slashed</span>
                  </span>
                ) : null}
                <span className="ecop-value" aria-hidden>
                  {m.kind === "repay" ? <span>repaid </span> : null}
                  {units(m.total)}
                </span>
                <span className="ecop-stack" aria-hidden>
                  <span className="ecop-stack-in">
                    {m.stones.map((stone, k) => (
                      <i
                        key={k}
                        style={{ "--s": stone } as React.CSSProperties}
                        data-new={k === m.stones.length - 1 && m.kind !== "slash"}
                      />
                    ))}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="ecop-axis">
            <span>One participant’s deposit over time. Figures are illustrative.</span>
            <button type="button" className="link ecop-again" onClick={again}>
              Play it again
            </button>
          </p>
        </div>

        <dl className="ecop-terms">
          {TERMS.map((t) => (
            <div key={t.term}>
              <dt className="display">{t.term}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
