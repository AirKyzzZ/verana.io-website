import Link from "next/link";
import "./found.css";

const MATCHES = [
  { dot: 41, name: "Zenith Repairs", place: "Lisbon", show: "flip" },
  { dot: 88, name: "Comet Repairs", place: "Porto", show: "wide" },
  { dot: 97, name: "Nimbus Repairs", place: "Madrid", show: "wide" },
  { dot: 134, name: "Equinox Repairs", place: "Lyon", show: "always" },
  { dot: 160, name: "Solstice Repairs", place: "Turin", show: "always" },
];

const COUNT = 192;
const cx = (i: number) => 10 + (i % 16) * 30;
const cy = (i: number) => 10 + Math.floor(i / 16) * 25;

function Field() {
  return (
    <div className="field play">
      <p className="field-query">
        <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l4 4" />
        </svg>
        <span>Approved Vesta repairers</span>
      </p>
      <div className="field-map">
        <svg viewBox="0 0 470 295" className="field-art" role="img" aria-label="Out of many services, the ones holding a matching card light up">
          <g className="field-dots">
            {Array.from({ length: COUNT }, (_, i) => (
              <circle key={i} cx={cx(i)} cy={cy(i)} r="3.4" />
            ))}
          </g>
          {MATCHES.map((m, i) => (
            <circle key={m.dot} cx={cx(m.dot)} cy={cy(m.dot)} r="10" className="field-hit" style={{ "--i": i } as React.CSSProperties} />
          ))}
        </svg>
        <ul className="field-names" aria-label="Example matches">
          {MATCHES.map((m, i) => (
            <li
              key={m.dot}
              data-show={m.show}
              style={
                {
                  "--i": i,
                  left: `${(cx(m.dot) / 470) * 100}%`,
                  top: `${(cy(m.dot) / 295) * 100}%`,
                } as React.CSSProperties
              }
            >
              <span className="field-name">
                {m.name}, <span className="field-place">{m.place}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Found() {
  return (
    <section className="found on-aubergine">
      <div className="wrap found-grid">
        <div className="found-text">
          <h2 className="display h2 max-w-[12ch]">Be found by what you prove</h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-muted">
            Our search index lists services by the cards they hold. People and
            AI agents search by proof instead of keywords.
          </p>
          <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-muted">
            Vesta, a fictional appliance maker, gives a card to every repairer
            it approves.
          </p>
          <Link href="/discovery" className="link mt-4 inline-block py-2.5">
            How discovery works
          </Link>
        </div>
        <Field />
        <p className="found-result">
          <span className="display found-count">
            {MATCHES.length} of {COUNT}
          </span>{" "}
          services in this example hold the card.
        </p>
      </div>
    </section>
  );
}
