"use client";

import Link from "next/link";
import { Emblem, type EmblemName } from "../home/kit/Emblem";
import { Keystone } from "../home/kit/Keystone";
import { PagePhoto } from "../page/PagePhoto";
import "./objects-story.css";
import { Step } from "./Step";
import { StoryHead } from "./StoryHead";
import { useStory } from "./use-story";

const TICKS = Array.from({ length: 11 }, (_, i) => -120 + i * 24);

const METERS = [
  { genuine: true, turn: 38 },
  { genuine: true, turn: -22 },
  { genuine: true, turn: 64 },
  { genuine: false, turn: -120 },
];

const OTHERS: { name: string; emblem: EmblemName }[] = [
  { name: "Firmware service", emblem: "product" },
  { name: "Control system", emblem: "network" },
  { name: "Maintenance tool", emblem: "repairer" },
];

function Case({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 214" className="uco-case" aria-hidden>
      <path d="M2 214V80a78 78 0 0 1 156 0V214Z" className="uco-shell" stroke="#1b0836" strokeWidth="3" />
      {children}
    </svg>
  );
}

export function ObjectsStory() {
  const story = useStory(3);
  const { shown } = story;

  return (
    <section id="objects" ref={story.ref} className="uco on-aubergine">
      <PagePhoto
        name="pylons"
        alt="Line of electricity pylons crossing a plain"
        sizes="(min-width: 64rem) 100vw, 180vw"
        position="22% 74%"
        className="uco-photo"
      />
      <StoryHead
        className="uco-head"
        title="Connected objects"
        today="Today millions of devices log in with a secret baked into them. When one is compromised or spoofed, nothing distinguishes a genuine meter from a fake one."
        cast="With a grid operator, its smart meters and control systems, and the utilities that read them."
      />
      <ul className="uco-meters" role="list" data-cards={shown(1)} data-checked={shown(2)}>
        {METERS.map((meter, i) => (
          <li
            key={i}
            className="uco-object"
            data-genuine={meter.genuine}
            style={{ "--i": i, "--turn": `${meter.turn}deg` } as React.CSSProperties}
          >
            <span className="uco-body">
              <Case>
                <circle cx="80" cy="84" r="52" className="uco-shell" stroke="#1b0836" strokeWidth="3" />
                {TICKS.map((deg) => (
                  <path
                    key={deg}
                    d="M80 39V48"
                    stroke="#1b0836"
                    strokeWidth="2.5"
                    transform={`rotate(${deg} 80 84)`}
                  />
                ))}
                <path d="M80 92V50" stroke="#763ef0" strokeWidth="5" className="uco-needle" />
                <circle cx="80" cy="84" r="7" fill="#1b0836" />
                <path d="M32 156H128V198H32Z" className="uco-slot" stroke="#1b0836" strokeWidth="2.5" />
                {meter.genuine ? (
                  <g className="uco-inserted">
                    <path d="M38 162H122V192H38Z" fill="#ffffff" stroke="#763ef0" strokeWidth="2" />
                    <path d="M45 190V176a8 8 0 0 1 16 0V190Z" fill="#763ef0" />
                    <path d="M70 172H114M70 182H100" stroke="#a98bf6" strokeWidth="3" />
                  </g>
                ) : null}
              </Case>
              {meter.genuine ? (
                <Keystone state={shown(2) === "wait" ? "empty" : "verified"} />
              ) : (
                <i className="uco-gap" aria-hidden />
              )}
            </span>
            <span className="uco-label">
              {meter.genuine ? "Card checked, reading accepted" : "No card, not verified"}
            </span>
          </li>
        ))}
      </ul>
      <ol className="uco-steps" role="list">
        <li>
          <Step n={1} title="Every meter carries a card" story={story}>
            Each meter is a verifiable service, a machine that can prove who runs it. It holds an
            ECS-Service credential issued by the grid operator’s organisation service and anchored
            to the public registry.
          </Step>
        </li>
        <li>
          <Step n={2} title="The utility checks before it reads" story={story}>
            The utility’s collector verifies each meter’s credential chain before it accepts
            readings. Machine identity is checked against the registry. No secret is shared.
          </Step>
        </li>
        <li className="uco-third">
          <ul className="uco-others" role="list" data-checked={shown(3)}>
            {OTHERS.map((other, i) => (
              <li
                key={other.name}
                className="uco-object"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="uco-body">
                  <Case>{null}</Case>
                  <Emblem name={other.emblem} />
                  <Keystone state={shown(3) === "wait" ? "empty" : "verified"} />
                </span>
                <span className="uco-label">{other.name}</span>
              </li>
            ))}
          </ul>
          <div>
            <Step n={3} title="The rest of the grid does the same" story={story}>
              Firmware services, control systems and third-party maintenance tools are verified
              the same way: one mechanism for every machine actor.
            </Step>
            <p className="ucp-links uco-links">
              <Link href="/identity" className="link">
                How services are verified
              </Link>
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
