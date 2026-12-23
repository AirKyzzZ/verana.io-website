"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEMO_SERVICES } from "../../lib/content";
import type { ResolvePayload } from "../../lib/verana";
import type { EmblemName } from "../home/kit/Emblem";
import { ProofCard } from "../home/kit/ProofCard";
import { Seal } from "../home/kit/Seal";
import { useTimeline } from "../home/kit/use-timeline";
import { Rosette } from "../home/RegistryBoard";
import { hostOf, readProof, type CardFacts, type Proof } from "./proof";

const CUSTOM = "custom";
const UNREACHABLE = "The trust resolver could not be reached. Try again shortly.";

const EMBLEMS: Record<string, EmblemName> = {
  "meridian-bank": "bank",
  quickcash: "lender",
  zenith: "repairer",
  vesta: "product",
  "playground-demo": "ticket",
  hologram: "agent",
  unregistered: "address",
};

const CHOICES = DEMO_SERVICES.map(({ key, label }) => {
  const [, name = label, note = ""] = label.match(/^(.*?) \((.*)\)$/) ?? [];
  return { key, label, name, note };
});

type State =
  | { kind: "loading" }
  | { kind: "done"; proof: Proof }
  | { kind: "error"; message: string; invalid?: boolean };

const isPayload = (data: unknown): data is ResolvePayload =>
  typeof data === "object" && data !== null && "found" in data && "did" in data;

const messageOf = (data: unknown) =>
  typeof data === "object" && data !== null && "message" in data && typeof data.message === "string"
    ? data.message
    : UNREACHABLE;

const plainName = (name: string) => name.replace(/\s*\((demo|testnet)\)\s*$/i, "");

const breakable = (value: string) =>
  value.split(/(?<=[:./])/).flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));

