import "./ecosystems.css";
import { LINKS } from "../../lib/site";
import type { EmblemName } from "../home/kit/Emblem";
import { ProofCard } from "../home/kit/ProofCard";

type Schema = { name: string; id: string; emblem: EmblemName; body: string };

const PLACES: { role: string; kind: string; cards: Schema[] }[] = [
  {
    role: "The owner or operator behind a service",
    kind: "Owner or operator",
    cards: [
      {
        name: "Organization",
        id: "ECS-Organization",
        emblem: "bank",
        body: "A legal organisation that operates one or more verifiable services.",
      },
      {
        name: "Persona",
        id: "ECS-Persona",
        emblem: "citizen",
        body: "An individual, a human-controlled avatar, that operates one or more verifiable services.",
      },
    ],
  },
  {
    role: "The actor itself",
    kind: "Actor",
    cards: [
      {
        name: "Service",
        id: "ECS-Service",
        emblem: "network",
        body: "A service, an AI agent, a connected object and more: the actor that acts on the network. The service’s controller issues it.",
      },
      {
        name: "Badge",
        id: "ECS-Badge",
        emblem: "work",
        body: "A human actor, usually an employee of the organisation that issued it. A person holds it, a verifiable service issues it, and it carries their identity and attributes.",
      },
    ],
  },
  {
    role: "The software a person connects with",
    kind: "User-agent software",
    cards: [
      {
        name: "User agent",
        id: "ECS-UserAgent",
        emblem: "phone",
        body: "The app, wallet or browser a person operates. Its controller, the software product line, issues it.",
      },
    ],
  },
];

export function Baseline() {
  return (
    <section className="ecop-base on-lilac">
      <div className="wrap">
        <h2 className="display h2 ecop-base-title">Five cards every ecosystem relies on</h2>
        <p className="ecop-prose ecop-base-lead">
          The ECS Ecosystem is the shared identity baseline of Verana. It publishes the Essential
          Credential Schemas (ECS), the small set of credentials that lets the parties of an
          interaction identify and verify each other.
        </p>
        <div className="ecop-table">
          {PLACES.map((place) => (
            <section key={place.role} className="ecop-place">
              <h3 className="display ecop-place-name">{place.role}</h3>
              <ul className="ecop-hand">
                {place.cards.map((card) => (
                  <li key={card.id} className="ecop-schema">
                    <span className="ecop-schema-card" aria-hidden>
                      <ProofCard name={card.name} emblem={card.emblem} kind={place.kind} />
                    </span>
                    <div>
                      <h4 className="ecop-schema-id">{card.id}</h4>
                      <p>{card.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="ecop-base-end">
          <p className="display h3">
            On top of this baseline, each ecosystem defines its own domain credentials: govID,
            diploma, reusable KYC, machine certificate, and more.
          </p>
          <p className="ecop-prose">
            The ECS Ecosystem is governed by the{" "}
            <a href={LINKS.council} target="_blank" rel="noopener noreferrer" className="link">
              Verana Council
            </a>
            , a neutral, non-profit Swiss association that also governs and secures the network.
          </p>
        </div>
      </div>
    </section>
  );
}
