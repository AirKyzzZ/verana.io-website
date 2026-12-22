import Link from "next/link";

function arch(x: number, y: number, w: number, h: number) {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
}

const TREE = [
  { x: 190, y: 20, w: 100, h: 104, label: "Ecosystem", root: true },
  { x: 80, y: 190, w: 72, h: 78, label: "Issuer grantor" },
  { x: 328, y: 190, w: 72, h: 78, label: "Verifier grantor" },
  { x: 30, y: 334, w: 52, h: 58, label: "Issuer" },
  { x: 150, y: 334, w: 52, h: 58, label: "Issuer" },
  { x: 278, y: 334, w: 52, h: 58, label: "Verifier" },
  { x: 398, y: 334, w: 52, h: 58, label: "Verifier" },
];
const LINKS = [
  "M240 146V168H116V186",
  "M240 146V168H364V186",
  "M116 290V312H56V330",
  "M116 290V312H176V330",
  "M364 290V312H304V330",
  "M364 290V312H424V330",
];

function TreeArt() {
  return (
    <svg viewBox="0 0 480 424" className="art play" role="img" aria-label="An ecosystem accredits grantors, who accredit issuers and verifiers">
      {LINKS.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="art-line" style={{ "--i": i < 2 ? 1 : 4 } as React.CSSProperties} />
      ))}
      {TREE.map((n, i) => (
        <g key={i} className="art-pop" style={{ "--i": i === 0 ? 0 : i < 3 ? 3 : 6 + (i - 3) * 0.5 } as React.CSSProperties}>
          <path d={arch(n.x, n.y, n.w, n.h)} fill={n.root ? "#763ef0" : "#1b0836"} />
          <text x={n.x + n.w / 2} y={n.y + n.h + 17} textAnchor="middle" className="art-text">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

const WEDGES = Array.from({ length: 9 }, (_, i) => {
  const step = Math.PI / 9;
  const a = Math.PI - i * step - 0.012;
  const b = Math.PI - (i + 1) * step + 0.012;
  const outer = i === 4 ? 176 : 164;
  const at = (r: number, t: number) =>
    `${(240 + r * Math.cos(t)).toFixed(1)} ${(210 - r * Math.sin(t)).toFixed(1)}`;
  return `M${at(98, a)}L${at(outer, a)}L${at(outer, b)}L${at(98, b)}Z`;
});

function KeystoneArt() {
  return (
    <svg viewBox="0 0 480 424" className="art play" role="img" aria-label="An arch held together by a green keystone: verification">
      {[0, 1, 2].map((r) => (
        <g key={r} className="art-pop" style={{ "--i": 2 - r } as React.CSSProperties}>
          <rect x="76" y={213 + r * 58} width="66" height="55" fill="#fbf8ff" />
          <rect x="338" y={213 + r * 58} width="66" height="55" fill="#fbf8ff" />
        </g>
      ))}
      {WEDGES.map((d, i) =>
        i === 4 ? (
          <path key={d} d={d} fill="#29c68c" className="art-key" />
        ) : (
          <path key={d} d={d} fill="#fbf8ff" className="art-pop" style={{ "--i": 3 + Math.min(i, 8 - i) } as React.CSSProperties} />
        )
      )}
      <text x="109" y="412" textAnchor="middle" className="art-text">You</text>
      <text x="371" y="412" textAnchor="middle" className="art-text">The service</text>
    </svg>
  );
}

const MATCHES = new Set([41, 88, 97, 134, 160]);

function FieldArt() {
  return (
    <div className="field play">
      <p className="field-query">
        <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l4 4" />
        </svg>
        <span>Accounting agent of Acme Corp</span>
      </p>
      <svg viewBox="0 0 480 300" className="art" role="img" aria-label="Out of many services, the ones holding matching credentials light up">
        {Array.from({ length: 192 }, (_, i) => {
          const cx = 15 + (i % 16) * 30;
          const cy = 13 + Math.floor(i / 16) * 25;
          return MATCHES.has(i) ? (
            <circle key={i} cx={cx} cy={cy} r="10" className="field-hit" style={{ "--i": [...MATCHES].indexOf(i) } as React.CSSProperties} />
          ) : (
            <circle key={i} cx={cx} cy={cy} r="3.4" className="field-dot" />
          );
        })}
      </svg>
    </div>
  );
}

const PARTS = [
  {
    tone: "on-lilac",
    title: "Run your own ecosystem",
    body: "You decide the credentials, the rules, the participants and the business model. Or join an existing ecosystem as an accredited issuer, verifier or holder.",
    href: "/ecosystems",
    cta: "How ecosystems work",
    art: <TreeArt />,
  },
  {
    tone: "on-purple",
    title: "Verify first, then connect",
    body: "See which organisation or person controls a service before the first message. The service checks who is connecting in the same way.",
    href: "/identity",
    cta: "How identity works",
    art: <KeystoneArt />,
  },
  {
    tone: "on-aubergine",
    title: "Be found by what you prove",
    body: "The Trust Graph indexes services by the credentials they hold. People and AI agents search by proof instead of keywords.",
    href: "/discovery",
    cta: "How discovery works",
    art: <FieldArt />,
  },
];

export default function Parts() {
  return (
    <section className="on-paper bg-bg pt-8 lg:pt-16">
      <div className="wrap pb-12 lg:pb-20">
        <h2 className="display h2 max-w-[18ch]">Three parts hold it all up</h2>
      </div>
      <div className="parts">
        {PARTS.map((p) => (
          <article key={p.href} className={`part ${p.tone}`}>
            <div className="wrap part-grid">
              <div>
                <h3 className="display h2 max-w-[12ch]">{p.title}</h3>
                <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-muted">
                  {p.body}
                </p>
                <Link href={p.href} className="link mt-7 inline-block py-2">
                  {p.cta}
                </Link>
              </div>
              {p.art}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
