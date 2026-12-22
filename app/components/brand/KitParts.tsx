"use client";

import { useEffect, useState } from "react";
import { ProofCard } from "../home/kit/ProofCard";
import { useTimeline } from "../home/kit/use-timeline";

type SealState = "none" | "unknown" | "real";

const SEALS: Record<SealState, { label: string; title: string; text: string }> = {
  none: { label: "No seal", title: "No seal", text: "Nobody can say who sent this." },
  unknown: {
    label: "Unknown seal",
    title: "Unknown seal",
    text: "Whoever stamped it is not on the list of who may give this card.",
  },
  real: {
    label: "Real seal",
    title: "Meridian Bank",
    text: "Republic of Verandia. Company VD-REG-001204. Sealed by someone on the list of who may give this card.",
  },
};

const ORDER: SealState[] = ["none", "unknown", "real"];
const DELAYS = [900, 1750];
const FLIPPED_AT = 1;
const SETTLED_AT = 2;

const STONES = 9;
const KEY = 4;
const SPAN = Math.PI / STONES;
const JOINT = 0.012;
const INNER = 288;

const point = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;

function stonePath(stone: number, outer: number) {
  const from = Math.PI - stone * SPAN - JOINT;
  const to = Math.PI - (stone + 1) * SPAN + JOINT;
  return `M${point(INNER, from)}L${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}L${point(INNER, to)}A${INNER} ${INNER} 0 0 0 ${point(INNER, from)}Z`;
}

const WALL = Array.from({ length: STONES }, (_, i) => i).filter((i) => i !== KEY);
const KEYSTONE = stonePath(KEY, 420);

export function KitParts() {
  const { ref, step, go, replay } = useTimeline<HTMLDivElement>(DELAYS, { amount: 0.6 });
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState<SealState>("real");
  const [stamped, setStamped] = useState<SealState>("real");

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (step >= FLIPPED_AT) setStamped(picked);
  }, [step, picked]);

  const flipped = !ready || step >= FLIPPED_AT;
  const settled = !ready || step >= SETTLED_AT;
  const passed = settled && picked === "real";

  function pick(next: SealState) {
    if (next === picked) return go(DELAYS.length);
    setPicked(next);
    replay();
  }

  return (
    <section className="brp-kit on-aubergine" aria-labelledby="kit">
      <div className="wrap brp-kit-in">
        <div className="brp-door" ref={ref} aria-hidden>
          <svg viewBox="-386 -444 772 1010" className="brp-arch">
            <path d={`M${-INNER + 8} 566V0A${INNER - 8} ${INNER - 8} 0 0 1 ${INNER - 8} 0V566Z`} fill="#fbf8ff" />
            {WALL.map((stone) => (
              <path key={stone} d={stonePath(stone, 386)} fill="#763ef0" />
            ))}
            <path d="M-386 10H-291V566H-386ZM291 10H386V566H291Z" fill="#763ef0" />
            <path d="M-386 196H-291M-386 382H-291M291 196H386M291 382H386" stroke="#1b0836" strokeWidth="8" />
            <g className="brp-key" data-settled={settled}>
              <path d={KEYSTONE} fill="#c9b4ff" />
              <path d={KEYSTONE} fill="#29c68c" className="brp-key-ok" data-on={passed} />
            </g>
          </svg>
          <div className="brp-kit-card">
            <ProofCard
              name="Meridian Bank"
              emblem="bank"
              kind="Identity card for a company"
              state={passed ? "verified" : "claimed"}
              back={{ seal: stamped, title: SEALS[stamped].title, text: SEALS[stamped].text }}
              flipped={flipped}
            />
          </div>
        </div>
        <div className="brp-kit-try">
          <div className="brp-seals" role="group" aria-label="Choose a seal">
            {ORDER.map((seal) => (
              <button
                key={seal}
                type="button"
                aria-pressed={picked === seal}
                onClick={() => pick(seal)}
              >
                {SEALS[seal].label}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {flipped ? `${SEALS[stamped].title}. ${SEALS[stamped].text}` : ""}
          </p>
          <p className="brp-note">Meridian Bank and the Republic of Verandia are fictional.</p>
        </div>
        <div className="brp-kit-copy">
          <h2 id="kit" className="display h2">
            One door, four parts
          </h2>
          <dl className="brp-parts">
            <div>
              <dt className="display">The arch</dt>
              <dd>A doorway between two sides that check each other before they talk.</dd>
            </div>
            <div>
              <dt className="display">The keystone</dt>
              <dd>The stone that closes the arch. Lilac at first, green once the check has passed.</dd>
            </div>
            <div>
              <dt className="display">The card</dt>
              <dd>
                A credential, which is a signed record about someone. The front says what it claims.
              </dd>
            </div>
            <div>
              <dt className="display">The seal</dt>
              <dd>
                The back of the card. It shows who stands behind it, if anyone does.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
