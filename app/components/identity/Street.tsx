"use client";

import type { EmblemName } from "../home/kit/Emblem";
import { Keystone } from "../home/kit/Keystone";
import { PersonPhoto, type PersonName } from "../home/kit/PersonPhoto";
import { ProofCard } from "../home/kit/ProofCard";
import { useTimeline } from "../home/kit/use-timeline";

const ACTORS: { name: string; emblem: EmblemName }[] = [
  { name: "Service", emblem: "bank" },
  { name: "AI agent", emblem: "agent" },
  { name: "Connected object", emblem: "meter" },
];

const PEOPLE: { who: PersonName; position: string }[] = [
  { who: "aria-phone", position: "50% 46%" },
  { who: "bank-hall", position: "41% 50%" },
];

export function Street() {
  const { ref, step } = useTimeline<HTMLDivElement>([250, 900, 1800], { amount: 0.4 });
  const signed = step >= 3 ? "verified" : "claimed";

  return (
    <section className="idp-street on-paper bg-bg">
      <div className="wrap">
        <div className="idp-street-top">
          <h2 className="display idp-h2">Who hands out the cards</h2>
          <p className="idp-lead">
            Two kinds of software meet in every connection. Verifiable Services identify the actor:
            a service, an AI agent, a connected object. Verifiable User Agents identify the app a
            person uses. Both prove who stands behind them before anything else happens.
          </p>
        </div>
      </div>
      <div className="idp-row wrap" ref={ref} data-step={step}>
        <article className="idp-plot" data-plot="one">
          <div className="idp-building" aria-hidden>
            <div className="idp-tower">
              <div className="idp-opening">
                <div className="idp-hang" data-by="council">
                  <ProofCard name="Organisation" emblem="registry" state={signed} />
                </div>
                <div className="idp-hang" data-by="self">
                  <ProofCard name="Service" emblem="bank" state={signed} />
                </div>
              </div>
              <Keystone />
            </div>
          </div>
          <div className="idp-plot-text">
            <h3 className="display idp-plot-title">One organisation, one service</h3>
            <p>
              The organisation and its service share one DID. It holds its organisation card and
              signs its own service card. This suits small deployments.
            </p>
            <p className="idp-term">
              Verifiable Service, pattern 1, combined. Holds ECS-Organization and self-issues
              ECS-Service.
            </p>
          </div>
        </article>
        <article className="idp-plot" data-plot="many">
          <div className="idp-building" aria-hidden>
            <div className="idp-tower">
              <div className="idp-opening">
                <div className="idp-hang" data-by="council">
                  <ProofCard name="Organisation" emblem="registry" state={signed} />
                </div>
              </div>
              <Keystone />
            </div>
            <div className="idp-wing">
              {ACTORS.map((actor, i) => (
                <div
                  key={actor.name}
                  className="idp-bay"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <div className="idp-opening">
                    <div className="idp-hang" data-by="org">
                      <ProofCard name={actor.name} emblem={actor.emblem} state={signed} />
                    </div>
                  </div>
                  <Keystone />
                </div>
              ))}
            </div>
          </div>
          <div className="idp-plot-text">
            <h3 className="display idp-plot-title">One organisation, many services</h3>
            <p>
              The organisation has a service of its own, which holds the organisation card. It signs
              a service card for each thing it operates: a service, an AI agent, a connected object.
              This is the pattern for production.
            </p>
            <p className="idp-term">
              Verifiable Service, pattern 2, delegated. The organisation’s service holds
              ECS-Organization and issues ECS-Service to each Actor.
            </p>
          </div>
        </article>
        <article className="idp-plot" data-plot="app">
          <div className="idp-building" aria-hidden>
            <div className="idp-tower">
              <div className="idp-opening">
                <div className="idp-hang" data-by="council">
                  <ProofCard name="App maker" emblem="work" state={signed} />
                </div>
              </div>
              <Keystone />
            </div>
            <div className="idp-wing">
              {PEOPLE.map((person, i) => (
                <div
                  key={person.who}
                  className="idp-bay"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <div className="idp-opening">
                    <PersonPhoto who={person.who} alt="" sizes="320px" position={person.position} />
                    <div className="idp-hang" data-by="org">
                      <ProofCard name="App" emblem="phone" state={signed} />
                    </div>
                  </div>
                  <Keystone />
                </div>
              ))}
            </div>
          </div>
          <div className="idp-plot-text">
            <h3 className="display idp-plot-title">One app, in many hands</h3>
            <p>
              The maker of an app signs a card for every copy of it. The card proves who controls
              the app, its name and its version. People operate the app.
            </p>
            <p className="idp-term">
              Verifiable User Agent. The software provider issues ECS-UserAgent to every instance.
            </p>
          </div>
        </article>
      </div>
      <p className="wrap idp-small idp-street-note">
        ECS stands for Essential Credential Schemas, the shared identity cards of Verana.
      </p>
    </section>
  );
}
