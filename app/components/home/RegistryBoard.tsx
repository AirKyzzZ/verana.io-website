"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Emblem, type EmblemName } from "./kit/Emblem";
import { Keystone } from "./kit/Keystone";
import { Seal } from "./kit/Seal";
import { useTimeline } from "./kit/use-timeline";

export type Fact = { label: string; value: string; note?: string };

export type LookupRow = {
  key: string;
  name: string;
  what: string;
  emblem: EmblemName;
  status: "answered" | "unregistered" | "unavailable";
  sentence: string;
  lead?: string;
  seal: "real" | "barred" | "none" | "silent";
  facts: Fact[];
  evaluatedAt: string | null;
  technical: { label: string; value: string }[];
};

const CLIENT_DEADLINE_MS = 20_000;
const SLOW_AFTER_MS = 3_000;
const STRANDS = 9;
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const a = (i * Math.PI) / 30;
  const at = (r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  return `M${at(92)}L${at(100)}`;
}).join("");

function strand(petals: number, inner: number, outer: number) {
  const half = Math.PI / petals;
  const point = (angle: number, r: number, along: number) => {
    const x = Math.cos(angle) * r - Math.sin(angle) * along;
    const y = Math.sin(angle) * r + Math.cos(angle) * along;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  const radius = (i: number) => (i % 2 ? outer : inner);
  const reach = (i: number) => radius(i) * half * 0.3642;
  let d = `M${point(0, inner, 0)}`;
  for (let i = 0; i < petals * 2; i++) {
    const next = i + 1;
    d += `C${point(i * half, radius(i), reach(i))} ${point(next * half, radius(next), -reach(next))} ${point(next * half, radius(next), 0)}`;
  }
  return `${d}Z`;
}

const WAVE = Array.from(
  { length: 12 },
  (_, i) => `${i ? "" : "M0 0"}q30 ${i % 2 ? -34 : 34} 60 0`
).join("");

export function Rosette({
  id,
  petals,
  ticks = false,
  className = "",
}: {
  id: string;
  petals: number;
  ticks?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={`reg-rosette ${className}`}
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <defs>
        <path id={id} d={strand(petals, ticks ? 62 : 69, ticks ? 86 : 99)} />
      </defs>
      {Array.from({ length: STRANDS }, (_, i) => (
        <use key={i} href={`#${id}`} transform={`rotate(${(i * 360) / petals / STRANDS})`} />
      ))}
      {ticks ? <path d={TICKS} className="reg-ticks" /> : null}
    </svg>
  );
}

const SEAL_WORDS: Record<LookupRow["seal"], string> = {
  real: "Seal: check passed.",
  barred: "Closed gate: known to the registry, but refused.",
  none: "Empty seal: nobody has confirmed this.",
  silent: "",
};

const GATE_BARS = [37, 50, 63];
const GATE_RAILS = [43, 63];

function GateMark() {
  return (
    <svg viewBox="0 0 100 100" className="k-seal" fill="#1b0836" aria-hidden>
      <path
        fillRule="evenodd"
        d="M18 85V44a32 32 0 0 1 64 0V85H73V44a23 23 0 0 0-46 0V85Z"
      />
      <path d="M39 3H61L58 23H42Z" />
      {GATE_BARS.map((x) => (
        <path key={x} d={`M${x - 2.8} 20h5.6V78l-2.8 7-2.8-7Z`} />
      ))}
      {GATE_RAILS.map((y) => (
        <path key={y} d={`M22 ${y - 2.8}h56v5.6H22Z`} />
      ))}
      {GATE_RAILS.flatMap((y) =>
        GATE_BARS.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="#c9b4ff" />)
      )}
    </svg>
  );
}

