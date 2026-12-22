"use client";

import { useState } from "react";
import "./ecosystems.css";
import { useTimeline } from "../home/kit/use-timeline";
import { polar, springer, wedge } from "./stone";
import { useTabKeys } from "./use-tabs";

type RoleId = "ecosystem" | "issuer-grantor" | "verifier-grantor" | "issuer" | "verifier" | "holder";

type Role = {
  id: RoleId;
  name: string;
  words: string[];
  note: string;
  tier: number;
  chain: RoleId[];
  who: string;
  by: string;
  may: string;
};

const ROLES: Role[] = [
  {
    id: "ecosystem",
    name: "Ecosystem",
    words: ["Ecosystem"],
    note: "root of trust",
    tier: 1,
    chain: [],
    who: "The root of trust. Every other stone rests on its rules.",
    by: "Nobody. Anyone can create one.",
    may: "Publish the rules, define the credentials, accredit the grantors.",
  },
  {
    id: "issuer-grantor",
    name: "Issuer grantor",
    words: ["Issuer", "grantor"],
    note: "accredits issuers",
    tier: 2,
    chain: ["ecosystem"],
    who: "Decides who may give out the credential.",
    by: "The ecosystem.",
    may: "Accredit issuers.",
  },
  {
    id: "verifier-grantor",
    name: "Verifier grantor",
    words: ["Verifier", "grantor"],
    note: "accredits verifiers",
    tier: 2,
    chain: ["ecosystem"],
    who: "Decides who may ask to see the credential.",
    by: "The ecosystem.",
    may: "Accredit verifiers.",
  },
  {
    id: "issuer",
    name: "Issuer",
    words: ["Issuer"],
    note: "issues",
    tier: 3,
    chain: ["ecosystem", "issuer-grantor"],
    who: "Gives out the credential.",
    by: "The issuer grantor.",
    may: "Issue credentials to holders.",
  },
  {
    id: "verifier",
    name: "Verifier",
    words: ["Verifier"],
    note: "asks",
    tier: 3,
    chain: ["ecosystem", "verifier-grantor"],
    who: "Asks to see the credential and checks it.",
    by: "The verifier grantor.",
    may: "Request proofs from holders.",
  },
  {
    id: "holder",
    name: "Holder",
    words: ["Holder"],
    note: "a human, a service, an AI agent or a connected object",
    tier: 4,
    chain: ["ecosystem", "issuer-grantor", "issuer"],
    who: "A human, a service, an AI agent or a connected object.",
    by: "An issuer, who gives it a credential.",
    may: "Hold its credentials and prove what they say to verifiers.",
  },
];

const HOLDS = [
  {
    title: "Governance framework",
    body: "The rulebook, kept in every published version and anchored on the registry. Its full name is the Ecosystem Governance Framework (EGF).",
  },
  {
    title: "Credential schemas",
    body: "One or more types of credential that the ecosystem defines and issues.",
  },
  {
    title: "Accreditation tree",
    body: "Who may act: grantors, issuers, verifiers and holders, as drawn here and recorded on the public registry.",
  },
  {
    title: "Built-in business model",
    body: "Fees on trust operations flow up the tree. Trust deposits give every participant skin in the game.",
  },
];

type Shape = {
  d: string;
  x: number;
  y: number;
  out: [number, number];
};

type Drawing = {
  layout: "wide" | "tall";
  box: string;
  size: number;
  lead: number;
  small: number;
  shapes: Record<RoleId, Shape>;
};

const block = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

function sided(side: 1 | -1, inner: number, outer: number, from: number, to: number): Shape {
  const mid = (from + to) / 2;
  const [x, y] = polar((inner + outer) / 2, side * mid);
  const [ux, uy] = polar(100, side * mid);
  return {
    d: side === 1 ? wedge(inner, outer, from, to) : wedge(inner, outer, -to, -from),
    x,
    y,
    out: [ux / 100, uy / 100],
  };
}

const WIDE: Drawing = {
  layout: "wide",
  box: "-450 -484 900 780",
  size: 34,
  lead: 36,
  small: 18.5,
  shapes: {
    ecosystem: { d: wedge(248, 470, -18, 18), x: 0, y: -362, out: [0, -1] },
    "issuer-grantor": sided(-1, 262, 430, 18, 61),
    "verifier-grantor": sided(1, 262, 430, 18, 61),
    issuer: { d: springer(262, 430, 61, 172, -1), x: -346, y: 30, out: [-1, 0] },
    verifier: { d: springer(262, 430, 61, 172, 1), x: 346, y: 30, out: [1, 0] },
    holder: { d: block(-450, 178, 900, 108), x: 0, y: 228, out: [0, 1] },
  },
};

