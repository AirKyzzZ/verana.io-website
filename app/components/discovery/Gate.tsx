"use client";

import { useEffect, useRef, useState } from "react";
import { ProofCard } from "../home/kit/ProofCard";
import { LINKS } from "../../lib/site";
import "./gate.css";

const STEPS: { title: string; text: React.ReactNode }[] = [
  {
    title: "A service publishes its credentials",
    text: (
      <>
        The software behind a service, its <b>VS-Agent</b>, puts a <b>DID Document</b> on the web:
        a public page with the service’s permanent address and its credentials, as{" "}
        <b>Linked Verifiable Presentations</b>. It also acts on the public registry (<b>VPR</b>, on
        the Verana L1), which holds registries, schemas, permissions and deposits.
      </>
    ),
  },
  {
    title: "The indexer spots the change",
    text: (
      <>
        <b>verana-indexer</b> reads the chain behind the registry block by block. After every block
        it reports which addresses (DIDs) are affected.
      </>
    ),
  },
  {
    title: "The resolver checks the proof",
    text: (
      <>
        <b>verana-resolver</b> opens the linked credentials and checks them against the
        registry, using the trust resolution called <b>verre</b>. A pass is a <b>TrustResult</b>, also known as a
        Proof-of-Trust. Anything unverified never enters.
      </>
    ),
  },
  {
    title: "The entry joins the graph",
    text: (
      <>
        Only verified data gets this far. It is stored with its links to other entries, and can be
        asked for over <b>GraphQL</b> or <b>MCP</b>.
      </>
    ),
  },
  {
    title: "It leaves when its time is up",
    text: (
      <>
        An entry expires together with the data it came from (its <b>TTL</b>, time to live), so the
        graph is never stale.
      </>
    ),
  },
];

const LAST = STEPS.length;
const SPAN = Math.PI / 9;
const JOINT = 0.012;
const INNER = 165;
const OUTER = 236;

const point = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;

function stone(index: number, outer: number) {
  const from = Math.PI - index * SPAN - JOINT;
  const to = Math.PI - (index + 1) * SPAN + JOINT;
  return `M${point(INNER, from)}L${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}L${point(INNER, to)}A${INNER} ${INNER} 0 0 0 ${point(INNER, from)}Z`;
}

const STONES = [0, 1, 2, 3, 5, 6, 7, 8].map((index, order) => {
  const angle = Math.PI - (index + 0.5) * SPAN;
  const r = (INNER + OUTER) / 2;
  return {
    d: stone(index, OUTER),
    tick: `translate(${(r * Math.cos(angle)).toFixed(1)} ${(-r * Math.sin(angle)).toFixed(1)})`,
    order: order < 4 ? order : 7 - order + 4,
  };
});

const BLOCKS = Array.from({ length: 22 }, (_, i) => 380 + (i - 4) * 84);
const LATEST = 4;
const FILED = [
  [-1, 300],
  [0, 300],
  [1, 300],
  [-2, 412],
  [-1, 412],
  [1, 412],
  [2, 412],
  [-2, 524],
  [-1, 524],
  [0, 524],
  [1, 524],
  [2, 524],
];
const LEAVING = 6;

