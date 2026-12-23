import { LINKS } from "../../lib/site";
import { FoundationLogo } from "../OrgLogos";
import { stonePath } from "./arc";
import "./about.css";

const RINGS = [
  { total: 9, inner: 62, outer: 84, joint: 3 },
  { total: 13, inner: 90, outer: 112, joint: 3 },
  { total: 17, inner: 118, outer: 140, joint: 3 },
];

function TrustPlate() {
  return (
    <svg viewBox="-150 -150 300 210" className="abp-plate" aria-hidden>
      {RINGS.map((ring) =>
        Array.from({ length: ring.total }, (_, i) => (
          <path key={`${ring.inner}-${i}`} d={stonePath(i, ring)} fill="currentColor" />
        ))
      )}
      <path d="M-140 4h22v56h-22ZM-112 4h22v56h-22ZM-84 4h22v56h-22ZM118 4h22v56h-22ZM90 4h22v56H90ZM62 4h22v56H62Z" fill="currentColor" />
    </svg>
  );
}

function RegistryPlate() {
  return (
    <svg viewBox="-150 -150 300 210" className="abp-plate" aria-hidden>
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <path
            key={`${row}-${col}`}
            transform={`translate(${-140 + col * 48} ${-142 + row * 70})`}
            d="M0 60V20a20 20 0 0 1 40 0V60Z"
            fill="currentColor"
          />
        ))
      )}
    </svg>
  );
}

const SPECS = [
  { title: "Verifiable Trust", href: LINKS.trustSpec, plate: <TrustPlate />, tone: "purple" },
  {
    title: "Verifiable Public Registry",
    href: LINKS.vprSpec,
    plate: <RegistryPlate />,
    tone: "aubergine",
  },
];

export function Foundation() {
  return (
    <section className="abp-foundation on-paper">
      <div className="wrap abp-foundation-in">
        <div className="abp-foundation-copy">
          <h2>
            <span className="abp-lockup">
              <FoundationLogo />
            </span>
            <span className="display h2 abp-foundation-title">Keeps the rulebooks open</span>
          </h2>
          <p className="abp-lead">
            The Verana Foundation is the non-profit steward of the commons. It owns and maintains
            the two specifications, the documents that say how a check has to work. It also
            stewards the open-source reference implementations, the code that follows them.
          </p>
          <p className="abp-body">
            The work happens in public working groups, where members advance the specifications and
            the software together. Organisations and individuals take part through membership and
            grants. Everything the Foundation produces stays open: the specs are openly licensed
            and the code is open source.
          </p>
          <a
            href={LINKS.foundation}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary abp-action"
          >
            Visit veranafoundation.org
          </a>
        </div>

        <ul className="abp-books" role="list">
          {SPECS.map((spec) => (
            <li key={spec.title} className="abp-book-slot">
              <a
                href={spec.href}
                target="_blank"
                rel="noopener noreferrer"
                className="abp-book"
                data-tone={spec.tone}
              >
                {spec.plate}
                <span className="display abp-book-title">{spec.title}</span>
                <span className="abp-book-kind">Read the specification</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
