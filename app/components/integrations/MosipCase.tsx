"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProofCard } from "../home/kit/ProofCard";
import { Keystone } from "../home/kit/Keystone";
import { useTimeline } from "../home/kit/use-timeline";
import { stonePath } from "../about/arc";
import "./integrations.css";

const SCENE = [500, 1500, 2700, 3700];

const SERVICES = [
  {
    key: "certify",
    name: "Inji Certify",
    role: "Issues the Resident ID",
    term: "Issuer",
    text: "It gives the Resident ID to the person it describes. The ID is a verifiable credential, a digital card whose origin can be checked.",
    checkedAt: 1,
  },
  {
    key: "verify",
    name: "Inji Verify",
    role: "Checks the Resident ID",
    term: "Verifier",
    text: "It asks for the card and checks it. It can be checked itself in the same way, before anyone shows it anything.",
    checkedAt: 3,
  },
];

const RING = { total: 13, inner: 300, outer: 372, joint: 5 };
const KEY = 6;
const STONES = Array.from({ length: RING.total }, (_, i) =>
  i === KEY ? "" : stonePath(i, RING)
).join("");

function Ring() {
  return (
    <svg viewBox="-372 -400 744 400" className="itp-ring" aria-hidden>
      <path d={STONES} fill="#763ef0" />
    </svg>
  );
}

export function MosipCase() {
  const { ref, step, replay } = useTimeline<HTMLDivElement>(SCENE, { amount: 0.6 });
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const reached = (at: number) => !ready || step >= at;

  return (
    <section className="itp-case on-paper">
      <div className="wrap itp-head">
        <h2 className="display h2 itp-title">A Resident ID, issued and checked with MOSIP</h2>
        <div className="itp-intro">
          <img
            src="/images/mosip-logo.png"
            alt="MOSIP"
            width={1716}
            height={777}
            loading="lazy"
            className="itp-logo"
          />
          <p>
            MOSIP is the open-source platform behind national ID programmes. It integrates with
            Verana through its Inji suite, in a foundational Resident ID pilot on the public test
            network.
          </p>
        </div>
      </div>

      <div ref={ref} className="itp-stage" data-step={step}>
        <p className="itp-lintel">
          <span className="display itp-lintel-name">MOSIP Pilot Authority</span>
          <span>The ecosystem. It sets the rules for this ID.</span>
        </p>
        <div className="wrap itp-arches">
          {SERVICES.map((service) => (
            <article key={service.key} className="itp-arch" data-service={service.key}>
              <Ring />
              <Keystone
                state={reached(service.checkedAt) ? "verified" : "empty"}
                className="itp-key"
              />
              <div className="itp-opening">
                <h3 className="display itp-name">{service.name}</h3>
                <p className="itp-role">
                  {service.role}. <span>{service.term}</span>
                </p>
                <p className="itp-text">{service.text}</p>
              </div>
            </article>
          ))}
          <div className="itp-walk" aria-hidden>
            <ProofCard
              name="Resident ID"
              emblem="citizen"
              kind="Pilot on the test network"
              state={reached(4) ? "verified" : "claimed"}
              className="itp-card"
            />
          </div>
        </div>
        <div className="itp-floor on-aubergine">
          <div className="wrap itp-floor-in">
            <p className="display itp-floor-name">The public registry</p>
            <p className="itp-floor-text">
              Both services stand on it. In the pilot, each one is a Verifiable Service: its DID, a web address
              for identity, is looked up here together with its{" "}
              <span className="itp-term">ECS-Service</span> and{" "}
              <span className="itp-term">ECS-Organization</span> credentials, the cards that say
              what it is and who runs it.
            </p>
            <button type="button" onClick={replay} className="link itp-replay">
              Play it again
            </button>
          </div>
        </div>
      </div>

      <div className="wrap itp-foot">
        <div>
          <p className="display itp-foot-line">
            A green keystone means the lookup passed: the service is identified before the card
            changes hands.
          </p>
          <p className="itp-foot-note">
            This drawing shows how the check works. It does not read the pilot live.
          </p>
        </div>
        <Link href="/identity" className="link itp-foot-link">
          Look up a service yourself
        </Link>
      </div>
    </section>
  );
}
