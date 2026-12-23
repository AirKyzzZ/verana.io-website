"use client";

import { useEffect, useRef, useState } from "react";
import { Emblem, type EmblemName } from "../home/kit/Emblem";
import { Keystone } from "../home/kit/Keystone";
import type { Entry } from "./entry";

const TRUST_WORDS = {
  trusted: "Trusted",
  expired: "Trust expired",
  untrusted: "Untrusted",
};

const breakable = (value: string) =>
  value
    .split(/(?<=[:.])(?!\/)|(?<=[a-z])(?=[A-Z])/)
    .flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));

function Portrait({ logo, emblem }: { logo: string | null; emblem: EmblemName }) {
  const img = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (img.current?.complete && !img.current.naturalWidth) setFailed(true);
  }, []);

  if (!logo || failed) return <Emblem name={emblem} />;
  return (
    <img
      ref={img}
      src={logo}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function stayInPlace(event: React.MouseEvent<HTMLElement>) {
  const strip = event.currentTarget;
  const top = strip.getBoundingClientRect().top;
  requestAnimationFrame(() =>
    window.scrollBy({ top: strip.getBoundingClientRect().top - top, behavior: "instant" })
  );
}

export function EntryCard({
  entry,
  open,
  style,
}: {
  entry: Entry;
  open: boolean;
  style: React.CSSProperties;
}) {
  return (
    <li className="disp-card" style={style}>
      <details name="disp-entry" open={open}>
        <summary className="disp-strip" onClick={stayInPlace}>
          <span className="disp-arch" aria-hidden>
            <span className="disp-arch-window">
              <Portrait key={entry.logo} logo={entry.logo} emblem={entry.emblem} />
            </span>
            <Keystone state={entry.trust === "trusted" ? "verified" : "empty"} />
          </span>
          <span className="disp-who">
            <span className="display disp-name">{breakable(entry.name)}</span>
            <span className="disp-small">
              {entry.kind}
              {entry.also ? <span className="disp-also">, {entry.also}</span> : null}
              {entry.archived ? ", archived" : ""}
            </span>
          </span>
          {entry.by ? (
            <span className="disp-by">
              <span className="disp-small">{entry.by.label} </span>
              <span className="disp-strong">{entry.by.value}</span>
              {entry.by.place ? (
                <span className="disp-small disp-place" suppressHydrationWarning>
                  {entry.by.place}
                </span>
              ) : null}
            </span>
          ) : null}
          <span className="disp-state">
            {entry.trust ? (
              <span className="disp-trust" data-trust={entry.trust}>
                {entry.trust === "trusted" ? (
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                ) : null}
                {TRUST_WORDS[entry.trust]}
              </span>
            ) : null}
            {entry.observed ? (
              <span className="disp-small">
                <span className="disp-when">Last observed </span>
                {entry.observed}
              </span>
            ) : null}
          </span>
          <svg viewBox="0 0 16 16" className="disp-chevron" aria-hidden>
            <path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </summary>
        <div className="disp-body">
          <div className="disp-lead">
            {entry.lead ? <p>{breakable(entry.lead)}</p> : null}
            {entry.link ? (
              <a href={entry.link.href} target="_blank" rel="noopener noreferrer" className="link">
                {entry.link.text}
              </a>
            ) : null}
          </div>
          <dl className="disp-facts">
            {entry.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd className={fact.mono ? "font-mono" : undefined}>
                  {fact.mono ? breakable(fact.value) : fact.value}
                  {fact.note ? <span suppressHydrationWarning>{fact.note}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </details>
    </li>
  );
}