function Waves({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 660 60"
      preserveAspectRatio="none"
      className="reg-waves"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <defs>
        <path id={id} d={WAVE} vectorEffect="non-scaling-stroke" />
      </defs>
      {Array.from({ length: 10 }, (_, i) => (
        <use key={i} href={`#${id}`} transform={`translate(${i * -5} 30) scale(1 ${1 - i * 0.2})`} />
      ))}
    </svg>
  );
}

export function EcosystemSeals({ children }: { children: React.ReactNode }) {
  const { ref, step } = useTimeline<HTMLUListElement>([120], { amount: 0.3 });
  return (
    <ul ref={ref} className="reg-drawer" data-step={step}>
      {children}
    </ul>
  );
}

function PlateFace({ row, state }: { row: LookupRow; state: "empty" | "verified" }) {
  return (
    <>
      <span className="reg-arch">
        <span className="reg-arch-window">
          <Emblem name={row.emblem} />
        </span>
        <Keystone state={state} />
      </span>
      <span className="reg-name display">{row.name}</span>
      <span className="reg-what">{row.what}</span>
    </>
  );
}

const keepNumbersWhole = (note: string) =>
  note.split(/((?:Company )?\S*\d\S*)$/).map((part, i) =>
    i % 2 ? (
      <i key={i} className={part.length < 32 ? "reg-whole" : undefined}>
        {part}
      </i>
    ) : (
      part
    )
  );

const breakable = (value: string) =>
  value.split(/(?<=[:.])/).flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));

