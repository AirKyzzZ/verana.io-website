"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./both-sides.css";
import { Emblem } from "./kit/Emblem";
import { PersonPhoto } from "./kit/PersonPhoto";
import { ProofCard } from "./kit/ProofCard";
import { useTimeline } from "./kit/use-timeline";

type Line = { from: "aria" | "bank" | "note"; text: string; at: number; face?: boolean };
type Check = { stone: number; at: number; label: string; value: string };
type Hot = number | null;
type Shown = (at: number) => "yes" | "wait" | undefined;

const DELAYS = [
  0, 800, 1500, 1850, 2200, 2550, 3300, 3900, 4600, 5200, 5550, 5900, 6250, 7000, 7700,
];
const KEYSTONE_AT = 14;
const END = DELAYS.length;

const CHAT: Line[] = [
  { from: "aria", text: "Who are you?", at: 1, face: true },
  { from: "bank", text: "Meridian Bank. Here is my card.", at: 2, face: true },
  { from: "bank", text: "Please show your Citizen ID.", at: 7 },
  { from: "note", text: "Aria’s app: this bank is allowed to ask for it.", at: 8 },
  { from: "aria", text: "Here it is.", at: 9, face: true },
];

const APP_CHECKS: Check[] = [
  { stone: 0, at: 3, label: "Who runs it", value: "Meridian Bank" },
  { stone: 1, at: 4, label: "Company number", value: "VD-REG-001204" },
  { stone: 2, at: 5, label: "Who sealed its card", value: "Someone listed" },
  { stone: 3, at: 6, label: "May it ask for an ID", value: "Yes, it is listed" },
];

const BANK_CHECKS: Check[] = [
  { stone: 8, at: 10, label: "Who gave it to her", value: "The Civil Registry" },
  { stone: 7, at: 11, label: "May they give it", value: "Yes, they are listed" },
  { stone: 6, at: 12, label: "Is it still valid", value: "Yes" },
  { stone: 5, at: 13, label: "Did Aria agree", value: "She tapped Share" },
];

const SPAN = Math.PI / 9;
const JOINT = 0.01;

const point = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;

const middle = (stone: number) => Math.PI - (stone + 0.5) * SPAN;

function stonePath(stone: number, outer: number) {
  const from = Math.PI - stone * SPAN - JOINT;
  const to = Math.PI - (stone + 1) * SPAN + JOINT;
  return `M${point(288, from)}L${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}L${point(288, to)}A288 288 0 0 0 ${point(288, from)}Z`;
}

const KEYSTONE = stonePath(4, 404);

const STONES = [...APP_CHECKS, ...BANK_CHECKS].map((check) => {
  const angle = middle(check.stone);
  const [x, y] = [Math.cos(angle), -Math.sin(angle)];
  return {
    ...check,
    d: stonePath(check.stone, 386),
    tick: `translate(${(337 * x).toFixed(1)} ${(337 * y).toFixed(1)})`,
    out: { "--ux": x.toFixed(3), "--uy": y.toFixed(3) } as React.CSSProperties,
  };
});

function Wall() {
  return (
    <svg className="both-wall" aria-hidden>
      <defs>
        <pattern id="both-courses" x="50%" y="100%" width="216" height="128" patternUnits="userSpaceOnUse">
          <path
            d="M0 1H216M0 65H216M54 1V65M162 65V128"
            fill="none"
            stroke="#6a30e6"
            strokeWidth="3"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#both-courses)" />
    </svg>
  );
}

function Arch({
  shown,
  hot,
  onHot,
}: {
  shown: Shown;
  hot: Hot;
  onHot: (stone: Hot) => void;
}) {
  return (
    <svg viewBox="-386 -404 772 404" className="both-arch" aria-hidden>
      <path d="M-396 0A396 396 0 0 1 396 0Z" fill="#763ef0" />
      <path d={stonePath(4, 414)} fill="#763ef0" />
      <path d="M-280 2V0A280 280 0 0 1 280 0V2Z" fill="#fbf8ff" />
      {STONES.map((s) => (
        <path key={s.stone} d={s.d} className="both-slot" />
      ))}
      <path d={KEYSTONE} className="both-slot" />
      {STONES.map((s) => (
        <g
          key={s.stone}
          className="both-lift"
          style={s.out}
          data-hot={hot === s.stone}
          onPointerEnter={() => onHot(s.stone)}
          onPointerLeave={() => onHot(null)}
        >
          <g className="both-stone" data-on={shown(s.at)}>
            <path d={s.d} fill="#1b0836" />
            <g transform={s.tick}>
              <path d="M-11 1l8 8 15-17" className="both-tick" />
            </g>
          </g>
        </g>
      ))}
      <g className="both-keystone" data-on={shown(KEYSTONE_AT)}>
        <path d={KEYSTONE} fill="#c9b4ff" />
        <path d={KEYSTONE} fill="#29c68c" className="both-keystone-ok" />
      </g>
    </svg>
  );
}

