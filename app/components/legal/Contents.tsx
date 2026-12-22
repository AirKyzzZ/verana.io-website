"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

function Links({ items, current }: { items: Item[]; current?: string }) {
  return (
    <ol>
      {items.map(({ id, title }) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={current === id ? "location" : undefined}>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function Contents({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const sections = items.flatMap(({ id }) => document.getElementById(id) ?? []);
    const update = () => {
      const line = window.innerHeight * 0.35;
      const passed = sections.filter((el) => el.getBoundingClientRect().top <= line);
      setCurrent(passed.at(-1)?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <>
      <nav aria-label="On this page" className="lgp-toc">
        <p>On this page</p>
        <Links items={items} current={current} />
      </nav>
      <details className="lgp-fold">
        <summary>On this page</summary>
        <Links items={items} />
      </details>
    </>
  );
}