export default function RegistryBoard({
  rows: served,
  lookUp,
}: {
  rows: LookupRow[];
  lookUp: (key: string) => Promise<LookupRow | null>;
}) {
  const { ref, step } = useTimeline<HTMLDivElement>([300], { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(true);
  const [wide, setWide] = useState(false);
  const [fresh, setFresh] = useState<Record<string, LookupRow>>({});
  const [pending, setPending] = useState<string | null>(null);
  const [slow, setSlow] = useState(false);
  const [said, setSaid] = useState("");
  const plates = useRef<(HTMLButtonElement | null)[]>([]);
  const heldAt = useRef<{ index: number; top: number } | null>(null);
  const rows = served.map((row) => fresh[row.key] ?? row);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useLayoutEffect(() => {
    const held = heldAt.current;
    heldAt.current = null;
    if (!held) return;
    const top = plates.current[held.index]?.getBoundingClientRect().top;
    if (top !== undefined && Math.abs(top - held.top) > 1)
      window.scrollBy({ top: top - held.top, behavior: "instant" });
  }, [active, open]);

  function select(index: number) {
    ref.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((record) => (record.open = false));
    if (!wide) {
      const top = plates.current[index]?.getBoundingClientRect().top;
      if (top !== undefined) heldAt.current = { index, top };
    }
    setOpen(wide || index !== active || !open);
    setActive(index);
    setSaid("");
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!wide) return;
    const last = rows.length - 1;
    const target = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    plates.current[target]?.focus();
  }

  async function retry(row: LookupRow, index: number) {
    if (pending) return;
    setPending(row.key);
    setSaid("Asking the registry again.");
    const slowTimer = window.setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    let deadline = 0;
    const answer = await Promise.race([
      lookUp(row.key).catch(() => null),
      new Promise<null>((done) => {
        deadline = window.setTimeout(() => done(null), CLIENT_DEADLINE_MS);
      }),
    ]);
    clearTimeout(slowTimer);
    clearTimeout(deadline);
    setSlow(false);
    setPending(null);
    if (!answer || answer.status === "unavailable") {
      setSaid("Still no answer from the registry.");
      return;
    }
    const focused = document.activeElement;
    const retryHadFocus = focused instanceof HTMLElement && focused.classList.contains("reg-retry");
    setFresh((known) => ({ ...known, [row.key]: answer }));
    setSaid(answer.sentence);
    if (retryHadFocus) plates.current[index]?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={ref}
      className="reg-board"
      data-step={step}
      data-open={open}
      style={{ "--active": active } as React.CSSProperties}
    >
      <div
        className="reg-items"
        role={wide ? "tablist" : undefined}
        aria-orientation={wide ? "vertical" : undefined}
        aria-label={wide ? "Who to look up" : undefined}
        aria-owns={wide ? rows.map((r) => `reg-tab-${r.key}`).join(" ") : undefined}
      />
      {rows.map((row, i) => {
        const isActive = i === active;
        const isPending = pending === row.key;
        return (
          <div key={row.key} className="reg-item" data-active={isActive}>
            <button
              ref={(el) => {
                plates.current[i] = el;
              }}
              id={`reg-tab-${row.key}`}
              type="button"
              className="reg-plate"
              style={{ gridRow: i + 2 }}
              role={wide ? "tab" : undefined}
              aria-selected={wide ? isActive : undefined}
              aria-expanded={wide ? undefined : isActive && open}
              aria-controls={`reg-panel-${row.key}`}
              tabIndex={wide && !isActive ? -1 : 0}
              onClick={() => select(i)}
              onKeyDown={onKeyDown}
            >
              <PlateFace row={row} state={isActive && row.seal === "real" ? "verified" : "empty"} />
            </button>
            <div
              id={`reg-panel-${row.key}`}
              className="reg-cert"
              role={wide ? "tabpanel" : undefined}
              aria-labelledby={wide ? `reg-tab-${row.key}` : undefined}
              data-status={row.status}
              data-pending={isPending}
            >
              <div className="reg-head">
                <span className="reg-seal" data-state={row.seal}>
                  <Rosette id={`reg-rose-${row.key}`} petals={15} />
                  <span className="reg-press">
                    {row.seal === "barred" ? (
                      <GateMark />
                    ) : (
                      <Seal state={row.seal === "real" ? "real" : "none"} />
                    )}
                  </span>
                  <span className="sr-only">{SEAL_WORDS[row.seal]}</span>
                </span>
                <div>
                  <p className="reg-sentence display">{row.sentence}</p>
                  {row.lead ? <p className="reg-lead">{row.lead}</p> : null}
                </div>
              </div>
              {row.status === "unavailable" ? (
                <div className="reg-again">
                  <button
                    type="button"
                    className="btn btn-primary reg-retry"
                    aria-disabled={isPending}
                    onClick={() => retry(row, i)}
                  >
                    {isPending ? "Asking the registry" : "Try again"}
                  </button>
                  <p aria-hidden>
                    {isPending && slow ? "Still waiting for an answer." : null}
                    {!isPending && isActive ? said : null}
                  </p>
                </div>
              ) : null}
              {row.facts.length ? (
                <dl className="reg-facts">
                  {row.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>
                        {fact.value}
                        {fact.note ? <span>{keepNumbersWhole(fact.note)}</span> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {row.technical.length ? (
                <div className="reg-foot">
                  {row.evaluatedAt ? (
                    <p>
                      Registry entry last evaluated{" "}
                      <span className="reg-whole">{row.evaluatedAt}</span>
                    </p>
                  ) : null}
                  <details className="reg-tech">
                    <summary>
                      <span className="reg-when-shut">Show the technical record</span>
                      <span className="reg-when-open">Hide the technical record</span>
                    </summary>
                    <dl className="reg-record on-aubergine">
                      {row.technical.map((entry) => (
                        <div key={entry.label}>
                          <dt>{entry.label}</dt>
                          <dd>{breakable(entry.value)}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </div>
              ) : null}
              <Waves id={`reg-wave-${row.key}`} />
            </div>
          </div>
        );
      })}
      <div className="reg-tabs" aria-hidden>
        {rows.map((row) => (
          <div key={row.key} className="reg-plate">
            <PlateFace row={row} state={row.seal === "real" ? "verified" : "empty"} />
          </div>
        ))}
      </div>
      <p className="sr-only" role="status">
        {said}
      </p>
    </div>
  );
}