function Checks({
  rows,
  shown,
  hot,
  onHot,
}: {
  rows: Check[];
  shown: Shown;
  hot: Hot;
  onHot: (stone: Hot) => void;
}) {
  return (
    <dl className="both-rows">
      {rows.map((row) => (
        <div
          key={row.stone}
          className="both-row"
          data-hot={hot === row.stone}
          onPointerEnter={() => onHot(row.stone)}
          onPointerLeave={() => onHot(null)}
        >
          <dt>{row.label}</dt>
          <dd className="both-value" data-on={shown(row.at)}>
            {row.value}
            <svg viewBox="-14 -12 30 26" className="both-chip" aria-hidden>
              <path d="M-11 1l8 8 15-17" className="both-tick" />
            </svg>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Face({ who }: { who: "aria" | "bank" }) {
  return (
    <span className="both-face" aria-hidden>
      {who === "aria" ? (
        <PersonPhoto who="aria" alt="" sizes="120px" position="50% 0%" />
      ) : (
        <Emblem name="bank" />
      )}
    </span>
  );
}

export default function BothSides() {
  const { ref, step, replay } = useTimeline(DELAYS, { amount: 0.68 });
  const [ready, setReady] = useState(false);
  const [played, setPlayed] = useState(false);
  const [hot, setHot] = useState<Hot>(null);

  const shown: Shown = (at) => (step >= at ? "yes" : ready ? "wait" : undefined);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (step === END) setPlayed(true);
  }, [step]);

  return (
    <section ref={ref} className="both on-purple">
      <Wall />
      <div className="wrap both-grid">
        <div className="both-door on-paper">
          <Arch shown={shown} hot={hot} onHot={setHot} />
          <h2 className="display both-title">Both sides check. Then you talk.</h2>
          <ul className="both-chat">
            {CHAT.map((line) => (
              <li
                key={line.text}
                className="both-line"
                data-from={line.from}
                data-on={shown(line.at)}
              >
                {line.face && line.from !== "note" ? <Face who={line.from} /> : null}
                {line.from === "note" ? null : (
                  <span className="sr-only">{line.from === "aria" ? "Aria: " : "The bank: "}</span>
                )}
                <span className="both-text" data-text={line.text}>
                  {line.text}
                </span>
              </li>
            ))}
          </ul>
          <div className="both-meet">
            <div className="both-card" data-side="aria" data-on={shown(9)} aria-hidden>
              <ProofCard
                name="Citizen ID"
                emblem="citizen"
                state={step >= 13 ? "verified" : "claimed"}
              />
            </div>
            <p className="display both-end" data-on={shown(END)}>
              Both sides are sure. The account opens.
            </p>
            <div className="both-card" data-side="bank" data-on={shown(2)} aria-hidden>
              <ProofCard
                name="Meridian Bank"
                emblem="bank"
                state={step >= 6 ? "verified" : "claimed"}
              />
            </div>
          </div>
          <button type="button" className="link both-again" data-shown={played} onClick={replay}>
            Play it again
          </button>
        </div>
        <div className="both-pier" data-side="app">
          <PersonPhoto
            who="aria"
            alt="Aria’s hands holding her phone next to a cup of coffee"
            sizes="(min-width: 64rem) 28vw, 50vw"
            position="50% 84%"
            className="both-photo"
          />
          <div className="both-list">
            <h3 className="display both-name">Aria’s app checks the bank</h3>
            <Checks rows={APP_CHECKS} shown={shown} hot={hot} onHot={setHot} />
          </div>
        </div>
        <div className="both-pier" data-side="bank">
          <PersonPhoto
            who="bank-counter"
            alt="A bank clerk looks at the phone a customer holds out"
            sizes="(min-width: 64rem) 28vw, 50vw"
            position="50% 40%"
            className="both-photo"
          />
          <div className="both-list">
            <h3 className="display both-name">The bank checks Aria’s ID</h3>
            <Checks rows={BANK_CHECKS} shown={shown} hot={hot} onHot={setHot} />
          </div>
        </div>
        <div className="both-more">
          <p>Two AI agents can do the same before they exchange anything.</p>
          <Link href="/identity" className="link both-link">
            How identity works
          </Link>
        </div>
      </div>
    </section>
  );
}
