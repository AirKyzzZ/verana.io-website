import Link from "next/link";
import { LINKS } from "../../lib/site";

const WAYS = [
  { name: "GitHub", line: "For issues and code", href: LINKS.github },
  { name: "Documentation", line: "To start building", href: LINKS.docs },
  { name: "Discord", line: "To chat with the community", href: LINKS.discord },
  { name: "Brand page", line: "For the press kit", href: "/brand" },
  { name: "In person", line: "At IIW, GDC, DICE and standards venues" },
];

function Row({ name, line, arrow }: { name: string; line: string; arrow: boolean }) {
  return (
    <>
      <span className="display ctp-way-name">{name}</span>
      <span className="ctp-way-line">{line}</span>
      {arrow ? (
        <svg viewBox="0 0 48 24" className="ctp-way-arrow" aria-hidden>
          <path d="M0 12H45M35 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ) : null}
    </>
  );
}

export function OtherWays() {
  return (
    <section className="ctp-ways on-aubergine" aria-labelledby="other-ways">
      <div className="wrap">
        <h2 id="other-ways" className="display h2">
          Other ways to reach us
        </h2>
        <ul>
          {WAYS.map(({ name, line, href }) => (
            <li key={name}>
              {!href ? (
                <span className="ctp-way">
                  <Row name={name} line={line} arrow={false} />
                </span>
              ) : href.startsWith("/") ? (
                <Link href={href} className="ctp-way">
                  <Row name={name} line={line} arrow />
                </Link>
              ) : (
                <a href={href} target="_blank" rel="noopener noreferrer" className="ctp-way">
                  <Row name={name} line={line} arrow />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
