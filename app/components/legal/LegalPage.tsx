import { Children, isValidElement } from "react";
import Link from "next/link";
import "../../home.css";
import "./legal.css";
import { PageTop } from "../page/PageTop";
import { Contents } from "./Contents";

const PAGES = [
  { href: "/privacy", title: "Privacy policy" },
  { href: "/terms", title: "Terms of use" },
  { href: "/cookies", title: "Cookie policy" },
];

type SectionProps = { title: string; children: React.ReactNode };

const toId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function LegalSection({ title, children }: SectionProps) {
  return (
    <section id={toId(title)} className="lgp-section">
      <h2 className="display">{title}</h2>
      {children}
    </section>
  );
}

export function LegalPage({ title, children }: SectionProps) {
  const contents = Children.toArray(children).flatMap((child) =>
    isValidElement<SectionProps>(child) && child.type === LegalSection
      ? [{ id: toId(child.props.title), title: child.props.title }]
      : []
  );

  return (
    <div className="lgp">
      <PageTop title={title} />
      <div className="wrap lgp-in on-paper">
        <aside className="lgp-aside">
          <Contents items={contents} />
          <nav aria-label="Legal pages" className="lgp-others">
            {PAGES.filter((page) => page.title !== title).map((page) => (
              <Link key={page.href} href={page.href} className="link">
                {page.title}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="lgp-body">{children}</article>
      </div>
    </div>
  );
}
