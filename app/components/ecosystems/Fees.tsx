"use client";

import { useState } from "react";
import "./ecosystems.css";
import { useTimeline } from "../home/kit/use-timeline";
import { polar, wedge } from "./stone";
import { useTabKeys } from "./use-tabs";

type StoneId = "issuer" | "issuer-grantor" | "ecosystem" | "verifier-grantor" | "verifier";

type Mode = {
  id: string;
  title: string;
  when: string;
  payer: StoneId;
  payerWords?: string[];
  shares: StoneId[];
  body: string;
};

const MODES: Mode[] = [
  {
    id: "onboarding",
    title: "Onboarding and accreditation",
    when: "Per validity period, renewable",
    payer: "issuer",
    payerWords: ["Applicant"],
    shares: ["issuer-grantor", "ecosystem"],
    body: "An applicant pays a validation fee to be accredited as an issuer, verifier or grantor. It is renewable each validity period.",
  },
  {
    id: "issuance",
    title: "Pay-per-issuance",
    when: "Per credential issued",
    payer: "issuer",
    shares: ["issuer-grantor", "ecosystem"],
    body: "An issuer pays a fee each time it issues a credential of a schema. Fees settle on the public registry. The credential itself stays off-chain, with its holder.",
  },
  {
    id: "verification",
    title: "Pay-per-verification",
    when: "Per credential verified",
    payer: "verifier",
    shares: ["verifier-grantor", "ecosystem", "issuer"],
    body: "A verifier pays a fee each time it verifies a credential, shared with the issuer and the rest of the tree. The registry enforces the payment for the request, but the issuer cannot know or correlate who presented a credential to which verifier.",
  },
];

const WORDS: Record<StoneId, string[]> = {
  issuer: ["Issuer"],
  "issuer-grantor": ["Issuer", "grantor"],
  ecosystem: ["Ecosystem"],
  "verifier-grantor": ["Verifier", "grantor"],
  verifier: ["Verifier"],
};

const INNER = 733;
const OUTER = 878;
const FOOT = -473;

const SPANS: Record<StoneId, [number, number]> = {
  issuer: [-49.8, -37.4],
  "issuer-grantor": [-30.6, -17],
  ecosystem: [-6.6, 6.6],
  "verifier-grantor": [17, 30.6],
  verifier: [37.4, 49.8],
};

const IDS = Object.keys(SPANS) as StoneId[];

const FILLERS = [6.6, 10.1, 13.5, 30.6, 34].flatMap((from, i) => {
  const to = [10.1, 13.5, 17, 34, 37.4][i];
  return [
    wedge(INNER, OUTER, from, to, 2.5),
    wedge(INNER, OUTER, -to, -from, 2.5),
  ];
});

const centre = (id: StoneId) => (SPANS[id][0] + SPANS[id][1]) / 2;

const tone = (mode: Mode, id: StoneId) =>
  mode.payer === id ? "payer" : mode.shares.includes(id) ? "paid" : undefined;

const words = (mode: Mode, id: StoneId) =>
  mode.payer === id && mode.payerWords ? mode.payerWords : WORDS[id];

const note = (mode: Mode, id: StoneId) =>
  mode.payer === id ? "pays" : mode.shares.includes(id) ? "gets a share" : null;

function StoneText({
  x,
  y,
  lines,
  sub,
  size,
  small,
}: {
  x: number;
  y: number;
  lines: string[];
  sub: string | null;
  size: number;
  small: number;
}) {
  const lead = size * 1.02;
  const height = (lines.length - 1) * lead + (sub ? small * 1.35 : 0);
  const top = y - height / 2 + size * 0.33;
  return (
    <>
      <text textAnchor="middle" className="ecop-stone-name" fontSize={size}>
        {lines.map((line, i) => (
          <tspan key={line} x={x} y={top + i * lead}>
            {line}
          </tspan>
        ))}
      </text>
      {sub ? (
        <text
          x={x}
          y={top + (lines.length - 1) * lead + small * 1.35}
          textAnchor="middle"
          className="ecop-stone-note"
          fontSize={small}
        >
          {sub}
        </text>
      ) : null}
    </>
  );
}

function Coin({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#fbf8ff" />
      <circle cx={x} cy={y} r={r * 0.66} fill="none" stroke="#763ef0" strokeWidth={r * 0.13} />
    </>
  );
}

function Bridge({ mode }: { mode: Mode }) {
  return (
    <svg viewBox="-672 -926 1344 453" className="ecop-bridge" aria-hidden>
      <path d={`M560 ${FOOT}L667 -563H4000V-460H560Z`} fill="#1b0836" />
      <path d={`M-560 ${FOOT}L-667 -563H-4000V-460H-560Z`} fill="#1b0836" />
      {FILLERS.map((d) => (
        <path key={d} d={d} fill="#5f29d6" />
      ))}
      {IDS.map((id) => {
        const [x, y] = polar((INNER + OUTER) / 2, centre(id));
        return (
          <g key={id} className="ecop-pay" data-tone={tone(mode, id)}>
            <path d={wedge(INNER, OUTER, ...SPANS[id], 2.5)} className="ecop-face" />
            <StoneText
              x={x}
              y={y}
              lines={words(mode, id)}
              sub={note(mode, id)}
              size={id.endsWith("grantor") ? 30 : 32}
              small={20.5}
            />
          </g>
        );
      })}
      {mode.shares.map((id, i) => (
        <g
          key={id}
          className="ecop-coin"
          style={
            {
              "--from": `${centre(mode.payer)}deg`,
              "--to": `${centre(id)}deg`,
              "--n": i,
            } as React.CSSProperties
          }
        >
          <Coin x={0} y={-OUTER - 21} r={20} />
        </g>
      ))}
    </svg>
  );
}

