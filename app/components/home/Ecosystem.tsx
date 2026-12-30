"use client";

import Link from "next/link";
import { useState } from "react";
import { LINKS } from "../../lib/site";
import "./ecosystem.css";
import { Keystone } from "./kit/Keystone";
import { PersonPhoto, type PersonName } from "./kit/PersonPhoto";
import { ProofCard } from "./kit/ProofCard";
import { useTimeline } from "./kit/use-timeline";

type Door = {
  who: PersonName;
  alt: string;
  position?: string;
  title: string;
  line: string;
  keystone?: "seated" | "empty";
};

const DOORS: Door[] = [
  {
    who: "registrar",
    alt: "The registrar of the Civil Registry, one hand on a closed ledger",
    title: "Sets the rules",
    line: "The Civil Registry decides what the national ID says, and gives it out.",
    keystone: "seated",
  },
  {
    who: "aria-phone",
    alt: "Aria holding her phone in both hands",
    title: "Carries the card",
    line: "Aria keeps her ID on her own phone and decides when to show it.",
  },
  {
    who: "bank-hall",
    alt: "A customer shows his phone to a clerk at the counter of Meridian Bank",
    title: "May ask for it",
    line: "Meridian Bank is on the list of who may ask for this ID. Aria says yes and the account opens.",
    keystone: "seated",
  },
  {
    who: "lender",
    alt: "A salesman at QuickCash Loans holds out his hand from behind a closed gate",
    title: "May not ask",
    line: "QuickCash Loans is registered, but it is not on the list for this ID. Aria’s app warns her and stops the request.",
    keystone: "empty",
  },
];

const OFF_LIST = {
  title: "May no longer ask",
  line: "Meridian Bank is off the list of who may ask for this ID. The registry shows the change to every app that checks.",
};

const SCENE = [400, 1100, 2600, 3300, 4200, 4750, 5700];

const point = (radius: number, i: number) => {
  const angle = Math.PI - (i * Math.PI) / 11;
  return `${(159 + radius * Math.cos(angle)).toFixed(1)} ${(159 - radius * Math.sin(angle)).toFixed(1)}`;
};
const JOINTS = Array.from(
  { length: 10 },
  (_, i) => `M${point(159, i + 1)}L${point(199, i + 1)}`
).join("");

const BARS = Array.from({ length: 8 }, (_, i) => 26 + i * 40);
const RAILS = [96, 226, 346];

function ArchRing() {
  return (
    <svg viewBox="-12 -40 342 199" className="eco-ring" aria-hidden>
      <path d="M-40 159a199 199 0 0 1 398 0H318a159 159 0 0 0-318 0Z" fill="#763ef0" />
      <path
        d={`M-40 159a199 199 0 0 1 398 0M0 159a159 159 0 0 1 318 0M-40 159H0M318 159h40${JOINTS}`}
        fill="none"
        stroke="#5a24cc"
        strokeWidth="2"
      />
    </svg>
  );
}

function Gate() {
  return (
    <svg
      viewBox="0 0 318 406"
      preserveAspectRatio="xMidYMax slice"
      className="eco-gate"
      aria-hidden
    >
      {BARS.map((x) => (
        <g key={x}>
          <path d={`M${x - 5}-200h10V390l-5 14-5-14Z`} fill="#1b0836" />
          <path d={`M${x - 3.5}-200V390`} stroke="#5f3a96" strokeWidth="1.5" />
        </g>
      ))}
      {RAILS.map((y) => (
        <g key={y}>
          <path d={`M-20 ${y}h358v11H-20Z`} fill="#1b0836" />
          <path d={`M-20 ${y + 1.5}h358`} stroke="#5f3a96" strokeWidth="1.5" />
          {BARS.map((x) => (
            <circle key={x} cx={x} cy={y + 5.5} r="3" fill="#a98bf6" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Ecosystem() {
  const { ref, step, go } = useTimeline<HTMLDivElement>(SCENE, { amount: 0.8 });
  const [listed, setListed] = useState(true);

  const toggle = () => {
    go(SCENE.length);
    setListed((on) => !on);
  };

  return (
    <section className="eco on-paper bg-bg">
      <div className="wrap eco-head">
        <h2 className="display h2">Run your{"\u00a0"}own ecosystem</h2>
        <p className="max-w-[35rem] text-lg leading-relaxed text-balance text-muted">
          An ecosystem is a group that agrees its own rules: a country and its ID card, a
          university network and its diplomas, a manufacturer and its repairers. Here is
          one, in the fictional Republic of Verandia.
        </p>
      </div>

      <div ref={ref} className="eco-street" data-step={step}>
        <div className="eco-wall" aria-hidden />
        <div className="wrap">
          <div className="eco-stage">
            <ol className="eco-doors" role="list">
              {DOORS.map((door) => {
                const bank = door.who === "bank-hall";
                const { title, line } = bank && !listed ? OFF_LIST : door;
                return (
                  <li
                    key={door.who}
                    className="eco-door"
                    data-who={door.who}
                    data-listed={bank ? listed : undefined}
                  >
                    <div className="eco-arch">
                      <ArchRing />
                      <div className="eco-opening">
                        <PersonPhoto
                          who={door.who}
                          alt={door.alt}
                          position={door.position}
                          sizes="(min-width: 92rem) 340px, (min-width: 48rem) 30vw, 45vw"
                          className="eco-photo"
                        />
                        {bank || door.keystone === "empty" ? <Gate /> : null}
                      </div>
                      {door.keystone ? (
                        <span className="eco-slot" aria-hidden>
                          {door.keystone === "seated" ? (
                            <Keystone state="verified" className="eco-key" />
                          ) : null}
                        </span>
                      ) : null}
                    </div>

                    <div className="eco-text">
                      <div
                        aria-live={bank ? "polite" : undefined}
                        aria-atomic={bank ? true : undefined}
                      >
                        <div key={title} className={bank ? "eco-swap" : undefined}>
                          <h3 className="display eco-title">{title}</h3>
                          <p className="eco-line">{line}</p>
                        </div>
                      </div>
                      {bank ? (
                        <div className="eco-sizer" aria-hidden>
                          <p className="display eco-title">{OFF_LIST.title}</p>
                          <p className="eco-line">{OFF_LIST.line}</p>
                        </div>
                      ) : null}
                    </div>

                    {bank ? (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={listed}
                        aria-label="Meridian Bank may ask for this ID"
                        onClick={toggle}
                        className="eco-switch"
                      >
                        <span className="eco-track" aria-hidden>
                          <Keystone
                            state={listed ? "verified" : "empty"}
                            className="eco-thumb"
                          />
                        </span>
                        <span className="eco-label" aria-hidden>
                          <span>Meridian Bank may ask for this ID</span>
                          <span>Meridian Bank may no longer ask for this ID</span>
                        </span>
                      </button>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <div className="eco-walk" aria-hidden>
              <span className="eco-card">
                <ProofCard
                  name="Citizen ID"
                  emblem="citizen"
                  state={step >= 4 ? "verified" : "claimed"}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap eco-foot">
        <div className="flex flex-wrap gap-x-8 gap-y-1">
          <Link href="/ecosystems" className="link py-2.5">
            How ecosystems work
          </Link>
          <a href={LINKS.verandia} target="_blank" rel="noopener noreferrer" className="link py-2.5">
            Try this on the test network
          </a>
        </div>
        <p className="text-[0.9375rem] text-muted">
          The offices and companies shown are fictional.
        </p>
      </div>
    </section>
  );
}
