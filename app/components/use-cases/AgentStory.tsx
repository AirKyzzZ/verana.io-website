"use client";

import Link from "next/link";
import { Emblem, type EmblemName } from "../home/kit/Emblem";
import { Keystone } from "../home/kit/Keystone";
import { ProofCard } from "../home/kit/ProofCard";
import { PagePhoto } from "../page/PagePhoto";
import "./agent-story.css";
import { Step } from "./Step";
import { StoryHead } from "./StoryHead";
import { type Shown, useStory } from "./use-story";

const ANSWERS = [
  { who: "Acme’s agent", by: "Acme Corp" },
  { who: "Employee", by: "Acme Corp" },
  { who: "Partner’s agent", by: "Its company" },
];

function Proof({
  name,
  kind,
  emblem,
  on,
  checked = on,
}: {
  name: string;
  kind: string;
  emblem: EmblemName;
  on: Shown;
  checked?: Shown;
}) {
  return (
    <li className="uca-proof" data-on={on}>
      <span className="uca-door" aria-hidden>
        <span>
          <Emblem name={emblem} />
        </span>
        <Keystone state={checked === "wait" ? "empty" : "verified"} />
      </span>
      <span>
        <span className="display uca-proof-name">{name}</span>
        <span className="uca-proof-kind">{kind}</span>
      </span>
    </li>
  );
}

export function AgentStory() {
  const story = useStory(4);
  const { shown } = story;

  return (
    <section id="agents" ref={story.ref} className="uca on-paper bg-bg">
      <div className="wrap uca-grid">
        <StoryHead
          className="uca-head"
          title="Agentic AI"
          today="Today AI agents act at machine speed with no provable identity. Anything can claim to be the support agent of Bank X, and no action is attributable to a responsible party."
          cast="With Acme’s corporate AI agent, Acme’s employees and the agents of partner companies."
        />
        <div className="uca-hall">
          <PagePhoto
            name="server-hall"
            alt="Rows of servers in a vaulted stone hall"
            sizes="(min-width: 64rem) 130vw, 110vw"
            className="uca-photo"
          />
          <span className="uca-card" data-card="acme" data-on={shown(1)}>
            <ProofCard
              name="Acme’s agent"
              emblem="agent"
              kind="Run by Acme Corp"
              className="ucp-card"
              state={shown(3) === "wait" ? "claimed" : "verified"}
            />
          </span>
          <span className="uca-card" data-card="partner" data-on={shown(3)}>
            <ProofCard
              name="Logistics agent"
              emblem="agent"
              kind="Run by a partner"
              className="ucp-card"
              state={shown(3) === "wait" ? "claimed" : "verified"}
            />
          </span>
        </div>
        <ol className="uca-sheet" role="list">
          <li>
            <Step n={1} title="Acme stands behind its agent" story={story}>
              The agent is itself a verifiable service. It holds an ECS-Service credential issued
              by Acme’s organisation service, so anyone can see whose agent it is.
            </Step>
            <ul className="uca-proofs" role="list">
              <Proof name="The agent" kind="ECS-Service" emblem="agent" on={shown(1)} checked={shown(3)} />
            </ul>
          </li>
          <li>
            <Step n={2} title="It checks the employee first" story={story}>
              Before the first message it verifies the employee’s ECS-Badge, and the ECS-UserAgent
              of their wallet, the card that identifies the app itself. Verify first, then
              connect.
            </Step>
            <ul className="uca-proofs" role="list">
              <Proof name="Staff badge" kind="ECS-Badge" emblem="work" on={shown(2)} />
              <Proof name="Wallet app" kind="ECS-UserAgent" emblem="phone" on={shown(2)} />
            </ul>
          </li>
          <li>
            <Step n={3} title="It finds a partner by proof" story={story}>
              The agent needs a logistics partner. It asks the Trust Graph, the search index of
              verified services, for one with the right credentials. It trust-resolves the best
              match, which means checking the whole chain behind it, and opens a verified
              agent-to-agent (A2A) session.
            </Step>
            <ul className="uca-proofs" role="list">
              <Proof name="Logistics agent" kind="A2A session" emblem="agent" on={shown(3)} />
            </ul>
          </li>
          <li>
            <Step n={4} title="Every action leads to someone" story={story}>
              Each action is attributable to a verified identity, over API and over MCP, the
              protocol agents use to call tools. Uncontrolled automation becomes governed,
              auditable autonomy.
            </Step>
            <dl className="uca-answers" data-on={shown(4)}>
              {ANSWERS.map((answer, i) => (
                <div key={answer.who} style={{ "--i": i } as React.CSSProperties}>
                  <dt>{answer.who}</dt>
                  <dd>{answer.by}</dd>
                </div>
              ))}
            </dl>
          </li>
        </ol>
        <p className="ucp-links uca-links">
          <Link href="/identity" className="link">
            The connection flows
          </Link>
          <Link href="/discovery" className="link">
            Agent discovery
          </Link>
        </p>
      </div>
    </section>
  );
}
