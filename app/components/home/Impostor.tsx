"use client";

import { useEffect, useRef, useState } from "react";

const AGENTS = [
  { verdict: "No credentials", detail: "Nothing shows who runs this agent." },
  {
    verdict: "Verified: Acme Corp",
    detail: "Issued by an accredited issuer, traced to the ecosystem root.",
    ok: true,
  },
  {
    verdict: "Issuer not accredited",
    detail: "It has a credential, but nobody recognised signed it.",
  },
];

export default function Impostor() {
  const ref = useRef<HTMLDivElement>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        timer = window.setTimeout(() => setChecked(true), 1400);
        io.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.6 }
    );
    io.observe(el.children[0]);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="on-paper bg-bg py-24 lg:py-36">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <h2 className="display h2 max-w-[17ch]">
            Three agents say they work for Acme. One can prove it.
          </h2>
          <button
            type="button"
            onClick={() => setChecked((v) => !v)}
            className="btn btn-primary w-fit min-w-[12.5rem]"
          >
            {checked ? "Hide the results" : "Check credentials"}
          </button>
        </div>

        <div ref={ref} className="impostors" data-checked={checked}>
          {AGENTS.map((a, i) => (
            <article
              key={a.verdict}
              className="impostor"
              data-ok={a.ok}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="impostor-body">
                <span className="impostor-face" aria-hidden />
                <div>
                  <h3 className="text-xl font-semibold">Acme Support</h3>
                  <p className="mt-2 text-muted">
                    “Hi, I look after your Acme account. How can I help?”
                  </p>
                </div>
              </div>
              <p className="impostor-wait" aria-hidden={checked}>Credentials not checked yet</p>
              <div className="impostor-verdict" aria-hidden={!checked}>
                <p className="flex items-center gap-2.5 font-semibold">
                  <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden>
                    <path
                      d={a.ok ? "M3 10.5l4.5 4.5L17 5" : "M4.5 4.5l11 11m0-11l-11 11"}
                      pathLength={1}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                  </svg>
                  {a.verdict}
                </p>
                <p className="mt-1.5 text-sm">{a.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-[38rem] text-lg leading-relaxed text-muted">
          Online, a name and a logo prove nothing. On Verana, a service, a
          person or an AI agent carries credentials you can verify before you
          connect. Acme is a fictional company.
        </p>
      </div>
    </section>
  );
}
