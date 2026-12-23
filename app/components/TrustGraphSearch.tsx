"use client";

import { useEffect, useRef, useState } from "react";
import {
  SERVICE_TYPE_FACET,
  type GraphFacet,
  type GraphSearchResponse,
  type GraphSurface,
} from "../lib/graph";
import { count, serviceTypeName, toEntry } from "./discovery/entry";
import { EntryCard } from "./discovery/EntryCard";
import "./discovery/search.css";

const SURFACES: {
  id: GraphSurface;
  label: string;
  one: string;
  many: string;
  what: string;
  placeholder: string;
}[] = [
  {
    id: "Did",
    label: "Services",
    one: "service",
    many: "services",
    what: "Anything that can show credentials: a website, a chatbot, an AI agent.",
    placeholder: "A name, an operator, a word",
  },
  {
    id: "Ecosystem",
    label: "Ecosystems",
    one: "ecosystem",
    many: "ecosystems",
    what: "A group with its own rules, and its own list of who may do what.",
    placeholder: "A name or an operator",
  },
  {
    id: "CredentialSchema",
    label: "Credential schemas",
    one: "credential schema",
    many: "credential schemas",
    what: "The template of a credential: which facts it states about its holder.",
    placeholder: "A title, a word",
  },
];

const SUGGESTIONS = ["repair", "agent", "passport"];
const PAGE_SIZE = 10;
const UNREACHABLE = "The Trust Graph could not be reached. Try again shortly.";

type Page = Pick<GraphSearchResponse, "totalCount" | "hits" | "cursor">;

