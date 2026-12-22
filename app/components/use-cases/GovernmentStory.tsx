"use client";

import Link from "next/link";
import { PersonPhoto } from "../home/kit/PersonPhoto";
import { ProofCard } from "../home/kit/ProofCard";
import { Seal } from "../home/kit/Seal";
import { PagePhoto } from "../page/PagePhoto";
import "./government-story.css";
import { Step } from "./Step";
import { StoryHead } from "./StoryHead";
import { type Shown, useStory } from "./use-story";

function Coin({ on, at, label = "Fee" }: { on: Shown; at: string; label?: string }) {
  return (
    <span className="ucg-coin" data-at={at} data-on={on} aria-hidden>
      <span>
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="23" fill="#c9b4ff" stroke="#1b0836" strokeWidth="2" />
          <circle cx="24" cy="24" r="17" fill="none" stroke="#1b0836" strokeWidth="1.5" />
          <path d="M15 17h18l-3 14H18Z" fill="#1b0836" />
        </svg>
        <b>{label}</b>
      </span>
    </span>
  );
}

export function GovernmentStory() {
  const story = useStory(4);
  const { shown, now } = story;

  return (
    <section id="governments" ref={story.ref} className="ucg on-paper bg-bg" data-now={now}>
      <div className="wrap">
        <StoryHead
          className="ucg-head"
          title="Governments"
          today="Today national identity sits in silos. Every bank and agency checks people again from scratch, and the state has no neutral rail to let the private sector rely on its credentials, the digital cards it signs."
          cast="With the Republic of Verandia, its Interior Ministry, its civil registries, banks, telcos and citizens."
        />
        <ol className="ucg-row" role="list">
          <li className="ucg-item" data-who="state" data-now={now === 1 || undefined}>
            <div className="ucg-scene" data-on={shown(1)}>
              <PagePhoto
                name="parliament"
                alt="Colonnade of the parliament of Verandia"
                sizes="(min-width: 64rem) 46vw, 110vw"
                position="50% 40%"
                className="ucg-photo"
              />
              <picture className="ucg-book">
                <source type="image/avif" srcSet="/images/home/rulebook-720.avif" />
                <img
                  src="/images/home/rulebook-720.webp"
                  alt=""
                  width={720}
                  height={961}
                  loading="lazy"
                />
              </picture>
              <Coin at="state" on={shown(3)} />
            </div>
            <Step n={1} title="Verandia writes the rules" story={story}>
              It creates its own GovID ecosystem on the public registry. It publishes its
              governance framework, which is the rulebook, defines the credential schema, which is
              what the card must say, and accredits the participants.
            </Step>
          </li>
          <li className="ucg-item" data-who="registry" data-now={now === 2 || undefined}>
            <div className="ucg-scene" data-on={shown(2)}>
              <PersonPhoto
                who="registrar"
                alt="A registrar at the counter of a civil registry, one hand on a closed ledger"
                sizes="(min-width: 64rem) 28vw, 80vw"
                className="ucg-photo"
              />
              <span className="ucg-card ucp-card">
                <ProofCard
                  name="Citizen ID"
                  emblem="citizen"
                  kind="GovID credential"
                  state={shown(3) === "wait" ? "claimed" : "verified"}
                />
              </span>
              <Coin at="registry" on={shown(3)} />
            </div>
            <Step n={2} title="The registries hand out the card" story={story}>
              The Interior Ministry decides who may issue it. The exact term is issuer grantor. It
              accredits the regional civil registries, they issue GovID credentials to citizens,
              and citizens hold them in their own wallets.
            </Step>
          </li>
          <li className="ucg-item" data-who="bank" data-now={now === 3 || undefined}>
            <div className="ucg-scene" data-on={shown(3)}>
              <PersonPhoto
                who="bank-counter"
                alt="Aria holds out her phone to a clerk at Meridian Bank"
                sizes="(min-width: 64rem) 34vw, 110vw"
                position="50% 40%"
                className="ucg-photo"
              />
              <Coin at="bank" label="Fee paid" on={shown(3)} />
              <span className="ucg-seal">
                <Seal state="real" />
              </span>
            </div>
            <Step n={3} title="Aria opens a bank account in minutes" story={story}>
              Meridian Bank is an accredited verifier: it may ask for this card. It checks the
              GovID against the registry in real time and pays a verification fee. The fee flows
              up the accreditation tree, the chain of who let whom in.
            </Step>
          </li>
          <li className="ucg-base on-aubergine" data-on={shown(4)} data-now={now === 4 || undefined}>
            <Step n={4} title="All of it stands on Verandia’s own ground" story={story}>
              Everything runs on sovereign infrastructure that Verandia hosts in its own
              jurisdiction, with no SaaS and no vendor lock-in. National ID systems based on MOSIP
              plug in directly. The accreditation tree scales to thousands of relying parties
              without bilateral integrations.
            </Step>
            <p className="ucp-links">
              <Link href="/ecosystems" className="link">
                How ecosystems work
              </Link>
              <Link href="/identity" className="link">
                How verification works
              </Link>
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
