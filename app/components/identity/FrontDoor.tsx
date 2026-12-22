"use client";

import { Keystone } from "../home/kit/Keystone";
import { ProofCard } from "../home/kit/ProofCard";
import { useTimeline } from "../home/kit/use-timeline";

const STONES = 11;
const KEY = 5;
const SPAN = Math.PI / STONES;
const JOINT = 0.012;

const at = (r: number, a: number) =>
  `${(r * Math.cos(a)).toFixed(1)} ${(-r * Math.sin(a)).toFixed(1)}`;

function stone(i: number, inner: number, outer: number) {
  const from = Math.PI - i * SPAN - JOINT;
  const to = Math.PI - (i + 1) * SPAN + JOINT;
  return `M${at(inner, from)}L${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 0 0 ${at(inner, from)}Z`;
}

const BLOCKS = Array.from({ length: STONES }, (_, i) => i).filter((i) => i !== KEY);

const WAYS = ["DIDComm", "MCP", "A2A", "AG-UI", "Website"];

export function FrontDoor() {
  const { ref, step } = useTimeline<HTMLDivElement>([200, 550, 1250], { amount: 0.45 });

  return (
    <section className="idp-door on-paper bg-bg">
      <div className="wrap idp-door-grid">
        <div className="idp-door-copy">
          <h2 className="display idp-h2">A service shows its papers at the door</h2>
          <p className="idp-lead">
            A website, an AI agent or a connected object can be a Verifiable Service: software that
            proves who stands behind it. Anyone can read its papers before saying a word to it.
          </p>
          <dl className="idp-rows">
            <div>
              <dt>Its address</dt>
              <dd>
                The service is known by a DID, a web identifier that anyone can look up, in place of
                an opaque URL. What it publishes there is its DID Document.
              </dd>
            </div>
            <div>
              <dt>Two cards</dt>
              <dd>
                One says which service this is. One says which organisation or person is behind it.
                Each card is a credential, a signed statement anyone can check, published as a
                Linked Verifiable Presentation.
              </dd>
            </div>
            <div>
              <dt>The bells</dt>
              <dd>
                There is always a DIDComm endpoint, where a conversation can start. The service may
                add MCP, A2A, AG-UI, a website or anything else it chooses.
              </dd>
            </div>
            <div>
              <dt>The check</dt>
              <dd>
                Whoever comes to the door checks the full chain of signatures against the public
                registry, up to the root of the ecosystem that set the rules.
              </dd>
            </div>
          </dl>
        </div>
        <div className="idp-door-drawing" ref={ref} data-step={step}>
          <div
            className="idp-gate"
            role="img"
            aria-label="An arched door. Two cards hang in it: one names the service, the other names the company that runs it, Meridian Bank. The address is written below, and there are five bells beside the door, DIDComm first."
          >
            <svg viewBox="-300 -318 600 318" className="idp-gate-arch" aria-hidden>
              {BLOCKS.map((i) => (
                <path key={i} d={stone(i, 214, 298)} />
              ))}
            </svg>
            <Keystone state={step >= 3 ? "verified" : "empty"} />
            <div className="idp-gate-hole" aria-hidden>
              <div className="idp-gate-card" data-card="org">
                <ProofCard
                  name="Meridian Bank"
                  emblem="registry"
                  kind="The company"
                  state={step >= 3 ? "verified" : "claimed"}
                />
              </div>
              <div className="idp-gate-card" data-card="service">
                <ProofCard
                  name="Meridian Bank"
                  emblem="bank"
                  kind="The service"
                  state={step >= 3 ? "verified" : "claimed"}
                />
              </div>
            </div>
            <p className="idp-plate font-mono" aria-hidden>
              did:webvh:Qm…ZE:meridian-bank
              <wbr />
              .verandia.playground
              <wbr />
              .testnet.verana.network
            </p>
            <ul className="idp-bells" aria-hidden>
              {WAYS.map((way, i) => (
                <li key={way} data-always={i === 0}>
                  {way}
                </li>
              ))}
            </ul>
          </div>
          <p className="idp-small">
            Meridian Bank, Aria and the Republic of Verandia are fictional. Everything here runs on
            a public test network.
          </p>
        </div>
      </div>
    </section>
  );
}
