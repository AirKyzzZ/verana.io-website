"use client";

import { useEffect, useRef, useState } from "react";
import "./ecosystems/explorer.css";
import { Emblem } from "./home/kit/Emblem";
import { Keystone } from "./home/kit/Keystone";
import { useTabKeys } from "./ecosystems/use-tabs";
import {
  EXPLORER_FIXTURES,
  type ExplorerEdge,
  type ExplorerFixture,
  type ExplorerNode,
} from "../lib/explorer";

type Selection = { type: "node" | "edge"; id: string } | null;

const line = (edge: ExplorerEdge) =>
  `M${edge.path.map(([x, y]) => `${x * 100} ${y * 100}`).join("L")}`;

function heading(edge: ExplorerEdge) {
  const [[ax, ay], [bx, by]] = edge.path.slice(-2);
  if (ax === bx) return by > ay ? "down" : "up";
  return bx > ax ? "right" : "left";
}

function Facade({
  fixture,
  lit,
  edges,
  slips,
  chosen,
  onPick,
}: {
  fixture: ExplorerFixture;
  lit: Set<string>;
  edges: ExplorerEdge[];
  slips: boolean;
  chosen: string | null;
  onPick: (node: ExplorerNode) => void;
}) {
  return (
    <div className="ecox-facade">
      <div className="ecox-floors">
        <svg viewBox="0 0 400 400" preserveAspectRatio="none" className="ecox-lines" aria-hidden>
          {edges.map((edge) => (
            <path key={edge.id} d={line(edge)} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {fixture.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className="ecox-door"
            data-lit={lit.has(node.id)}
            aria-pressed={chosen === node.id}
            style={{ "--x": node.x, "--row": node.row } as React.CSSProperties}
            onClick={() => onPick(node)}
          >
            <span className="ecox-window">
              <span className="ecox-pane">
                <Emblem name={node.emblem} />
              </span>
              <Keystone />
            </span>
            <span className="ecox-plaque">
              <span className="display ecox-name">{node.label}</span>
              <span className="ecox-sub">{node.sub}</span>
            </span>
          </button>
        ))}
        {edges.map((edge) => {
          const [x, y] = edge.path[edge.path.length - 1];
          return (
            <i
              key={edge.id}
              aria-hidden
              className="ecox-tip"
              data-to={heading(edge)}
              style={{ "--x": x, "--y": y } as React.CSSProperties}
            />
          );
        })}
        {slips
          ? edges.map((edge) =>
              edge.slip ? (
                <span
                  key={edge.id}
                  aria-hidden
                  className="ecox-slip"
                  data-anchor={edge.slip.anchor}
                  data-narrow={edge.slip.narrow}
                  style={{ "--x": edge.slip.x, "--y": edge.slip.y } as React.CSSProperties}
                >
                  {edge.slip.text}
                </span>
              ) : null
            )
          : null}
      </div>
    </div>
  );
}

function Case({ fixture, active }: { fixture: ExplorerFixture; active: boolean }) {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<Selection>(null);

  const name = (id: string) => fixture.nodes.find((n) => n.id === id)?.label ?? id;
  const node =
    selection?.type === "node" ? fixture.nodes.find((n) => n.id === selection.id) : undefined;
  const edge =
    selection?.type === "edge" ? fixture.edges.find((e) => e.id === selection.id) : undefined;

  const focus = fixture.steps[step].focus;
  const edges = edge
    ? [edge]
    : fixture.edges.filter((e) =>
        node ? e.from === node.id || e.to === node.id : focus.includes(e.id)
      );
  const lit = new Set(
    selection
      ? [...(node ? [node.id] : []), ...edges.flatMap((e) => [e.from, e.to])]
      : focus
  );

  const story = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const follow = useRef(false);
  const read = (next: Selection) => {
    follow.current = true;
    setSelection(next);
  };

  useEffect(() => {
    const el = selection ? detail.current : story.current;
    if (!el || !follow.current) return;
    follow.current = false;
    el.focus({ preventScroll: true });
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [selection]);

  const visit = (next: number) => {
    setSelection(null);
    setStep(next);
  };

  return (
    <div
      role="tabpanel"
      id={`ecox-${fixture.id}`}
      aria-labelledby={`ecox-tab-${fixture.id}`}
      className="ecox-case"
      data-active={active}
    >
      <div className="ecox-side">
        <p className="ecox-intro">{fixture.intro}</p>
        <div
          ref={story}
          tabIndex={-1}
          className="ecox-story"
          data-away={selection !== null}
          style={{ outline: "none" }}
        >
          <ol className="ecox-steps">
            {fixture.steps.map((s, i) => (
              <li key={s.title} data-active={i === step}>
                <button
                  type="button"
                  className="ecox-step"
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => visit(i)}
                >
                  <span className="ecox-step-n">{i + 1}</span>
                  <span className="display ecox-step-title">{s.title}</span>
                </button>
                <p className="ecox-caption">{s.caption}</p>
              </li>
            ))}
          </ol>
          <p className="sr-only" aria-live="polite">
            {fixture.steps[step].caption}
          </p>
        </div>
        <div ref={detail} tabIndex={-1} className="ecox-detail" aria-live="polite" style={{ outline: "none" }}>
          {selection ? (
            <div className="ecox-detail-in" key={selection.id}>
              {node ? (
                <>
                  <h3 className="display ecox-detail-name">{node.label}</h3>
                  <p className="ecox-detail-sub">{node.sub}</p>
                  <ul className="ecox-facts">
                    {node.detail.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  {edges.length ? (
                    <>
                      <h4 className="ecox-links-title">Its links</h4>
                      <ul className="ecox-links">
                        {edges.map((e) => (
                          <li key={e.id}>
                            <button
                              type="button"
                              onClick={() => read({ type: "edge", id: e.id })}
                            >
                              <span>
                                <b>{name(e.from)}</b> {e.verb} <b>{name(e.to)}</b>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </>
              ) : null}
              {edge ? (
                <>
                  <h3 className="display ecox-detail-name">
                    {name(edge.from)} {edge.verb} {name(edge.to)}
                  </h3>
                  <p className="ecox-caption">{edge.caption}</p>
                </>
              ) : null}
              <button type="button" className="link ecox-back" onClick={() => read(null)}>
                Back to the tour, step {step + 1}
              </button>
            </div>
          ) : null}
        </div>
        <div className="ecox-tour">
          <button
            type="button"
            className="ecox-arrow"
            aria-label="Previous step"
            onClick={() => visit((step - 1 + fixture.steps.length) % fixture.steps.length)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M21 12H4M11 5l-7 7 7 7" />
            </svg>
          </button>
          <span>
            Step {step + 1} of {fixture.steps.length}
          </span>
          <button
            type="button"
            className="ecox-arrow"
            aria-label="Next step"
            onClick={() => visit((step + 1) % fixture.steps.length)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <Facade
        fixture={fixture}
        lit={lit}
        edges={edges}
        slips={!node}
        chosen={node?.id ?? null}
        onPick={(n) => setSelection({ type: "node", id: n.id })}
      />
      <noscript>
        <dl className="ecox-plain">
          {fixture.nodes.map((n) => (
            <div key={n.id}>
              <dt>
                <span className="display">{n.label}</span> {n.sub}
              </dt>
              <dd>{n.detail.join(" ")}</dd>
            </div>
          ))}
        </dl>
      </noscript>
    </div>
  );
}

export function EcosystemExplorer() {
  const [active, setActive] = useState(0);
  const { tabs, onKeyDown } = useTabKeys(EXPLORER_FIXTURES.length, active, setActive);

  return (
    <div className="ecox">
      <div className="ecox-tabs" role="tablist" aria-label="Worked examples" onKeyDown={onKeyDown}>
        {EXPLORER_FIXTURES.map((fixture, i) => (
          <button
            key={fixture.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`ecox-tab-${fixture.id}`}
            aria-selected={i === active}
            aria-controls={`ecox-${fixture.id}`}
            tabIndex={i === active ? 0 : -1}
            className="display ecox-tab"
            onClick={() => setActive(i)}
          >
            {fixture.name} {fixture.verb}
          </button>
        ))}
      </div>
      {EXPLORER_FIXTURES.map((fixture, i) => (
        <Case key={fixture.id} fixture={fixture} active={i === active} />
      ))}
    </div>
  );
}
