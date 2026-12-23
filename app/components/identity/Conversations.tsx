"use client";

import { useEffect, useRef, useState } from "react";
import { FLOWS, type Flow, type FlowActor, type FlowMessage, type FlowStep } from "../../lib/flows";
import { Emblem } from "../home/kit/Emblem";
import { Keystone } from "../home/kit/Keystone";
import { PersonPhoto } from "../home/kit/PersonPhoto";
import { ProofCard } from "../home/kit/ProofCard";
import { Seal } from "../home/kit/Seal";
import { useTimeline } from "../home/kit/use-timeline";
import { PagePhoto } from "../page/PagePhoto";

const STEP_MS = 3200;
const STARTS_LAST = "(prefers-reduced-motion: reduce)";

const partiesOf = (step: FlowStep): [string, string] =>
  step.type === "note" ? step.over : [step.from, step.to];

const nameOf = (flow: Flow, id: string) => flow.actors.find((a) => a.id === id)?.label ?? id;

function Portrait({ actor }: { actor: FlowActor }) {
  if (actor.kind === "person")
    return <PersonPhoto who="aria" alt="" sizes="360px" position="50% 20%" />;
  if (actor.kind === "registry")
    return <PagePhoto name="drawers" alt="" sizes="900px" position="66% 80%" />;
  if (actor.kind === "agent")
    return (
      <>
        <PagePhoto
          name="server-hall"
          alt=""
          sizes="700px"
          position={actor.id === "b" ? "88% 50%" : "14% 50%"}
        />
        <span className="idp-face">
          <Emblem name="agent" />
        </span>
      </>
    );
  return actor.id === "bob" ? (
    <PersonPhoto who="bank-hall" alt="" sizes="700px" position="41% 50%" />
  ) : (
    <PersonPhoto who="aria-phone" alt="" sizes="360px" position="50% 46%" />
  );
}

function Carried({ what }: { what: FlowMessage["carries"] }) {
  if (what === "cards" || what === "card")
    return (
      <span className="idp-cards" data-count={what === "cards" ? 2 : 1}>
        {what === "cards" ? <ProofCard name="" emblem="registry" /> : null}
        <ProofCard name="" emblem="phone" />
      </span>
    );
  if (what === "seal") return <Seal state="real" />;
  return (
    <svg viewBox="0 0 64 64" className="idp-token">
      <path d={what === "talk" ? "M2 8H62V46H30L18 60V46H2Z" : "M2 8H62V56H2Z"} fill="#fbf8ff" />
      {what === "question" ? (
        <path
          d="M24 26a8 8 0 1 1 11.5 7.2c-2.4 1.2-3.5 2.6-3.5 5.3M32 44v4"
          fill="none"
          stroke="#1b0836"
          strokeWidth="4"
        />
      ) : what === "yes" ? (
        <path d="M20 33l9 9 16-19" fill="none" stroke="#1b0836" strokeWidth="5" />
      ) : (
        <path d="M14 21H50M14 32H40" fill="none" stroke="#1b0836" strokeWidth="4" />
      )}
    </svg>
  );
}

