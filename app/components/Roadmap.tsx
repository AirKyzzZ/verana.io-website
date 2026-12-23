import type { CSSProperties } from "react";
import { LINKS } from "../lib/site";
import { Scene } from "./about/Scene";
import { stonePath } from "./about/arc";
import "./about/roadmap.css";

type Status = "shipped" | "progress" | "planned" | "exploring";

const STATUS_LABEL: Record<Status, string> = {
  shipped: "Shipped",
  progress: "In progress",
  planned: "Planned",
  exploring: "Exploring",
};

type Phase = {
  year: string;
  quarter?: string;
  title: string;
  protocol?: string;
  status: Status;
  items: string[];
};

const PHASES: Phase[] = [
  {
    year: "2025",
    title: "Foundations",
    protocol: "Protocol v3 on testnet",
    status: "shipped",
    items: ["Testnet live", "Node, indexer, resolver", "Verifiable Service agent"],
  },
  {
    year: "2026",
    quarter: "Q1 to Q3",
    title: "Ecosystems at scale",
    protocol: "Protocol v4",
    status: "progress",
    items: [
      "Trust graph and indexer APIs",
      "Operator authorisation",
      "Business and cloud wallets",
      "Wallet integrations and playground",
    ],
  },
  {
    year: "2026",
    quarter: "Q4",
    title: "Mainnet readiness",
    protocol: "Protocol v5",
    status: "planned",
    items: [
      "Council-based governance",
      "vLEI organisational trust",
      "Security audit",
      "Genesis validator rehearsal",
    ],
  },
  {
    year: "2027",
    quarter: "Q1",
    title: "Mainnet launch",
    status: "planned",
    items: ["Genesis ceremony", "Token generation event", "First credential ecosystems live"],
  },
  {
    year: "2027+",
    title: "The agentic internet",
    protocol: "Protocol v6",
    status: "exploring",
    items: [
      "Delegation for AI agents",
      "Enclave and HSM key custody",
      "Post-quantum signatures (ML-DSA)",
      "Trust Spanning Protocol",
      "Personhood interop (OpenVTC)",
    ],
  },
];

const STONES = 11;
const KEY = (STONES - 1) / 2;
const RING = { total: STONES, inner: 100, outer: 130, joint: 2.5 };
const KEYSTONE = stonePath(KEY, { ...RING, outer: 138 });
const RING_STONES = Array.from({ length: STONES }, (_, i) => stonePath(i, RING));

const MASS = "M-136-176H136V80H100V0A100 100 0 0 0-100 0V80H-136Z";
const JOINTS = "M-136-160H136M-136 20h36M-136 50h36M100 20h36M100 50h36M-118 0v20M-124 20v30M-112 50v30M118 0v20M112 20v30M124 50v30";
const OPEN_JOINTS = JOINTS.replace("M-136-160H136", "M-136-160H-78M136-160H78");
const TIMBER = [
  "M-96 0A96 96 0 0 1 96 0M-78 0A78 78 0 0 1 78 0",
  ...Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    const b = ((i + 1) * Math.PI) / 12;
    const [from, to] = i % 2 ? [96, 78] : [78, 96];
    return `M${(from * Math.cos(a)).toFixed(1)} ${(-from * Math.sin(a)).toFixed(1)}L${(to * Math.cos(b)).toFixed(1)} ${(-to * Math.sin(b)).toFixed(1)}`;
  }),
].join("");

function Span({ status }: { status: Status }) {
  return (
    <svg
      viewBox={status === "progress" ? "-135 -330 270 410" : "-135 -176 270 256"}
      className="abp-span"
      data-status={status}
      aria-hidden
    >
      {status === "progress" ? (
        <>
          <path
            d="M-136-176H-78V-146H-58V-116A130 130 0 0 0-130 0H-100V80H-136ZM136-176H78V-146H58V-116A130 130 0 0 1 130 0H100V80H136Z"
            className="abp-span-mass"
          />
          <path d={OPEN_JOINTS} className="abp-span-joints" />
          <path d={TIMBER} className="abp-span-timber" />
          {RING_STONES.map((d, i) =>
            i === KEY ? null : (
              <path
                key={d}
                d={d}
                className="abp-span-stone"
                style={{ "--i": Math.min(i, STONES - 1 - i) } as CSSProperties}
              />
            )
          )}
          <path d="M-116-176L-102-262L-88-176M-112-200h20M-108-226h12M-102-262L10-316M-102-262L-132-176M-70-278l-26 38" className="abp-span-crane" />
          <path d="M0-311V-214" className="abp-span-crane abp-span-rope" />
          <g className="abp-span-hung">
            <path d="M-10-196L0-214 10-196" className="abp-span-crane" />
            <path d={KEYSTONE} transform="translate(0 -60)" className="abp-span-key" />
          </g>
        </>
      ) : (
        <>
          <path d={MASS} className="abp-span-mass" />
          <path d={status === "shipped" ? JOINTS : "M-136-160H136"} className="abp-span-joints" />
          {RING_STONES.map((d, i) => (
            <path key={d} d={i === KEY ? KEYSTONE : d} className={i === KEY ? "abp-span-key" : "abp-span-stone"} />
          ))}
        </>
      )}
    </svg>
  );
}

export function Roadmap() {
  return (
    <section id="roadmap" className="abp-roadmap on-paper">
      <div className="wrap abp-roadmap-head">
        <h2 className="display h2">From testnet to the trust layer</h2>
        <div>
          <p className="abp-lead">
            Verana runs on a public test network today. This is what has shipped, what is being
            built now, and the road to mainnet.
          </p>
          <a
            href={LINKS.roadmap}
            target="_blank"
            rel="noopener noreferrer"
            className="link abp-textlink"
          >
            Read the full roadmap on GitHub
          </a>
        </div>
      </div>

      <Scene className="abp-bridge" delays={[0]} amount={0.35}>
        <ol className="wrap abp-phases" role="list">
          {PHASES.map((phase) => (
            <li key={phase.title} className="abp-phase" data-status={phase.status}>
              <div className="abp-phase-arch">
                <Span status={phase.status} />
                <p className="abp-phase-when">
                  <span className="display abp-phase-year">{phase.year}</span>
                  {phase.quarter ? <span>{phase.quarter}</span> : null}
                </p>
              </div>
              <div className="abp-phase-text">
                <p className="abp-phase-status">{STATUS_LABEL[phase.status]}</p>
                <h3 className="display abp-phase-title" data-bare={!phase.protocol || undefined}>{phase.title}</h3>
                {phase.protocol ? <p className="abp-phase-protocol">{phase.protocol}</p> : null}
                <ul className="abp-phase-items">
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Scene>
    </section>
  );
}
