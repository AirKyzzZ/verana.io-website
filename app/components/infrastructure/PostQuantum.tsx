"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LINKS } from "../../lib/site";
import { useTimeline } from "../home/kit/use-timeline";
import "./post-quantum.css";

type Course = { words: string[]; laid: boolean };

const CREDENTIALS: Course[] = [
  { words: ["ML-DSA", "in Askar"], laid: true },
  { words: ["JavaScript", "wrapper"], laid: false },
  { words: ["Credo", "integration"], laid: false },
];
const LEDGER: Course[] = [
  { words: ["Cosmos SDK", "v0.55"], laid: false },
  { words: ["Validator", "keys"], laid: false },
  { words: ["Account", "keys"], laid: false },
];

const HALF = Math.PI / 6;
const KEY = 0.042;
const JOINT = 0.0022;
const CENTRE = 1360;
const NEW_RING = [1246, 1344] as const;
const OLD_RING = [1176, 1236] as const;

const at = (radius: number, angle: number) =>
  `${(radius * Math.sin(angle)).toFixed(1)} ${(CENTRE - radius * Math.cos(angle)).toFixed(1)}`;

function block([inner, outer]: readonly [number, number], from: number, to: number) {
  return `M${at(inner, from)}L${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 0 0 ${at(inner, from)}Z`;
}

const WIDTH = (HALF - KEY) / 3;
const MIDDLE = (NEW_RING[0] + NEW_RING[1]) / 2;

const STONES = [
  ...CREDENTIALS.map((course, i) => ({ course, from: -HALF + i * WIDTH })),
  ...LEDGER.map((course, i) => ({ course, from: HALF - (i + 1) * WIDTH })),
].map(({ course, from }) => {
  const angle = from + WIDTH / 2;
  return {
    ...course,
    d: block(NEW_RING, from + JOINT, from + WIDTH - JOINT),
    place: `translate(${at(MIDDLE, angle).replace(" ", ",")}) rotate(${((angle * 180) / Math.PI).toFixed(2)})`,
  };
});

const OLD_STONES = Array.from({ length: 13 }, (_, i) => {
  const step = (HALF * 2) / 13;
  return {
    i,
    d: block(OLD_RING, -HALF + i * step + JOINT / 2, -HALF + (i + 1) * step - JOINT / 2),
  };
}).filter(({ i }) => i < 4 || i > 8);
const OLD_CROWN = block(OLD_RING, (-5 * HALF) / 13 + JOINT / 2, (5 * HALF) / 13 - JOINT / 2);

function Bridge({ laid }: { laid?: "yes" | "wait" }) {
  return (
    <svg viewBox="-676 0 1352 372" className="infp-bridge" aria-hidden>
      <path d="M-674 199L-590 344V372H-676V199ZM674 199L590 344V372H676V199Z" fill="#1b0836" />
      {OLD_STONES.map((s) => (
        <path key={s.i} d={s.d} fill="#c9b4ff" />
      ))}
      <path d={OLD_CROWN} fill="#c9b4ff" />
      <text y={CENTRE - 1199} className="infp-bridge-old">
        Today: classical signatures
      </text>
      <path d={block(NEW_RING, -KEY + JOINT, KEY - JOINT)} className="infp-bridge-plan" />
      {STONES.map((s) => (
        <g key={s.words.join()} className="infp-bridge-stone" data-laid={s.laid} data-on={laid}>
          {s.laid && laid === "wait" ? <path d={s.d} className="infp-bridge-plan" /> : null}
          <g className="infp-bridge-block">
            <path d={s.d} className={s.laid ? "infp-bridge-laid" : "infp-bridge-plan"} />
            <text transform={s.place}>
              <tspan x="0" dy="-0.2em">
                {s.words[0]}
              </tspan>
              <tspan x="0" dy="1.15em">
                {s.words[1]}
              </tspan>
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function Courses({ courses }: { courses: Course[] }) {
  return (
    <ul className="infp-courses">
      {[...courses].reverse().map((course) => (
        <li key={course.words.join()} data-laid={course.laid}>
          {course.words.join(" ")}
        </li>
      ))}
      <li data-today>Today: classical signatures</li>
    </ul>
  );
}

export function PostQuantum() {
  const { ref, step } = useTimeline<HTMLDivElement>([350], { amount: 0.6 });
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <section id="post-quantum" className="infp-pq on-paper bg-bg">
      <div className="wrap">
        <div className="infp-pq-head">
          <h2 className="display h2">Post-quantum roadmap</h2>
          <p>
            Credentials and ledger keys on Verana use classical signatures today. This is the work
            to move them to the NIST post-quantum standards, in the open.
          </p>
        </div>
        <div ref={ref}>
          <Bridge laid={step ? "yes" : ready ? "wait" : undefined} />
        </div>
        <div className="infp-pq-tracks">
          <article className="infp-pq-track">
            <Courses courses={CREDENTIALS} />
            <h3 className="display infp-pq-name">Credentials</h3>
            <p className="infp-pq-status">In progress</p>
            <p>
              Signatures with ML-DSA (FIPS 204) were contributed to OpenWallet Foundation Askar, the
              key library under Credo and <span className="whitespace-nowrap">VS-Agent</span>. They
              are merged upstream and flagged experimental. The JavaScript wrapper and the Credo
              integration are next.
            </p>
            <a
              href="https://github.com/openwallet-foundation/askar/pull/507"
              target="_blank"
              rel="noopener noreferrer"
              className="infp-pq-repo"
            >
              openwallet-foundation/askar #507
            </a>
          </article>
          <article className="infp-pq-track infp-pq-group">
            <h3 className="display infp-pq-name">Working group</h3>
            <p className="infp-pq-status">Public</p>
            <p>
              The work happens in public, in the Post Quantum working group of the Verana
              Foundation.
            </p>
            <a
              href={`${LINKS.foundation}/working-groups/post-quantum-wg`}
              target="_blank"
              rel="noopener noreferrer"
              className="link infp-link"
            >
              Post Quantum WG on veranafoundation.org
            </a>
          </article>
          <article className="infp-pq-track">
            <Courses courses={LEDGER} />
            <h3 className="display infp-pq-name">Ledger</h3>
            <p className="infp-pq-status">Planned</p>
            <p>
              The Verana L1 builds on the Cosmos SDK, which supports ML-DSA validator and account
              keys from v0.55. The upgrade is on the roadmap.
            </p>
            <Link href="/about#roadmap" className="link infp-link">
              See the roadmap
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