function Stage({ flow, at }: { flow: Flow; at: number }) {
  const step = flow.steps[at];
  const [from, to] = partiesOf(step);
  const seen = flow.steps.slice(0, at + 1);
  const proven = new Set(seen.flatMap((s) => (s.type === "msg" && s.proves ? [s.proves] : [])));
  const opened = seen.find((s): s is FlowMessage => s.type === "msg" && s.kind === "session");
  const index = (id: string) => flow.actors.findIndex((a) => a.id === id);
  const place = (a: string, b: string) => {
    const [i, j] = [index(a), index(b)];
    return {
      "--left": Math.min(i, j),
      "--span": Math.abs(i - j),
      "--way": i < j ? 1 : -1,
    } as React.CSSProperties;
  };
  const channelBusy = opened && [opened.from, opened.to].every((id) => id === from || id === to);

  return (
    <div
      className="idp-stage"
      style={{ "--count": flow.actors.length } as React.CSSProperties}
      aria-hidden
    >
      <div className="idp-parties">
        {flow.actors.map((actor) => (
          <div
            key={actor.id}
            className="idp-party"
            data-kind={actor.kind}
            data-live={actor.id === from || actor.id === to}
          >
            <div className="idp-party-arch">
              <Portrait actor={actor} />
            </div>
            <Keystone state={proven.has(actor.id) ? "verified" : "empty"} />
          </div>
        ))}
      </div>
      <div className="idp-floor">
        {opened ? (
          <p className="idp-channel" style={place(opened.from, opened.to)} data-busy={channelBusy}>
            DIDComm session
          </p>
        ) : null}
        {step.type === "msg" ? (
          <div
            key={`${flow.id}-${at}`}
            className="idp-lane"
            data-kind={step.kind}
            style={place(from, to)}
          >
            <span className="idp-lane-line" />
            <span className="idp-lane-ride">
              <span className="idp-lane-load">
                <Carried what={step.carries} />
              </span>
            </span>
          </div>
        ) : (
          <div
            key={`${flow.id}-${at}`}
            className="idp-lane"
            data-kind="note"
            style={place(from, to)}
          >
            <span className="idp-lane-line" />
          </div>
        )}
      </div>
      <div className="idp-names">
        {flow.actors.map((actor) => (
          <p key={actor.id} data-live={actor.id === from || actor.id === to}>
            <b>{actor.label}</b>
            <span>{actor.who}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function Player({ flow, active }: { flow: Flow; active: boolean }) {
  const { ref, step: arrived } = useTimeline<HTMLDivElement>([200], { amount: 0.5 });
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [listed, setListed] = useState(false);
  const started = useRef(false);
  const last = flow.steps.length - 1;
  const step = flow.steps[at];
  const [from, to] = partiesOf(step);

  useEffect(() => {
    if (arrived === 0 || started.current) return;
    started.current = true;
    if (window.matchMedia(STARTS_LAST).matches) setAt(last);
    else setPlaying(true);
  }, [arrived, last]);

  useEffect(() => {
    if (!active) setPlaying(false);
  }, [active]);

  useEffect(() => {
    if (!playing) return;
    if (at === last) return setPlaying(false);
    const timer = window.setTimeout(() => setAt(at + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [at, last, playing]);

  function show(next: number) {
    started.current = true;
    setPlaying(false);
    setAt(Math.min(last, Math.max(0, next)));
  }

  function toggle() {
    started.current = true;
    if (!playing && at === last) setAt(0);
    setPlaying(!playing);
  }

  return (
    <div className="idp-player" ref={ref}>
      <div className="idp-play">
        <p className="idp-flow-lead">{flow.lead}</p>
        <Stage flow={flow} at={at} />
        <div className="idp-caption" aria-live={playing ? "off" : "polite"}>
          <p className="idp-who">
            {at + 1} of {flow.steps.length}.{" "}
            {step.type === "note"
              ? `${nameOf(flow, from)} and ${nameOf(flow, to)}`
              : `${nameOf(flow, from)} to ${nameOf(flow, to)}`}
          </p>
          <p className="display idp-line">{step.plain}</p>
        </div>
        <div className="idp-controls">
          <button type="button" className="btn btn-paper" onClick={toggle}>
            {playing ? "Pause" : at === last ? "Play again" : "Play"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            aria-disabled={at === 0}
            onClick={() => show(at - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            aria-disabled={at === last}
            onClick={() => show(at + 1)}
          >
            Next
          </button>
        </div>
      </div>
      <div className="idp-script" data-listed={listed}>
        <button
          type="button"
          className="idp-script-toggle"
          aria-expanded={listed}
          onClick={() => setListed(!listed)}
        >
          {listed ? "Hide the exact messages" : `Read the ${flow.steps.length} exact messages`}
        </button>
        <h3 className="idp-script-title">The exact messages</h3>
        <ol>
          {flow.steps.map((s, i) => {
            const [a, b] = partiesOf(s);
            return (
              <li key={`${flow.id}-${i}`}>
                <button
                  type="button"
                  aria-current={i === at ? "step" : undefined}
                  onClick={() => show(i)}
                >
                  <span className="idp-n">{i + 1}</span>
                  <span>
                    <span className="idp-route">
                      {nameOf(flow, a)} {s.type === "note" ? "and" : "to"} {nameOf(flow, b)}
                    </span>
                    <span className="idp-label">{s.label}</span>
                    <span className="idp-plain">{s.plain}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="idp-flow-intro">
        <h3 className="display">{flow.eyebrow}</h3>
        <p>{flow.intro}</p>
      </div>
    </div>
  );
}

export function Conversations() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const last = FLOWS.length - 1;
    const next = active === last ? 0 : active + 1;
    const before = active === 0 ? last : active - 1;
    const target = {
      ArrowRight: next,
      ArrowDown: next,
      ArrowLeft: before,
      ArrowUp: before,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  }

  return (
    <section className="idp-talk on-purple">
      <div className="wrap">
        <div className="idp-talk-top">
          <h2 className="display idp-h2">One model, three connection types</h2>
          <p className="idp-lead">
            Trust is mutual in all three. There is no client/server asymmetry: each side checks the
            other.
          </p>
        </div>
        <div className="idp-flows" role="tablist" aria-label="Connection type">
          {FLOWS.map((flow, i) => (
            <button
              key={flow.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`idp-flow-${flow.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`idp-talk-${flow.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className="display"
            >
              {flow.title}
            </button>
          ))}
        </div>
        {FLOWS.map((flow, i) => (
          <div
            key={flow.id}
            id={`idp-talk-${flow.id}`}
            role="tabpanel"
            aria-labelledby={`idp-flow-${flow.id}`}
            className="idp-panel"
            data-active={i === active}
          >
            <h3 className="display idp-panel-title">{flow.title}</h3>
            <Player flow={flow} active={i === active} />
          </div>
        ))}
        <p className="idp-small idp-talk-note">
          AG-UI connects an app to an AI agent. A2A connects two agents. TRQP is the protocol for
          asking a trust registry a question.
        </p>
      </div>
    </section>
  );
}
