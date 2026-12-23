"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LINKS } from "../../lib/site";
import { useTimeline } from "../home/kit/use-timeline";
import {
  BUILD_HEIGHT,
  BUILD_WIDTH,
  FLOORS,
  MODULES,
  type ModuleId,
  type StackModule,
} from "./stack-data";
import { Kept } from "./Kept";
import "./stack.css";

const WIDE = "(min-width: 64rem)";
const nameOf = (id: ModuleId) => MODULES.find((m) => m.id === id)?.name ?? id;
const floorOf = (id: ModuleId) =>
  FLOORS.findIndex((floor) => floor.modules.some((m) => m.id === id));

function ring([x, y, width]: StackModule["opening"]) {
  const inner = width / 2;
  const outer = inner + 10 + width * 0.05;
  const key = outer + 7;
  const count = width > 300 ? 13 : width > 150 ? 11 : 9;
  const cx = x + inner;
  const cy = y + inner;
  const at = (r: number, angle: number) =>
    `${(cx - r * Math.cos(angle)).toFixed(1)} ${(cy - r * Math.sin(angle)).toFixed(1)}`;
  const joints = Array.from({ length: count + 1 }, (_, i) => {
    const angle = (i * Math.PI) / count;
    return `M${at(inner, angle)}L${at(outer, angle)}`;
  }).join("");
  const from = ((count - 1) / 2) * (Math.PI / count);
  const to = ((count + 1) / 2) * (Math.PI / count);
  return {
    band: `M${at(outer, 0)}A${outer} ${outer} 0 0 1 ${at(outer, Math.PI)}`,
    joints,
    key: `M${at(inner - 3, from)}L${at(key, from)}L${at(key, to)}L${at(inner - 3, to)}Z`,
  };
}

const RINGS = MODULES.map((m) => ({ id: m.id, ...ring(m.opening) }));

function Masonry({ open, uses }: { open: ModuleId; uses: ModuleId[] }) {
  return (
    <svg viewBox={`0 0 ${BUILD_WIDTH} ${BUILD_HEIGHT}`} className="infp-masonry" aria-hidden>
      <defs>
        <pattern id="infp-courses" width="116" height="52" patternUnits="userSpaceOnUse">
          <path
            d="M0 1H116M0 27H116M30 1V27M88 27V53"
            fill="none"
            stroke="#6a30e6"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <path d="M0 56H700V740H0Z" fill="#763ef0" />
      <path d="M700 14H900V740H700Z" fill="#763ef0" />
      <path d="M0 56H700V740H0ZM700 14H900V740H700Z" fill="url(#infp-courses)" />
      <path d="M-10 44H700V58H-10ZM690 0H910V16H690Z" fill="#c9b4ff" />
      <path d="M0 210H700V256H0ZM0 420H700V466H0Z" fill="#5324bd" />
      <path d="M-10 684H910V740H-10Z" fill="#5324bd" />
      <path d="M700 16V684" stroke="#5324bd" strokeWidth="3" />
      {RINGS.map((r) => (
        <g
          key={r.id}
          className="infp-ring"
          data-state={r.id === open ? "open" : uses.includes(r.id) ? "used" : undefined}
        >
          <path d={r.band} fill="none" stroke="#5324bd" strokeWidth="2.5" />
          <path d={r.joints} fill="none" stroke="#5324bd" strokeWidth="2.5" />
          <path d={r.key} className="infp-ring-key" />
        </g>
      ))}
    </svg>
  );
}

function Breakable({ text }: { text: string }) {
  return text.split(/(?<=[./])/).map((part) => (
    <Fragment key={part}>
      {part}
      <wbr />
    </Fragment>
  ));
}