const TALL: Drawing = {
  layout: "tall",
  box: "-175 -192 350 388",
  size: 21,
  lead: 22,
  small: 17.5,
  shapes: {
    ecosystem: { d: wedge(52, 188, -26, 26, 2), x: 0, y: -132, out: [0, -1] },
    "issuer-grantor": sided(-1, 62, 172, 26, 70),
    "verifier-grantor": sided(1, 62, 172, 26, 70),
    issuer: { d: springer(62, 172, 70, 92, -1, 2), x: -117, y: 30, out: [-1, 0] },
    verifier: { d: springer(62, 172, 70, 92, 1, 2), x: 117, y: 30, out: [1, 0] },
    holder: { d: block(-175, 96, 350, 98), x: 0, y: 144, out: [0, 1] },
  },
};

function noteLines(role: Role, layout: Drawing["layout"]) {
  if (layout === "wide") return [role.note];
  return role.id === "holder" ? ["a human, a service, an AI agent", "or a connected object"] : [];
}

function Arch({
  drawing,
  active,
  onPick,
}: {
  drawing: Drawing;
  active: number;
  onPick: (index: number) => void;
}) {
  const { tabs, onKeyDown } = useTabKeys(ROLES.length, active, onPick);
  const chosen = ROLES[active];

  return (
    <svg viewBox={drawing.box} className="ecop-arch" data-layout={drawing.layout}>
      {ROLES.map((role) => (
        <path key={role.id} d={drawing.shapes[role.id].d} className="ecop-slot" />
      ))}
      <g role="tablist" aria-label="Roles in an ecosystem" onKeyDown={onKeyDown}>
        {ROLES.map((role, i) => {
          const shape = drawing.shapes[role.id];
          const notes = noteLines(role, drawing.layout);
          const top = shape.y - ((role.words.length - 1) * drawing.lead) / 2;
          const shift = notes.length ? drawing.small * 0.35 * notes.length : -drawing.size * 0.32;
          return (
            <g
              key={role.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`ecop-${drawing.layout}-${role.id}`}
              aria-selected={i === active}
              aria-controls={`ecop-role-${role.id}`}
              aria-label={role.name}
              tabIndex={i === active ? 0 : -1}
              className="ecop-stone"
              data-tier={role.tier}
              data-tone={
                i === active ? "chosen" : chosen.chain.includes(role.id) ? "above" : undefined
              }
              style={
                {
                  "--ux": shape.out[0],
                  "--uy": shape.out[1],
                  outline: "none",
                } as React.CSSProperties
              }
              onClick={() => onPick(i)}
            >
              <g className="ecop-lift">
                <path d={shape.d} className="ecop-face" />
                <text x={shape.x} textAnchor="middle" className="ecop-stone-name" fontSize={drawing.size}>
                  {role.words.map((word, line) => (
                    <tspan key={word} x={shape.x} y={top + line * drawing.lead - shift}>
                      {word}
                    </tspan>
                  ))}
                </text>
                {notes.map((note, line) => (
                  <text
                    key={note}
                    x={shape.x}
                    y={
                      top +
                      (role.words.length - 1) * drawing.lead -
                      shift +
                      drawing.small * (1.5 + line * 1.3)
                    }
                    textAnchor="middle"
                    className="ecop-stone-note"
                    fontSize={drawing.small}
                  >
                    {note}
                  </text>
                ))}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function Model() {
  const { ref, step, go } = useTimeline<HTMLDivElement>([0, 450, 900, 1350], { amount: 0.4 });
  const [active, setActive] = useState(0);

  const pick = (index: number) => {
    go(4);
    setActive(index);
  };

  return (
    <section className="ecop-model">
      <div className="wrap">
        <div className="ecop-model-body">
          <h2 className="display h2 ecop-model-title">What is an ecosystem?</h2>
          <div className="ecop-prose ecop-model-say">
            <p>
              It is a governed list of who may issue, verify or hold certain credentials. A
              credential is a digital card that anyone can check, such as an ID or a diploma.
            </p>
            <p>
              The ecosystem is the keystone. Each stone is let in by the one above it. This is the
              participant tree, and it can run from fully open to fully governed.
            </p>
          </div>
          <div ref={ref} className="ecop-stage" data-step={step}>
            <Arch drawing={WIDE} active={active} onPick={pick} />
            <Arch drawing={TALL} active={active} onPick={pick} />
            <p className="ecop-hint">Pick a stone to see who let it in and what it may do.</p>
            <div className="ecop-roles">
              {ROLES.map((role, i) => (
                <div
                  key={role.id}
                  role="tabpanel"
                  id={`ecop-role-${role.id}`}
                  aria-label={role.name}
                  className="ecop-role"
                  data-active={i === active}
                >
                  <h3 className="display ecop-role-name">{role.name}</h3>
                  <p className="ecop-role-who">{role.who}</p>
                  <dl className="ecop-role-facts">
                    <div>
                      <dt>Let in by</dt>
                      <dd>{role.by}</dd>
                    </div>
                    <div>
                      <dt>It may</dt>
                      <dd>{role.may}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
          <div className="ecop-holds">
            <h3 className="ecop-holds-title">Every ecosystem holds four things</h3>
            <dl>
              {HOLDS.map((item) => (
                <div key={item.title} className="ecop-hold">
                  <dt className="display">{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
