"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { EmblemName } from "./kit/Emblem";
import { Keystone } from "./kit/Keystone";
import { ProofCard } from "./kit/ProofCard";
import "./use-cases.css";

type UseCase = {
  name: string;
  line: string;
  card: string;
  emblem: EmblemName;
  image: string;
  alt: string;
  ratio: number;
};

const CASES: UseCase[] = [
  {
    name: "Governments",
    line: "Citizens prove who they are once. Any bank or agency on the list of who may ask for this ID can check it.",
    card: "Citizen ID",
    emblem: "citizen",
    image: "parliament",
    alt: "Colonnade of a parliament building",
    ratio: 4 / 3,
  },
  {
    name: "Industry and education",
    line: "Diplomas, certificates and staff badges that any school or company can check.",
    card: "Diploma",
    emblem: "diploma",
    image: "library",
    alt: "Long reading room of a library under a vaulted ceiling",
    ratio: 16 / 9,
  },
  {
    name: "Connected objects",
    line: "Meters and machines prove they are genuine before they join the network.",
    card: "Meter",
    emblem: "meter",
    image: "pylons",
    alt: "Line of electricity pylons crossing a plain",
    ratio: 4 / 3,
  },
  {
    name: "AI agents",
    line: "Agents prove who runs them and who they act for, before they get access.",
    card: "Agent badge",
    emblem: "agent",
    image: "server-hall",
    alt: "Rows of servers in a vaulted stone hall",
    ratio: 16 / 9,
  },
];

const SIZES = "(min-width: 64rem) 58rem, (min-width: 40rem) 48rem, 34rem";

function Timer() {
  return (
    <span className="cases-timer" aria-hidden>
      <span className="cases-fill" />
    </span>
  );
}

function Controls({
  place,
  playing,
  onToggle,
}: {
  place: "top" | "bottom";
  playing: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="cases-controls" data-place={place}>
      <Link href="/use-cases" className="link cases-link">
        See the use cases
      </Link>
      <button type="button" className="cases-toggle" onClick={onToggle}>
        <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden>
          <path d={playing ? "M2 1h3v10H2ZM7 1h3v10H7Z" : "M2.5 .5L11 6l-8.5 5.5Z"} />
        </svg>
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> the use cases</span>
      </button>
    </div>
  );
}

export default function UseCases() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [awake, setAwake] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onVisibility = () => setAwake(!document.hidden);
    const io = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].intersectionRatio >= 0.4),
      { threshold: [0, 0.4] }
    );
    if (stage.current) io.observe(stage.current);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const pick = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = CASES.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    pick(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section
      className="cases on-paper"
      data-playing={playing}
      data-held={hovered || focused || !inView || !awake}
      onFocus={(event) => setFocused(!event.target.closest(".cases-toggle"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onAnimationEnd={(event) => {
        if (event.animationName === "cases-fill") setActive((i) => (i + 1) % CASES.length);
      }}
    >
      <div className="wrap cases-grid">
        <h2 className="display cases-title">Built for whoever has to be sure</h2>
        <Controls place="top" playing={playing} onToggle={() => setPlaying(!playing)} />
        <div
          ref={stage}
          className="cases-stage"
          onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
        >
          <div className="cases-tabs" role="tablist" aria-label="Use cases" onKeyDown={onKeyDown}>
            {CASES.map((c, i) => (
              <button
                key={c.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`cases-tab-${i}`}
                aria-controls={`cases-panel-${i}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                className="cases-tab"
                data-after={i > active}
                style={{ "--i": i } as React.CSSProperties}
                onClick={() => pick(i)}
              >
                <span className="cases-tab-name">{c.name}</span>
                <Timer />
              </button>
            ))}
          </div>
          <div className="cases-panels">
            {CASES.map((c, i) => (
              <div
                key={c.name}
                className="cases-panel"
                data-case={c.image}
                data-state={i === active ? "on" : i < active ? "past" : "next"}
                data-after={i > active}
                style={{ "--i": i } as React.CSSProperties}
              >
                <picture className="cases-photo">
                  <source
                    type="image/avif"
                    srcSet={`/images/home/${c.image}-640.avif 640w, /images/home/${c.image}-1200.avif 1200w`}
                    sizes={SIZES}
                  />
                  <img
                    src={`/images/home/${c.image}-640.webp`}
                    srcSet={`/images/home/${c.image}-640.webp 640w, /images/home/${c.image}-1200.webp 1200w`}
                    sizes={SIZES}
                    alt={i === active ? c.alt : ""}
                    width={1200}
                    height={1200 / c.ratio}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <Keystone className="cases-crown" />
                <div
                  className="cases-body"
                  role="tabpanel"
                  id={`cases-panel-${i}`}
                  aria-labelledby={`cases-tab-${i}`}
                >
                  <div className="cases-caption">
                    <Timer />
                    <h3 className="display cases-name">{c.name}</h3>
                    <p className="cases-line">{c.line}</p>
                  </div>
                  <ProofCard
                    name={c.card}
                    emblem={c.emblem}
                    kind="Example"
                    state={i === active ? "verified" : "claimed"}
                    className="cases-card"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <Controls place="bottom" playing={playing} onToggle={() => setPlaying(!playing)} />
      </div>
    </section>
  );
}
