"use client";

import Link from "next/link";
import { useState } from "react";

const CASES = [
  {
    name: "Governments",
    line: "Citizens prove who they are once. Every bank, agency and telco can rely on it.",
    image: "parliament",
    alt: "Colonnade of a parliament building",
  },
  {
    name: "Sectors",
    line: "Diplomas, ISO certificates and staff badges that any partner can verify.",
    image: "station",
    alt: "Iron and glass roof of a railway station",
  },
  {
    name: "Connected objects",
    line: "Meters and machines prove they are genuine before they join the network.",
    image: "pylons",
    alt: "Line of electricity pylons crossing a plain",
  },
  {
    name: "AI agents",
    line: "Agents prove who operates them and who they act for, before they get access.",
    image: "junction",
    alt: "Railway tracks branching at a junction",
  },
];

function Print({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`/images/home/${name}-640.avif 640w, /images/home/${name}-1200.avif 1200w`}
        sizes={sizes}
      />
      <img
        src={`/images/home/${name}-640.webp`}
        alt={alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

export default function UseCases() {
  const [active, setActive] = useState(0);

  return (
    <section className="on-paper bg-bg py-24 lg:py-36">
      <div className="wrap">
        <h2 className="display h2 max-w-[16ch]">Built for whoever has to be sure</h2>
        <div className="cases">
          <ul>
            {CASES.map((c, i) => (
              <li key={c.name} data-active={i === active}>
                <div className="lg:hidden">
                  <Print name={c.image} alt={c.alt} sizes="100vw" />
                </div>
                <Link
                  href="/use-cases"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <h3 className="display h3">{c.name}</h3>
                  <p className="mt-3 max-w-[27rem] text-lg leading-relaxed text-muted">
                    {c.line}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="cases-stage" aria-hidden>
            {CASES.map((c, i) => (
              <div key={c.name} data-state={i === active ? "on" : i < active ? "past" : "next"}>
                <Print name={c.image} alt="" sizes="50vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