const T_INNER = 193;
const T_OUTER = 315;

function Climb({ mode }: { mode: Mode }) {
  const side = mode.payer === "issuer" ? -1 : 1;
  const grantor: StoneId = side === -1 ? "issuer-grantor" : "verifier-grantor";
  const x0 = side === -1 ? 346 : 4;
  const span = (from: number, to: number): [number, number] =>
    side === 1 ? [from, to] : [-to, -from];
  const stones: { id: StoneId; from: number; to: number }[] = [
    { id: mode.payer, from: 63, to: 90 },
    { id: grantor, from: 30, to: 60 },
    { id: "ecosystem", from: -27, to: 27 },
  ];
  const place = (from: number, to: number, id: StoneId) =>
    id === "ecosystem"
      ? polar(268, side * 12.6)
      : polar((T_INNER + T_OUTER) / 2, (side * (from + to)) / 2);

  return (
    <svg viewBox="0 0 350 352" className="ecop-climb" data-payer={mode.payer} aria-hidden>
      <g transform={`translate(${x0} 352)`}>
        {[60, 27].map((from) => (
          <path key={from} d={wedge(T_INNER, T_OUTER, ...span(from, from + 3), 1.2)} fill="#5f29d6" />
        ))}
        {stones.map(({ id, from, to }) => {
          const [x, y] = place(from, to, id);
          return (
            <g key={id} className="ecop-pay" data-tone={tone(mode, id)}>
              <path d={wedge(T_INNER, T_OUTER, ...span(from, to), 2)} className="ecop-face" />
              <StoneText
                x={x}
                y={y}
                lines={words(mode, id)}
                sub={note(mode, id)}
                size={21}
                small={16.5}
              />
            </g>
          );
        })}
        {mode.shares.includes("issuer") ? (
          <g className="ecop-pay" data-tone="paid">
            <path d="M-4 -74H132V0H-4Z" className="ecop-face" />
            <StoneText x={64} y={-37} lines={["Issuer"]} sub="gets a share" size={21} small={16.5} />
          </g>
        ) : null}
        {mode.shares
          .filter((id) => id !== "issuer")
          .map((id, i) => (
            <g
              key={id}
              className="ecop-coin"
              style={
                {
                  "--from": `${side * 76}deg`,
                  "--to": `${side * (id === "ecosystem" ? 12 : 45)}deg`,
                  "--n": i,
                } as React.CSSProperties
              }
            >
              <Coin x={0} y={-T_OUTER - 14} r={13} />
            </g>
          ))}
        {mode.shares.includes("issuer") ? (
          <g className="ecop-coin-drop">
            <Coin x={112} y={-88} r={13} />
          </g>
        ) : null}
      </g>
    </svg>
  );
}

export function Fees() {
  const { ref, step } = useTimeline<HTMLDivElement>([0], { amount: 0.55 });
  const [active, setActive] = useState(0);
  const { tabs, onKeyDown } = useTabKeys(MODES.length, active, setActive);

  return (
    <section className="ecop-fees on-purple">
      <div className="wrap">
        <div className="ecop-fees-head">
          <h2 className="display h2">Fees climb the tree</h2>
          <p className="ecop-prose">
            Each participant can charge fees. They are paid using the network and shared up the
            tree, with the participants who gave the accreditation. An ecosystem can also be fully
            open, with no fees.
          </p>
        </div>
        <div className="ecop-modes" role="tablist" aria-label="Business models" onKeyDown={onKeyDown}>
          {MODES.map((mode, i) => (
            <button
              key={mode.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ecop-mode-${mode.id}`}
              aria-selected={i === active}
              aria-controls={`ecop-fee-${mode.id}`}
              tabIndex={i === active ? 0 : -1}
              className="ecop-mode"
              onClick={() => setActive(i)}
            >
              <span className="display ecop-mode-title">{mode.title}</span>
              <span className="ecop-mode-when">{mode.when}</span>
            </button>
          ))}
        </div>
        <div ref={ref} className="ecop-river" data-play={step > 0}>
          <div className="ecop-fee-texts">
            {MODES.map((mode, i) => (
              <div
                key={mode.id}
                role="tabpanel"
                id={`ecop-fee-${mode.id}`}
                aria-labelledby={`ecop-mode-${mode.id}`}
                className="ecop-fee"
                data-active={i === active}
              >
                <p>{mode.body}</p>
              </div>
            ))}
          </div>
          <Bridge key={`bridge-${active}`} mode={MODES[active]} />
          <Climb key={`climb-${active}`} mode={MODES[active]} />
        </div>
      </div>
    </section>
  );
}
