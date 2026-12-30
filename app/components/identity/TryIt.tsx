import { LINKS } from "../../lib/site";
import { PersonPhoto } from "../home/kit/PersonPhoto";
import { ProofCard } from "../home/kit/ProofCard";

const STEPS = [
  "Connect a wallet, the app that keeps your cards, to a demo issuer.",
  "Receive a credential on your phone.",
  "Present it to a demo verifier, the one who asks to see it.",
];

export function TryIt() {
  return (
    <section className="idp-try on-paper bg-bg">
      <div className="idp-try-photo">
        <PersonPhoto
          who="aria-phone"
          alt="Two hands holding a phone"
          sizes="(min-width: 64rem) 46vw, 100vw"
          position="50% 42%"
        />
        <ProofCard name="Your first card" emblem="citizen" kind="From a demo issuer" />
      </div>
      <div className="idp-try-copy">
        <h2 className="display idp-h2">Do the first one on your own phone</h2>
        <p className="idp-lead">
          The Verana Playground walks you through the first connection for real, live on the
          testnet.
        </p>
        <ol className="idp-try-steps">
          {STEPS.map((step, i) => (
            <li key={step}>
              <span className="display" aria-hidden>
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className="idp-try-links">
          <a href={`${LINKS.playground}/personal-wallets`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open the Playground
          </a>
          <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="link">
            Build on Verana
          </a>
          <a href={LINKS.trustSpec} target="_blank" rel="noopener noreferrer" className="link">
            Verifiable Trust spec
          </a>
        </div>
      </div>
    </section>
  );
}