function Detail({ module, tabbed, on }: { module: StackModule; tabbed: boolean; on: boolean }) {
  const [unfolded, setUnfolded] = useState(false);

  return (
    <article
      id={`stack-${module.id}`}
      className="infp-module"
      data-on={on}
      data-unfolded={unfolded}
      role={tabbed ? "tabpanel" : undefined}
      aria-labelledby={tabbed ? `stack-tab-${module.id}` : undefined}
    >
      <h4 className="display infp-module-name">{module.name}</h4>
      <p className="infp-module-plain">{module.plain}</p>
      <button
        type="button"
        className="link infp-module-fold"
        aria-expanded={unfolded}
        aria-controls={`stack-facts-${module.id}`}
        onClick={() => setUnfolded((current) => !current)}
      >
        {unfolded ? "Hide the details" : "Show the details"}
        <span className="sr-only"> of {module.name}</span>
      </button>
      {module.detail ? (
        <p className="infp-module-detail">
          <Kept>{module.detail}</Kept>
        </p>
      ) : null}
      <dl id={`stack-facts-${module.id}`} className="infp-module-facts">
        {module.repo ? (
          <div>
            <dt>Open source</dt>
            <dd>
              <a
                href={`https://github.com/${module.repo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Breakable text={module.repo} />
              </a>
            </dd>
          </div>
        ) : null}
        {module.repoNote ? (
          <div>
            <dt>Code</dt>
            <dd className="infp-module-note">{module.repoNote}</dd>
          </div>
        ) : null}
        {module.hosts.length ? (
          <div>
            <dt>Test network</dt>
            <dd>
              {module.hosts.map((host) => (
                <a key={host} href={`https://${host}`} target="_blank" rel="noopener noreferrer">
                  <Breakable text={host} />
                </a>
              ))}
            </dd>
          </div>
        ) : null}
        {module.uses.length ? (
          <div>
            <dt className="infp-module-uses">Uses</dt>
            <dd className="infp-module-note">{module.uses.map(nameOf).join(", ")}</dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}

export function Stack() {
  const [open, setOpen] = useState<ModuleId>("ledger");
  const [tabbed, setTabbed] = useState(false);
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState(false);
  const { ref, step } = useTimeline<HTMLDivElement>([150], { amount: 0.35 });
  const tabs = useRef(new Map<ModuleId, HTMLAnchorElement>());
  const uses = MODULES.find((m) => m.id === open)?.uses ?? [];

  useEffect(() => {
    setReady(true);
    const query = window.matchMedia(WIDE);
    const sync = () => setTabbed(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const pick = (id: ModuleId) => {
    setOpen(id);
    setPicked(true);
  };

  const move = (event: React.KeyboardEvent, id: ModuleId) => {
    const index = MODULES.findIndex((m) => m.id === id);
    const floor = floorOf(id);
    const along =
      FLOORS[floor].modules.findIndex((m) => m.id === id) / FLOORS[floor].modules.length;
    const climb = (to: number) => {
      const modules = FLOORS[to]?.modules;
      return modules?.[Math.floor(along * modules.length)];
    };
    const targets: Record<string, StackModule | undefined> = {
      ArrowRight: MODULES[(index + 1) % MODULES.length],
      ArrowLeft: MODULES[(index - 1 + MODULES.length) % MODULES.length],
      ArrowDown: climb(floor + 1),
      ArrowUp: climb(floor - 1),
      Home: MODULES[0],
      End: MODULES[MODULES.length - 1],
      " ": MODULES[index],
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const target = targets[event.key];
    if (!target) return;
    pick(target.id);
    tabs.current.get(target.id)?.focus();
  };

  return (
    <section id="stack" className="infp-stack on-aubergine">
      <div className="wrap">
        <div ref={ref} className="infp-stack-body" data-picked={picked}>
          <div className="infp-stack-head">
            <h2 className="display h2">The network underneath</h2>
            <p>
              The ledger is the base. The services that read it stand on top, then the tools to
              search and look around. Behind each opening: what it is, its code, and its address on
              the public test network.
            </p>
          </div>
          <div
            className="infp-build"
            role={tabbed ? "tablist" : undefined}
            aria-label={tabbed ? "Modules of the Verana stack" : undefined}
            data-on={step ? "yes" : ready ? "wait" : undefined}
          >
            <Masonry open={open} uses={uses} />
            {MODULES.map((m) => {
              const [x, y, width, height] = m.opening;
              return (
                <a
                  key={m.id}
                  id={`stack-tab-${m.id}`}
                  ref={(el) => {
                    if (el) tabs.current.set(m.id, el);
                    else tabs.current.delete(m.id);
                  }}
                  href={`#stack-${m.id}`}
                  className="display infp-opening"
                  data-state={m.id === open ? "open" : uses.includes(m.id) ? "used" : undefined}
                  role={tabbed ? "tab" : undefined}
                  aria-selected={tabbed ? m.id === open : undefined}
                  aria-controls={tabbed ? `stack-${m.id}` : undefined}
                  tabIndex={tabbed && m.id !== open ? -1 : undefined}
                  onClick={(event) => {
                    if (!tabbed) return;
                    event.preventDefault();
                    pick(m.id);
                  }}
                  onKeyDown={tabbed ? (event) => move(event, m.id) : undefined}
                  style={
                    {
                      left: `${(x / BUILD_WIDTH) * 100}%`,
                      top: `${(y / BUILD_HEIGHT) * 100}%`,
                      width: `${(width / BUILD_WIDTH) * 100}%`,
                      height: `${(height / BUILD_HEIGHT) * 100}%`,
                      "--w": width,
                    } as React.CSSProperties
                  }
                >
                  {m.name}
                </a>
              );
            })}
            {FLOORS.map((floor, i) => (
              <span key={floor.name} className="infp-slab" data-floor={i} aria-hidden>
                {floor.name}
              </span>
            ))}
          </div>

          <div className="infp-floors">
            {FLOORS.map((floor, i) => (
              <section key={floor.name} className="infp-floor" data-on={floorOf(open) === i}>
                <header className="infp-floor-head">
                  <h3 className="display infp-floor-name">{floor.name}</h3>
                  <p>{floor.intro}</p>
                </header>
                <div className="infp-floor-modules">
                  {floor.modules.map((m) => (
                    <Detail key={m.id} module={m} tabbed={tabbed} on={m.id === open} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="infp-actions infp-stack-foot">
          <Link href="/discovery" className="link infp-link">
            How the modules fit together
          </Link>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link infp-link"
          >
            github.com/verana-labs
          </a>
        </div>
      </div>
    </section>
  );
}