function Did({ did, short = false }: { did: string; short?: boolean }) {
  const host = hostOf(did);
  const text = breakable(short && host ? host : did);
  if (!host) return <span className="font-mono">{text}</span>;
  return (
    <a
      href={`https://${host}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="idp-did font-mono"
      aria-label={short ? `${host}, ${did}` : undefined}
    >
      {text}
    </a>
  );
}

const VERDICTS: Record<Proof["verdict"], { word: string; text: string }> = {
  trusted: {
    word: "Trusted",
    text: "Its cards were signed by someone on the list of who may sign them. Trusted means identified. The choice to deal with them stays yours.",
  },
  refused: {
    word: "Untrusted",
    text: "The registry has an entry for this DID, but what it presents does not pass the check.",
  },
  absent: {
    word: "Untrusted",
    text: "This DID is not the DID of any registered corporation, ecosystem, or participant, so nothing it presents can be verified.",
  },
};

function CardRow({
  order,
  question,
  term,
  emblem,
  card,
  trusted,
  missing,
  blank = null,
}: {
  order: number;
  question: string;
  term: string;
  emblem: EmblemName;
  card: CardFacts | null;
  trusted: boolean;
  missing: string;
  blank?: string | null;
}) {
  return (
    <div
      className="idp-proof"
      data-order={order}
      data-state={blank ? "blank" : card && trusted ? "ok" : "none"}
    >
      <div className="idp-proof-card" aria-hidden>
        {card ? (
          <ProofCard
            name={plainName(card.name ?? "Unnamed")}
            emblem={emblem}
            state={trusted ? "verified" : "claimed"}
          />
        ) : (
          <span className="idp-proof-slot" />
        )}
      </div>
      <div className="idp-proof-text">
        <p className="idp-proof-q">
          {question} <span>{card?.schema ?? term}</span>
        </p>
        {card ? (
          <>
            <p className="display idp-proof-name">
              {card.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={card.logo}
                  alt=""
                  width={40}
                  height={40}
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
              ) : null}
              {card.name ?? "Unnamed"}
            </p>
            <dl className="idp-proof-facts">
              {card.details.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
              <div>
                <dt>Signed by</dt>
                <dd>
                  {card.signer.self ? "Itself, " : null}
                  {card.signer.did ? (
                    <Did did={card.signer.did} short />
                  ) : (
                    <span className="font-mono">{card.signer.host}</span>
                  )}
                </dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="idp-proof-missing">{blank ?? missing}</p>
        )}
      </div>
      {card ? (
        <p className="idp-passed" data-refused={!trusted || undefined}>
          {trusted ? (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          ) : null}
          {trusted ? "Check passed" : "Not confirmed"}
        </p>
      ) : null}
    </div>
  );
}

function Technical({
  proof,
  blank,
  open,
  onOpen,
}: {
  proof: Proof | null;
  blank: string | null;
  open: boolean | null;
  onOpen: (open: boolean) => void;
}) {
  const permissions = proof?.permissions ?? [];
  return (
    <details
      className="idp-tech"
      open={open ?? true}
      data-early={open === null}
      onToggle={(e) => onOpen(e.currentTarget.open)}
    >
      <summary>
        <h3 className="display idp-tech-title">The technical record</h3>
        <svg viewBox="0 0 16 16" aria-hidden>
          <path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </summary>
      <div className="idp-tech-in">
        <div className="idp-tech-part">
          <h4>Trust chain</h4>
          {proof?.chain.length ? (
            <ul>
              {proof.chain.map((link) => (
                <li key={`${link.schema}-${link.from}`}>
                  <b>{link.schema}</b> <span className="idp-tech-ids">{link.ids}</span>
                  <span className="idp-tech-line">
                    <span className="idp-tech-role">Issuer</span>
                    {link.from.startsWith("did:") ? (
                      <Did did={link.from} />
                    ) : (
                      <span className="font-mono">{link.from}</span>
                    )}
                  </span>
                </li>
              ))}
              <li className="idp-tech-ids">Presented by the DID above.</li>
            </ul>
          ) : (
            <p>{blank ?? "No verified credential."}</p>
          )}
          {proof?.failed.length ? (
            <>
              <h4>Failed verification</h4>
              <ul>
                {proof.failed.map((f) => (
                  <li key={f.id}>
                    <span className="font-mono">{breakable(f.id)}</span>
                    <span className="idp-tech-ids"> {f.reason}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
        <div className="idp-tech-part">
          <h4>Permissions in the registry</h4>
          {permissions.length ? (
            <ul className="idp-perms">
              {permissions.map((p) => (
                <li key={p.id}>
                  <span>
                    {p.plain}
                    <span className="idp-tech-ids">
                      Schema {p.schema}, ecosystem {p.ecosystem}
                    </span>
                  </span>
                  <span className="font-mono">
                    {p.role}
                    <span className="idp-tech-ids">{p.state}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{blank ?? "None."}</p>
          )}
        </div>
        <div className="idp-tech-part">
          <h4>Linked Verifiable Presentations</h4>
          {proof?.presentations.length ? (
            <ul>
              {proof.presentations.map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="idp-did font-mono"
                    title={url}
                  >
                    {breakable(url.split("/").pop() || url)}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>{blank ?? "None found."}</p>
          )}
        </div>
      </div>
    </details>
  );
}

export function LiveProof({ first, network }: { first: ResolvePayload | null; network: string }) {
  const { ref, step } = useTimeline<HTMLDivElement>([150], { amount: 0.35 });
  const [choice, setChoice] = useState(CHOICES[0].key);
  const [custom, setCustom] = useState("");
  const [run, setRun] = useState(0);
  const [held, setHeld] = useState<number>();
  const [record, setRecord] = useState<boolean | null>(null);
  const [state, setState] = useState<State>(
    first ? { kind: "done", proof: readProof(first) } : { kind: "loading" },
  );
  const request = useRef<AbortController | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touched = useRef(false);
  const lastQuery = useRef(`service=${CHOICES[0].key}`);

  const ask = useCallback(
    async (query: string, quiet = false) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      lastQuery.current = query;
      if (!quiet) {
        setHeld(ref.current?.offsetHeight);
        setState({ kind: "loading" });
      }
      try {
        const res = await fetch(`/api/resolve?${query}`, { signal: controller.signal });
        const data: unknown = await res.json();
        if (controller.signal.aborted) return;
        if (res.ok && isPayload(data)) {
          setState({ kind: "done", proof: readProof(data) });
          if (!quiet) setRun((n) => n + 1);
        } else if (!quiet)
          setState({ kind: "error", message: messageOf(data), invalid: res.status === 400 });
      } catch {
        if (!controller.signal.aborted && !quiet) setState({ kind: "error", message: UNREACHABLE });
      }
    },
    [ref],
  );

  useEffect(() => {
    if (step === 0 || touched.current) return;
    touched.current = true;
    void ask(`service=${CHOICES[0].key}`, first !== null);
  }, [ask, first, step]);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => setRecord(window.matchMedia("(min-width: 64rem)").matches), []);

  function pick(key: string) {
    touched.current = true;
    setChoice(key);
    setCustom("");
    void ask(`service=${encodeURIComponent(key)}`);
  }

  function paste(event: React.FormEvent) {
    event.preventDefault();
    const did = custom.trim();
    touched.current = true;
    if (!did) return pick(choice === CUSTOM ? CHOICES[0].key : choice);
    setChoice(CUSTOM);
    void ask(`did=${encodeURIComponent(did)}`);
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const last = CHOICES.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tabs.current[target]?.focus();
    pick(CHOICES[target].key);
  }

  const proof = state.kind === "done" ? state.proof : null;
  const loading = state.kind === "loading";
  const blank = proof ? null : loading ? "Reading" : "Not read";
  const active = CHOICES.findIndex((c) => c.key === choice);
  const emblem = EMBLEMS[choice] ?? "address";
  const verdict = useMemo(() => {
    if (state.kind === "error")
      return { word: state.invalid ? "Not a DID" : "No answer", text: state.message };
    if (state.kind === "loading")
      return {
        word: "Checking",
        text: "Resolving the DID and verifying its credential chain against the public registry. First-time resolutions can take a few seconds.",
      };
    return VERDICTS[state.proof.verdict];
  }, [state]);
  const subject = proof?.service?.name ?? proof?.operator?.name ?? CHOICES[active]?.name;

  return (
    <section id="resolve" className="idp-live on-aubergine">
      <div className="wrap idp-live-in">
        <div className="idp-live-top">
          <h2 className="display idp-h2">Resolve a real Proof&#8209;of&#8209;Trust</h2>
          <p className="idp-lead">
            Pick a name and watch the check. It verifies the cards of the service, then whoever
            signed them, link by link, against the public registry. The answer is a Proof-of-Trust.
            Every peer sees it before connecting.
          </p>
        </div>
        <div className="idp-select">
          <label htmlFor="idp-choice">Service to check</label>
          <select id="idp-choice" value={choice} onChange={(e) => pick(e.target.value)}>
            {choice === CUSTOM ? <option value={CUSTOM}>The DID you pasted</option> : null}
            {CHOICES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="idp-tabs" role="tablist" aria-label="Service to check">
          {CHOICES.map((c, i) => (
            <button
              key={c.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`idp-tab-${c.key}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="idp-sheet"
              tabIndex={i === Math.max(active, 0) ? 0 : -1}
              onClick={() => pick(c.key)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="display">{c.name}</span>
              <span>{c.note}</span>
            </button>
          ))}
        </div>
        <form className="idp-paste" onSubmit={paste}>
          <label htmlFor="idp-did-field">Or paste any DID</label>
          <div>
            <input
              id="idp-did-field"
              type="text"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="did:web:example.org"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="font-mono"
            />
            <button type="submit" className="btn btn-paper">
              Resolve trust
            </button>
          </div>
        </form>
        <div
          id="idp-sheet"
          ref={ref}
          className="idp-sheet on-paper"
          role="tabpanel"
          aria-label={subject ? `Proof-of-Trust, ${subject}` : "Proof-of-Trust"}
          aria-busy={loading}
          data-step={step}
          data-state={state.kind}
          style={{ minHeight: loading ? held : undefined }}
        >
          <div className="idp-sheet-in" key={run}>
            <div className="idp-verdict">
              <div className="idp-seal" aria-hidden>
                <Rosette id="idp-rose" petals={15} className="idp-rosette" />
                <span className="idp-press">
                  <Seal state={proof?.verdict === "trusted" ? "real" : "none"} />
                </span>
              </div>
              <div className="idp-verdict-text">
                <p className="display idp-verdict-word">{verdict.word}</p>
                <p className="idp-verdict-line">{verdict.text}</p>
                {state.kind === "error" && !state.invalid ? (
                  <button
                    type="button"
                    className="btn btn-primary mt-5"
                    onClick={() => void ask(lastQuery.current)}
                  >
                    Try again
                  </button>
                ) : null}
              </div>
              <dl className="idp-address">
                <div>
                  <dt>DID</dt>
                  <dd>{proof ? <Did did={proof.did} /> : loading ? null : "Not read"}</dd>
                </div>
                <div>
                  <dt>Checked at</dt>
                  <dd>
                    {proof?.block ? (
                      <>
                        Block <span className="font-mono">{proof.block}</span>, {proof.date}
                      </>
                    ) : proof ? (
                      `No entry on ${proof.network}`
                    ) : loading ? null : (
                      "Not read"
                    )}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="idp-proofs">
              <CardRow
                order={1}
                question="Which service this is"
                term="ECS-Service"
                emblem={emblem}
                card={proof?.service ?? null}
                trusted={proof?.verdict === "trusted"}
                missing="No verified ECS-Service credential."
                blank={blank}
              />
              <CardRow
                order={2}
                question="Who runs it"
                term="ECS-Organization or ECS-Persona"
                emblem="registry"
                card={proof?.operator ?? null}
                trusted={proof?.verdict === "trusted"}
                missing="No verified ECS-Organization or ECS-Persona credential."
                blank={blank}
              />
            </div>
            <Technical proof={proof} blank={blank} open={record} onOpen={setRecord} />
          </div>
        </div>
        <p className="sr-only" role="status">
          {run > 0 || state.kind === "error" ? `${subject ?? "Your DID"}: ${verdict.word}` : ""}
        </p>
        <p className="idp-small idp-live-note">
          Live from {network}. The demo companies are fictional, their registry entries are real.
        </p>
      </div>
    </section>
  );
}
