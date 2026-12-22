import { Scene } from "./Scene";
import { stonePath } from "./arc";
import "./about.css";

const PIERS = [
  {
    name: "Foundation",
    who: "The non-profit steward",
    job: "Stewards the specifications and the open-source software.",
  },
  {
    name: "Council",
    who: "A Swiss association",
    job: "Governs and secures the network and the ECS Ecosystem, the identity baseline.",
  },
  {
    name: "Builders",
    who: "Anyone",
    job: "Ship products, services and agents on the open protocol.",
  },
];

const RING = { total: 9, inner: 100, outer: 138, joint: 3 };
const stones = (outer: number) =>
  Array.from({ length: RING.total }, (_, i) => stonePath(i, { ...RING, outer })).join("");
const PIER_RING = stones(RING.outer);
const TIER_RING = stones(118);

function Spandrel({ side }: { side?: "start" | "end" }) {
  const box = side === "start" ? "0 -150 100 150" : side === "end" ? "-100 -150 100 150" : "-100 -150 200 150";
  return (
    <svg viewBox={box} className="abp-spandrel" aria-hidden>
      <path d="M-101-151H101V1H100A100 100 0 0 0-100 1H-101Z" className="abp-spandrel-fill" />
      <path d={PIER_RING} className="abp-spandrel-ring" />
    </svg>
  );
}

function Tier() {
  return (
    <svg viewBox="-118 -134 708 134" className="abp-tier" aria-hidden>
      {[0, 236, 472].map((x) => (
        <g key={x} transform={`translate(${x})`}>
          <path d="M-119-135H119V1H100A100 100 0 0 0-100 1H-119Z" className="abp-spandrel-fill" />
          <path d={TIER_RING} className="abp-spandrel-ring" />
        </g>
      ))}
    </svg>
  );
}

export function Stewards() {
  return (
    <section className="abp-stewards on-aubergine">
      <div className="wrap abp-stewards-head">
        <h2 className="display giant abp-stewards-title">Owned by no one</h2>
        <p className="abp-stewards-lead">
          The network stands on three separate piers. Each has a named steward who answers for it,
          and none of them owns what rests on top.
        </p>
      </div>

      <Scene className="abp-viaduct" delays={[0, 900]} amount={0.45}>
        <div className="abp-deck">
          <p className="display wrap abp-deck-text">The open trust layer</p>
        </div>
        <div className="abp-piers">
          <Spandrel side="start" />
          {PIERS.map((pier, i) => (
            <div key={pier.name} className="abp-bay">
              <Tier />
              <article className="abp-pier">
                <div className="abp-block abp-block-name">
                  <h3 className="display abp-pier-name">{pier.name}</h3>
                  <p>{pier.who}</p>
                </div>
                <p className="display abp-block abp-block-job">{pier.job}</p>
              </article>
              {i < PIERS.length - 1 ? <Spandrel /> : null}
            </div>
          ))}
          <Spandrel side="end" />
        </div>
      </Scene>
    </section>
  );
}
