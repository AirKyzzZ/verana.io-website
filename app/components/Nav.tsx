"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { LINKS } from "../lib/site";

const NAV = [
  { href: "/ecosystems", label: "Ecosystems" },
  { href: "/identity", label: "Identity" },
  { href: "/discovery", label: "Discovery" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/infrastructure", label: "Build" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 8);
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 8);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header
        className="site-nav"
        data-over={open || atTop}
        data-hidden={hidden && !open}
      >
        <nav
          aria-label="Main"
          className="wrap flex h-full items-center justify-between gap-6"
        >
          <Logo />
          <ul className="hidden items-center gap-8 text-[0.9375rem] font-medium lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={LINKS.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hidden text-[0.9375rem] font-semibold lg:block"
          >
            Read the docs
          </a>
          <button
            ref={burger}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            className="burger -mr-2.5 flex h-11 w-11 flex-col items-center justify-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </nav>
      </header>

      <div id="menu" className="menu on-purple lg:hidden" data-open={open} inert={!open}>
        <ul className="flex flex-col">
          {NAV.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="display block border-b border-rule py-3.5 text-[2.125rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li
            className="mt-8 flex flex-wrap gap-x-8 gap-y-2"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="link py-2">
              Read the docs
            </a>
            <a href={LINKS.playground} target="_blank" rel="noopener noreferrer" className="link py-2">
              Open the Playground
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