function Wall() {
  return (
    <svg viewBox="0 0 760 740" className="disp-wall" aria-hidden>
      <defs>
        <pattern
          id="disp-courses"
          x="380"
          y="580"
          width="216"
          height="128"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1H216M0 65H216M54 1V65M162 65V128"
            fill="none"
            stroke="#6a30e6"
            strokeWidth="3"
          />
        </pattern>
      </defs>
      <rect x="0" y="-1600" width="3000" height="2180" fill="#763ef0" />
      <rect x="0" y="-1600" width="3000" height="2180" fill="url(#disp-courses)" />
      <rect x="0" y="580" width="3000" height="6000" fill="#1b0836" />
      <path d="M215 580H545L7110 6580H-6350Z" fill="#d9caff" />
      <path d="M215 580V350A165 165 0 0 1 545 350V580Z" fill="#1b0836" />
      <path d="M240 300H520M216 412H544M216 524H544" stroke="#5f29d6" strokeWidth="6" />
      {BLOCKS.map((x, i) => (
        <g key={x} transform={`translate(${x - 38} 40)`}>
          <rect width="76" height="44" fill="#5f29d6" />
          {i <= LATEST ? (
            <rect
              width="76"
              height="44"
              fill={i === LATEST ? "#ffffff" : "#c9b4ff"}
              className="disp-block"
              style={{ "--i": i } as React.CSSProperties}
            />
          ) : null}
        </g>
      ))}
      {[350, 465].flatMap((y) =>
        [144, 545].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y + 2} width="71" height="111" fill="#fbf8ff" />
        ))
      )}
      <g transform="translate(380 350)">
        {STONES.map((s) => (
          <g key={s.d}>
            <path d={s.d} fill="#fbf8ff" />
            <g transform={s.tick}>
              <path
                d="M-12 1l9 9 17-19"
                className="disp-tick"
                style={{ "--i": s.order } as React.CSSProperties}
              />
            </g>
          </g>
        ))}
        <path d={stone(4, 252)} fill="#5f29d6" />
        <g className="disp-keystone">
          <path d={stone(4, 252)} fill="#29c68c" />
        </g>
      </g>
      {FILED.map(([k, bottom], i) => (
        <g
          key={i}
          transform={`translate(${380 + k * 62 - 25} ${bottom - 73})`}
          className={i === LEAVING ? "disp-filed-old" : undefined}
        >
          <rect width="50" height="70" rx="2" fill="#ffffff" />
          <path d="M13 36V20a12 12 0 0 1 24 0V36Z" fill="#763ef0" />
          <path d="M20 5H30L28.500 13H21.500Z" fill="#29c68c" />
          <path d="M10 46H40M14 54H36" stroke="#a98bf6" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}

export function Gate() {
  const [step, setStep] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const now = step ?? LAST;

  useEffect(() => {
    setStep(1);
    const wide = window.matchMedia("(min-width: 48rem)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((entry) => entry.isIntersecting).pop();
        if (seen) setStep(Number((seen.target as HTMLElement).dataset.step));
      },
      { rootMargin: wide ? "-66% 0px -33% 0px" : "-68% 0px -31% 0px" }
    );
    list.current?.querySelectorAll("[data-step]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="disp-gate on-paper">
      <div className="wrap disp-gate-grid">
        <div className="disp-gate-head">
          <h2 className="display h2">Only checked entries get in</h2>
          <p>
            The graph is built from public records. Every entry passes the same check on its way
            in.
          </p>
        </div>
        <div className="disp-scene" data-now={now} aria-hidden>
          <div className="disp-stage">
            <Wall />
            <span className="disp-module font-mono" data-at="chain">
              verana-indexer
            </span>
            <span className="disp-module font-mono" data-at="gate">
              verana-resolver
            </span>
            <div className="disp-actor" data-who="refused">
              <ProofCard
                name="Unknown repairer"
                emblem="repairer"
                back={{ seal: "unknown", title: "Unknown seal", text: "" }}
                flipped={now >= 3}
              />
            </div>
            <div className="disp-actor" data-who="old">
              <ProofCard name="Comet Repairs" emblem="repairer" />
            </div>
            <div className="disp-actor" data-who="new">
              <ProofCard
                name="Zenith Repairs"
                emblem="repairer"
                state={now >= 3 ? "verified" : "claimed"}
              />
            </div>
            <span className="disp-tag" data-who="refused">
              Never enters
            </span>
            <span className="disp-tag" data-who="old">
              Expired
            </span>
          </div>
        </div>
        <ol ref={list} className="disp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} data-step={i + 1} data-on={step === i + 1}>
              <h3>
                <button
                  type="button"
                  className="display"
                  aria-current={step === i + 1 ? "step" : undefined}
                  onClick={() => setStep(i + 1)}
                >
                  {s.title}
                </button>
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="disp-gate-foot">
          All of it is{" "}
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="link">
            open source
          </a>
          . The repairers in the drawing are fictional.
        </p>
      </div>
    </section>
  );
}
