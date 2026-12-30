import { LINKS } from "../../lib/site";
import { AgentArch } from "./AgentArch";
import { AGENT_JOBS, AGENT_SPEC } from "./agent-data";
import { Kept } from "./Kept";
import "./agent.css";

export function VsAgent() {
  return (
    <section id="build-services" className="infp-agent on-paper bg-bg">
      <div className="wrap">
        <div className="infp-agent-head">
          <div className="infp-agent-copy">
            <h2 className="display infp-agent-title">VS-Agent</h2>
            <p className="display h3 infp-agent-lead">
              What you run to put a Verifiable Service online. One per service.
            </p>
            <p className="infp-agent-text">
              A{" "}
              <a href={LINKS.trustSpec} target="_blank" rel="noopener noreferrer" className="link">
                Verifiable Service
              </a>{" "}
              carries its own credentials, signed cards that say who runs it.{" "}
              <span className="whitespace-nowrap">VS-Agent</span> is an open-source container that
              packs the whole stack of one. It is Verana’s reference business wallet, and it runs
              behind every demo service in the Playground.
            </p>
          </div>
          <div className="infp-agent-build">
            <AgentArch />
            <dl className="infp-jobs">
              {AGENT_JOBS.map((job, i) => (
                <div key={job.name} className="infp-job" data-stone={i}>
                  <dt className="display">{job.name}</dt>
                  <dd>
                    <Kept>{job.text}</Kept>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="infp-door" aria-hidden>
              <span className="display">Your service</span>
            </div>
          </div>
          <div className="infp-agent-links">
            <div className="infp-actions">
              <a href={`${LINKS.playground}/business-wallets`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Try it in the Playground
              </a>
              <a
                href="https://github.com/verana-labs/vs-agent"
                target="_blank"
                rel="noopener noreferrer"
                className="link infp-link"
              >
                Get it on GitHub
              </a>
              <a
                href="https://github.com/verana-labs/verana-spec/blob/main/v4/vs-agent/spec.md"
                target="_blank"
                rel="noopener noreferrer"
                className="link infp-link"
              >
                Read the spec
              </a>
            </div>
            <p className="infp-agent-licence">
              Reference implementation.{" "}
              <span className="whitespace-nowrap">Apache-2.0.</span>{" "}
              <span className="whitespace-nowrap">Self-hosted.</span>
            </p>
          </div>
        </div>

        <div className="infp-spec">
          {AGENT_SPEC.map((entry) => (
            <section key={entry.name} className="infp-spec-entry">
              <h3 className="display infp-spec-name">{entry.name}</h3>
              <p className="infp-spec-plain">
                <Kept>{entry.plain}</Kept>
              </p>
              <dl className="infp-spec-terms">
                {entry.terms.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      <Kept>{value}</Kept>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
