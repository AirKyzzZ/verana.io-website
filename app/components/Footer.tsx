import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faLinkedinIn, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import Logo from "./Logo";
import { LINKS, SITE_TAGLINE } from "../lib/site";

const SOCIALS = [
  { label: "Discord", href: LINKS.discord, icon: faDiscord },
  { label: "LinkedIn", href: LINKS.linkedin, icon: faLinkedinIn },
  { label: "X", href: LINKS.x, icon: faXTwitter },
] as const;

const COLUMNS: { title: string; links: { label: string; href: string; ext?: boolean }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Sovereign ecosystems", href: "/ecosystems" },
      { label: "Verifiable identity", href: "/identity" },
      { label: "Discovery", href: "/discovery" },
      { label: "Use cases", href: "/use-cases" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "About", href: "/about" },
      { label: "Roadmap", href: "/about#roadmap" },
      { label: "Integrations", href: "/integrations" },
      { label: "Brand", href: "/brand" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Build on Verana",
    links: [
      { label: "Documentation", href: LINKS.docs, ext: true },
      { label: "Playground", href: LINKS.playground, ext: true },
      { label: "GitHub", href: LINKS.github, ext: true },
      { label: "Verifiable Trust spec", href: LINKS.trustSpec, ext: true },
      { label: "VPR spec", href: LINKS.vprSpec, ext: true },
    ],
  },
  {
    title: "Related",
    links: [
      { label: "Verana Foundation", href: LINKS.foundation, ext: true },
      { label: "Verana Council", href: LINKS.council, ext: true },
      { label: "2060", href: LINKS.company, ext: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-aubergine">
      <div className="wrap py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] [&>:first-child]:col-span-2 lg:[&>:first-child]:col-span-1">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">{SITE_TAGLINE}.</p>
            <div className="-ml-3 mt-3 flex items-center">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
                >
                  <FontAwesomeIcon icon={s.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="mb-2 text-sm font-semibold text-ink">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.ext ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1 text-sm text-muted transition-colors hover:text-ink"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="inline-block py-1 text-sm text-muted transition-colors hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rule pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4">
            <a
              href={LINKS.foundation}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              © {new Date().getFullYear()} Verana Foundation
            </a>
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <Link href="/cookies" className="hover:text-ink">Cookies</Link>
            <span>Content CC BY-SA 4.0 · Code Apache-2.0</span>
          </div>
          <p className="max-w-xl">
            Verana is open, public infrastructure owned by no one. Nothing here is
            an offer, solicitation, or investment advice regarding the VNA token.
          </p>
        </div>
      </div>
    </footer>
  );
}
