"use client";

import Link from "next/link";
import { Keystone } from "../home/kit/Keystone";
import { ProofCard } from "../home/kit/ProofCard";
import { PagePhoto } from "../page/PagePhoto";
import "./sector-story.css";
import { Step } from "./Step";
import { StoryHead } from "./StoryHead";
import { useStory } from "./use-story";

const OUTER = 400;
const INNER = 322;
const TEXT = 349;
const HALF_KEY = 0.13;
const JOINT = 0.012;
const SECTORS = ["Health", "Transport", "Notaries", "Enterprises"];
const SPAN = (Math.PI / 2 - HALF_KEY) / 2;

const at = (radius: number, angle: number) =>
  `${(radius * Math.cos(angle)).toFixed(1)} ${(-radius * Math.sin(angle)).toFixed(1)}`;

const STONES = SECTORS.map((name, i) => {
  const from = Math.PI - i * SPAN - (i > 1 ? 2 * HALF_KEY : 0) - JOINT;
  const to = from - SPAN + 2 * JOINT;
  return {
    name,
    d: `M${at(INNER, from)}L${at(OUTER, from)}A${OUTER} ${OUTER} 0 0 1 ${at(OUTER, to)}L${at(INNER, to)}A${INNER} ${INNER} 0 0 0 ${at(INNER, from)}Z`,
    line: `M${at(TEXT, from)}A${TEXT} ${TEXT} 0 0 1 ${at(TEXT, to)}`,
  };
});

export function SectorStory() {
  const story = useStory(4);
  const { shown } = story;

  return (
    <section id="sectors" ref={story.ref} className="ucs on-purple">
      <div className="wrap ucs-grid">
        <StoryHead
          className="ucs-head"
          title="Sector ecosystems"
          today="Today employee access, partner onboarding and trust between companies rest on accounts, PDFs and claims nobody can verify. An ISO certificate is a logo on a slide."
          cast="With Acme Corp, its employees, its suppliers and certification bodies. The same pattern serves health, transport, notaries and any sector body."
        />
        <ol className="ucs-steps" role="list">
          <li>
            <Step n={1} title="Acme names everything it runs" story={story}>
              Acme registers its Main Organization service. That service then issues an
              ECS-Service credential to each of its services and an ECS-Badge credential to each
              of its employees. ECS are the essential credential schemas, the standard cards.
            </Step>
            <div className="ucs-pair" data-on={shown(1)}>
              <ProofCard
                name="Service"
                emblem="network"
                kind="ECS-Service"
                className="ucp-card"
              />
              <ProofCard
                name="Staff badge"
                emblem="work"
                kind="ECS-Badge"
                className="ucp-card"
              />
            </div>
          </li>
          <li>
            <Step n={2} title="An auditor seals the certificate" story={story}>
              A certification body, accredited by an ISO ecosystem, audits Acme and issues its
              ISO&nbsp;9001 credential. The certificate can now be proven.
            </Step>
            <div className="ucs-iso" data-on={shown(2)}>
              <ProofCard
                name="ISO 9001"
                emblem="diploma"
                kind="Acme Corp"
                className="ucp-card"
                flipped={shown(2) !== "wait"}
                back={{
                  seal: "real",
                  title: "ISO 9001",
                  text: "Acme Corp. Sealed by an accredited certification body.",
                }}
              />
            </div>
          </li>
          <li>
            <Step n={3} title="Acme checks a supplier before it orders" story={story}>
              Its systems verify the supplier’s organisation credential against the registry.
              Trust between the two companies is checked in real time.
            </Step>
            <div className="ucs-supplier" data-on={shown(3)}>
              <ProofCard
                name="Supplier"
                emblem="product"
                kind="Organisation credential"
                className="ucp-card"
                state={shown(3) === "wait" ? "claimed" : "verified"}
              />
            </div>
          </li>
          <li>
            <Step n={4} title="Every sector runs on the same rails" story={story}>
              Health, transport, notaries, enterprises extended to their partners. Join an
              existing sector ecosystem as an issuer or a verifier, which is the fastest path to
              production, or govern your own.
            </Step>
            <p className="ucp-links ucs-links">
              <Link href="/ecosystems" className="link">
                The Acme worked example
              </Link>
              <Link href="/discovery" className="link">
                Discover verified partners
              </Link>
            </p>
            <div className="ucs-arch" data-on={shown(4)}>
              <PagePhoto
                name="library"
                alt="Long reading room of a library under a vaulted ceiling"
                sizes="(min-width: 64rem) 80vw, 170vw"
                className="ucs-photo"
              />
              <svg viewBox="-400 -400 800 400" className="ucs-ring" aria-hidden>
                {STONES.map((stone, i) => (
                  <g key={stone.name} style={{ "--i": i } as React.CSSProperties}>
                    <path d={stone.d} className="ucs-stone" />
                    <path id={`ucs-line-${i}`} d={stone.line} fill="none" />
                    <text className="ucs-word">
                      <textPath href={`#ucs-line-${i}`} startOffset="50%">
                        {stone.name}
                      </textPath>
                    </text>
                  </g>
                ))}
              </svg>
              <Keystone />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
