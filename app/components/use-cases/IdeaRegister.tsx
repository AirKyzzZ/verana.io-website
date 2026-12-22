import Link from "next/link";
import "./idea-register.css";

const IDEAS = [
  { name: "Trades certification", cards: "plumbers, electricians, gas fitters" },
  { name: "University ecosystem", cards: "diplomas, transcripts" },
  { name: "Micro-credentials", cards: "course badges, English C1" },
  { name: "Device certification", cards: "device models, safety marks" },
  { name: "AI agent certification", cards: "agent compliance, ISO 42001" },
  { name: "Address certification", cards: "proof of residence, delivery" },
  { name: "Mobile number (SIM)", cards: "telco-certified numbers" },
  { name: "Professional licensing", cards: "doctors, lawyers, architects" },
  { name: "Reusable KYC", cards: "bank-grade identity, reused" },
  { name: "Employee badges", cards: "staff identity, roles" },
  { name: "Age verification", cards: "18+ proofs, nothing more" },
  { name: "Press credentials", cards: "accredited journalists" },
  { name: "Driving and mobility", cards: "driving licences, vehicle titles" },
  { name: "Business registry (KYB)", cards: "company existence, directors" },
  { name: "Supply chain and customs", cards: "certificates of origin, AEO" },
  { name: "Food origin and safety", cards: "organic, protected origin" },
  { name: "Sustainability (ESG)", cards: "carbon footprint, ISO 14001" },
  { name: "Insurance certificates", cards: "liability proofs for contractors" },
  { name: "Ticketing and access", cards: "verified tickets, venue access" },
  { name: "Real estate and tenancy", cards: "tenancy references, titles" },
];

export function IdeaRegister() {
  return (
    <section className="ucr on-aubergine">
      <div className="wrap">
        <div className="ucr-head">
          <h2 className="display ucr-title">Ecosystems anyone can build</h2>
          <p className="ucr-intro">
            Anyone can create an ecosystem on the public registry. You define what the credential
            says, accredit who may issue it and who may ask for it, and set the business model.
            Here are a few of the many, with the credentials each would issue.
          </p>
        </div>
        <ul className="ucr-list" role="list">
          {IDEAS.map((idea) => (
            <li key={idea.name} className="ucr-row">
              <span className="display ucr-name">{idea.name}</span>
              <span className="ucr-cards">{idea.cards}</span>
            </li>
          ))}
        </ul>
        <Link href="/ecosystems" className="ucr-yours">
          <span className="display">And yours</span>
          <span className="ucr-build">
            Build an ecosystem
            <svg viewBox="0 0 48 24" aria-hidden>
              <path d="M0 12H45M35 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span>
        </Link>
        <p className="display ucr-close">
          Whatever you need to trust, a person, an organisation, a service, a device or an AI
          agent, is verified the same way.
        </p>
      </div>
    </section>
  );
}