export function TrustGraphSearch({
  network,
  appUrl,
  startWith,
  initial,
}: {
  network: string;
  appUrl: string;
  startWith: string;
  initial: GraphSearchResponse | null;
}) {
  const [surface, setSurface] = useState<GraphSurface>("Did");
  const [text, setText] = useState(startWith);
  const [query, setQuery] = useState(startWith);
  const [typeFilter, setTypeFilter] = useState("");
  const [typeFacet, setTypeFacet] = useState<GraphFacet>(
    initial?.facets[SERVICE_TYPE_FACET] ?? []
  );
  const [page, setPage] = useState<Page | null>(initial);
  const [loading, setLoading] = useState(!initial);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [touched, setTouched] = useState(false);
  const [held, setHeld] = useState<number>();
  const seq = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const cards = useRef<HTMLUListElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const wanted = `${surface}|${query}|${typeFilter}`;
  const shown = useRef(initial ? wanted : null);

  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 300);
    return () => clearTimeout(timer);
  }, [text]);

  async function fetchPage(cursor: string | null): Promise<GraphSearchResponse | null> {
    const mine = ++seq.current;
    const params = new URLSearchParams({ surface, q: query });
    if (surface === "Did" && typeFilter) params.set("type", typeFilter);
    if (cursor) params.set("cursor", cursor);
    try {
      const res = await fetch(`/api/graph/search?${params}`);
      const data = await res.json();
      if (mine !== seq.current) return null;
      if (!res.ok) {
        setError(data?.message ?? UNREACHABLE);
        return null;
      }
      setError(null);
      return data as GraphSearchResponse;
    } catch {
      if (mine === seq.current) setError(UNREACHABLE);
      return null;
    }
  }

  useEffect(() => {
    if (shown.current === wanted) {
      seq.current++;
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchPage(null).then((data) => {
      if (cancelled) return;
      setLoading(false);
      if (!data) {
        shown.current = null;
        setPage(null);
        return;
      }
      shown.current = wanted;
      setPage({ totalCount: data.totalCount, hits: data.hits, cursor: data.cursor });
      if (surface === "Did" && !typeFilter) {
        setTypeFacet(data.facets?.[SERVICE_TYPE_FACET] ?? []);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [wanted, attempt]);

  async function loadMore() {
    if (!page?.cursor || loadingMore) return;
    const before = page.hits.length;
    setLoadingMore(true);
    const data = await fetchPage(page.cursor);
    setLoadingMore(false);
    if (!data) return;
    setPage({
      totalCount: data.totalCount,
      hits: [...page.hits, ...data.hits],
      cursor: data.cursor,
    });
    requestAnimationFrame(() =>
      cards.current?.querySelectorAll("summary")[before]?.focus({ preventScroll: true })
    );
  }

  function retry() {
    setError(null);
    setAttempt((n) => n + 1);
  }

  function ask(next: string) {
    setTouched(true);
    setTypeFilter("");
    setText(next);
  }

  function pickSurface(next: GraphSurface) {
    if (next === surface) return;
    setTouched(true);
    setHeld(drawer.current?.offsetHeight);
    setSurface(next);
    setTypeFilter("");
    setPage(null);
    setError(null);
    shown.current = null;
  }

  function pickType(next: string) {
    setTouched(true);
    setTypeFilter(next);
  }

  function onTabKey(event: React.KeyboardEvent, index: number) {
    const last = SURFACES.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    pickSurface(SURFACES[target].id);
    tabs.current[target]?.focus();
  }

  const active = SURFACES.find((s) => s.id === surface)!;
  const hits = page?.hits ?? [];
  const total = page?.totalCount ?? 0;
  const waiting = !page && !error;
  const empty = page !== null && !error && hits.length === 0;
  const facets = surface === "Did" ? typeFacet.slice(0, 10) : [];

  return (
    <div className="disp-find" data-touched={touched}>
      <div className="wrap">
        <div className="disp-ask on-paper">
          <div className="disp-ask-text">
            <h2 className="display h3">Search the Trust Graph</h2>
            <p>
              The Trust Graph is an open index, read live from the public test network. Every
              service in it has shown credentials, the signed cards that say who runs it, and each
              one was checked against the public registry.
            </p>
            <p>Untrusted or expired entries never enter the graph.</p>
          </div>
          <div className="disp-ask-form">
            <div role="tablist" aria-label="What to search" className="disp-kinds">
              {SURFACES.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`disp-kind-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={s.id === surface}
                  aria-controls="disp-results"
                  tabIndex={s.id === surface ? 0 : -1}
                  onClick={() => pickSurface(s.id)}
                  onKeyDown={(event) => onTabKey(event, i)}
                  className="display disp-kind"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="disp-what">{active.what}</p>
            <div className="disp-field">
              <svg viewBox="0 0 32 32" aria-hidden data-busy={loading}>
                <circle cx="13" cy="13" r="10" />
                <path d="M20.5 20.5L30 30" />
              </svg>
              <input
                ref={input}
                type="search"
                value={text}
                onChange={(event) => ask(event.target.value)}
                placeholder={active.placeholder}
                aria-label={`Search ${active.many} in the Trust Graph`}
                autoComplete="off"
                spellCheck={false}
                maxLength={200}
                className="display"
                style={{ outline: "none" }}
              />
            </div>
            <div className="disp-tries">
              <span>Try</span>
              {SUGGESTIONS.map((word) => (
                <button key={word} type="button" className="link" onClick={() => ask(word)}>
                  {word}
                </button>
              ))}
              <span className="whitespace-nowrap">
                or{" "}
                <button
                  type="button"
                  className="link ml-2"
                  onClick={() => {
                    ask("");
                    input.current?.focus({ preventScroll: true });
                  }}
                >
                  show everything
                </button>
              </span>
            </div>
          </div>
        </div>

        <div
          id="disp-results"
          ref={drawer}
          role="tabpanel"
          aria-labelledby={`disp-kind-${surface}`}
          aria-busy={loading}
          className="disp-drawer"
          data-stale={loading && hits.length > 0}
          style={{ minHeight: waiting ? held : undefined }}
        >
          <div className="disp-guides" role="group" aria-label="Filter by category">
            <button
              type="button"
              aria-pressed={typeFilter === ""}
              onClick={() => pickType("")}
              className="disp-guide"
            >
              All {active.many}
            </button>
            {facets.map((facet) => {
              const value = String(facet.value);
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={typeFilter === value}
                  onClick={() => pickType(typeFilter === value ? "" : value)}
                  className="disp-guide"
                >
                  {serviceTypeName(value)} <span>{facet.count}</span>
                </button>
              );
            })}
          </div>

          {error && !page ? (
            <div className="disp-notice on-paper" role="alert">
              <p className="display">No answer from the graph</p>
              <p>{error}</p>
              <button type="button" className="btn btn-ghost" onClick={retry}>
                Try again
              </button>
            </div>
          ) : null}

          {empty ? (
            <div className="disp-notice on-paper">
              <p className="display">Nothing filed here</p>
              <p>
                {query ? (
                  <>
                    No {active.many} match “{query}”
                    {typeFilter ? ` in ${serviceTypeName(typeFilter).toLowerCase()}` : ""} on{" "}
                    {network}. Matching is by whole word: try “agent” rather than “age”.
                  </>
                ) : (
                  <>No {active.many} in the Trust Graph yet.</>
                )}
              </p>
            </div>
          ) : null}

          {waiting ? (
            <ul className="disp-stack" aria-hidden>
              {Array.from({ length: PAGE_SIZE }, (_, i) => (
                <li
                  key={i}
                  className="disp-card disp-blank"
                  style={{ "--f": i / (PAGE_SIZE - 1) } as React.CSSProperties}
                >
                  <span className="disp-arch">
                    <span className="disp-arch-window" />
                  </span>
                  {i === 0 ? <span className="display disp-name">Looking through the cards</span> : null}
                </li>
              ))}
            </ul>
          ) : null}

          {hits.length ? (
            <ul key={shown.current} ref={cards} className="disp-stack">
              {hits.map((hit, i) => (
                <EntryCard
                  key={`${hit.type}:${hit.id}`}
                  entry={toEntry(hit, appUrl)}
                  open={i === 0}
                  style={
                    {
                      "--f": hits.length > 1 ? i / (hits.length - 1) : 1,
                      "--i": i % PAGE_SIZE,
                    } as React.CSSProperties
                  }
                />
              ))}
            </ul>
          ) : null}

          <div className="disp-front">
            <p className="disp-rank">Ranked by earned trust, instead of ad spend or SEO.</p>
            <div className="disp-plate">
              <p className="disp-label on-paper">
                <span className="display">
                  {query || (typeFilter ? serviceTypeName(typeFilter) : `All ${active.many}`)}
                </span>
                <span aria-live="polite">
                  {loading
                    ? "Searching"
                    : error
                      ? "No answer"
                      : `${count(total, active.one, active.many)} found`}
                </span>
              </p>
              <span className="disp-pull" aria-hidden />
            </div>
            <div className="disp-more">
              {page?.cursor ? (
                <button
                  type="button"
                  className="btn btn-paper"
                  onClick={loadMore}
                  aria-disabled={loadingMore}
                >
                  {loadingMore ? "Fetching more" : "Show more"}
                </button>
              ) : null}
              {hits.length ? (
                <p>
                  {error ??
                    (page?.cursor
                      ? `Showing ${hits.length} of ${total.toLocaleString("en-US")}`
                      : "That is all of them.")}
                </p>
              ) : null}
            </div>
          </div>
        </div>
        <noscript>
          <p className="disp-noscript">
            Searching needs JavaScript. These are the first answers for “{startWith}”.
          </p>
        </noscript>
      </div>
    </div>
  );
}
