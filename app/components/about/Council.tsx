"use client";

import { useState, type CSSProperties } from "react";
import { LINKS } from "../../lib/site";
import { useTimeline } from "../home/kit/use-timeline";
import { CouncilLogo } from "../OrgLogos";
import "./about.css";

const SEATS = 25;
const RADIUS = 540;
const ALL = 5;

const RULES = [
  {
    layer: "seat",
    figure: "25",
    unit: "seats at most",
    name: "Up to 25 seats",
    text: "Held by identified, diverse organisations, for a limited term.",
  },
  {
    layer: "vote",
    figure: "1",
    unit: "vote for each member",
    name: "One member, one vote",
    text: "Every vote weighs the same. No single party can own the trust layer.",
  },
  {
    layer: "fee",
    figure: "0",
    unit: "to pay for a seat",
    name: "No membership fee",
    text: "Membership is free of charge.",
  },
  {
    layer: "node",
    figure: "1",
    unit: "validator for each member",
    name: "A validator each",
    text: "A validator is a machine that keeps the network running. Every member runs one, and only members may.",
  },
];

const MARKS: Record<string, React.ReactNode> = {
  seat: <path className="abp-seat-chair" d="M5 30V14a9 9 0 0 1 18 0V30Z" />,
  vote: <path className="abp-seat-vote" d="M5 6h18v24H5Z" />,
  fee: <path d="M3 18a11 11 0 1 0 22 0a11 11 0 1 0-22 0ZM5 27L23 9" fill="none" stroke="#fff" strokeWidth="2" />,
  node: <path className="abp-seat-node" d="M2 7h24v22H2ZM7 14h9M7 21h9" />,
};

function Seat() {
  return (
    <>
      <path className="abp-seat-node" d="M-17-88h34v28h-34ZM-10-78h12M-10-70h12M9-78h.1M9-70h.1" />
      <path className="abp-seat-chair" d="M-27 46V-20a27 27 0 0 1 54 0V46Z" />
      <path className="abp-seat-vote" d="M-11 60h22v28h-22Z" />
    </>
  );
}

const seatAngle = (i: number) => -90 + ((i + 0.5) * 180) / SEATS;

const ROWS = [
  { seats: 9, radius: 500 },
  { seats: 8, radius: 418 },
  { seats: 8, radius: 336 },
];
const PHONE_SEATS = ROWS.flatMap(({ seats, radius }) =>
  Array.from({ length: seats }, (_, i) => ({
    radius,
    angle: ((i - (seats - 1) / 2) * 37.5 * 180) / (radius * Math.PI),
  }))
);

export function Council() {
  const { ref, step, go } = useTimeline<HTMLDivElement>([0, 1300, 2900, 4300, 6000], {
    amount: 0.6,
  });
  const [picked, setPicked] = useState<number | null>(null);

  const playing = step > 1 && step < ALL ? step - 1 : null;
  const active = picked ?? playing;
  const figure = RULES[active ?? 0];

  const pick = (rule: number) => {
    go(ALL);
    setPicked((current) => (current === rule ? null : rule));
  };

  return (
    <section className="abp-council on-purple">
      <div className="wrap abp-council-head">
        <h2>
          <span className="abp-lockup">
            <CouncilLogo />
          </span>
          <span className="display h2 abp-council-title">Governs what everyone shares</span>
        </h2>
        <p className="abp-lead">
          The Verana Council is a neutral, non-profit Swiss association. It governs and secures the
          network and the ECS Ecosystem, the set of basic identity credentials every other
          ecosystem relies on.
        </p>
      </div>

      <div
        ref={ref}
        className="wrap abp-chamber"
        data-step={step}
        data-layer={active === null ? undefined : RULES[active].layer}
      >
        <div className="abp-arc" aria-hidden>
          <svg viewBox="-672 -634 1344 664" className="abp-seats abp-seats-arc">
            {Array.from({ length: SEATS }, (_, i) => (
              <g key={i} transform={`rotate(${seatAngle(i)}) translate(0 ${-RADIUS})`}>
                <g className="abp-seat" style={{ "--i": i } as CSSProperties}>
                  <Seat />
                </g>
              </g>
            ))}
          </svg>
          <svg viewBox="-175 -540 350 276" className="abp-seats abp-seats-rows">
            {PHONE_SEATS.map(({ radius, angle }, i) => (
              <g
                key={i}
                transform={`rotate(${angle.toFixed(3)}) translate(0 ${-radius}) scale(0.41)`}
              >
                <g className="abp-seat" style={{ "--i": i } as CSSProperties}>
                  <Seat />
                </g>
              </g>
            ))}
          </svg>
          <p className="abp-figure" key={active ?? "all"}>
            <span className="abp-figure-number">{figure.figure}</span>
            <span className="abp-figure-unit">{figure.unit}</span>
          </p>
        </div>

        <ul className="abp-rules" role="list">
          {RULES.map((rule, i) => (
            <li key={rule.name}>
              <button
                type="button"
                className="abp-rule"
                aria-pressed={picked === i}
                data-active={active === i || undefined}
                onClick={() => pick(i)}
              >
                <span className="abp-rule-head">
                  <span className="display abp-rule-name">{rule.name}</span>
                  <svg viewBox="0 0 28 32" className="abp-rule-mark" aria-hidden>
                    {MARKS[rule.layer]}
                  </svg>
                </span>
                <span className="abp-rule-text">{rule.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap abp-council-foot">
        <p className="display abp-limit">
          The Council has no instrument to reach inside the sovereign ecosystems built on the
          network. It governs only the commons.
        </p>
        <div className="abp-council-join">
          <p>
            The Council has open seats. It is recruiting its founding members on its own site.
          </p>
          <a
            href={LINKS.council}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-paper abp-action"
          >
            Visit veranacouncil.org
          </a>
          <p className="abp-small">
            verana.io is the network and software site. Questions about governance, membership and
            programmes belong to the Foundation and the Council.
          </p>
        </div>
      </div>
    </section>
  );
}
