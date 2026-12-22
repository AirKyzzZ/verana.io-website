"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { LINKS } from "../../lib/site";
import { CouncilLogo } from "../OrgLogos";
import { useTimeline } from "./kit/use-timeline";
import "./owned.css";

const COUNCIL_SEATS = { total: 25, taken: 1 };
const TAKEN_INDEX = 4;
const NEXT_INDEX = 5;

const OUTER = 672;
const INNER = 558;
const JOINT = 10;
const SPAN = Math.PI / COUNCIL_SEATS.total;

type Point = [x: number, y: number];

const at = (radius: number, angle: number): Point => [
  OUTER + radius * Math.cos(angle),
  OUTER - radius * Math.sin(angle),
];

const middle = (index: number) => Math.PI - (index + 0.5) * SPAN;

const edge = (index: number, radius: number, side: 1 | -1) =>
  middle(index) + side * (SPAN / 2 - JOINT / 2 / radius);

const print = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

function nichePath(index: number) {
  const corner = (radius: number, side: 1 | -1) => print(at(radius, edge(index, radius, side)));
  return [
    `M${corner(INNER, 1)}L${corner(OUTER, 1)}`,
    `A${OUTER} ${OUTER} 0 0 1 ${corner(OUTER, -1)}`,
    `L${corner(INNER, -1)}`,
    `A${INNER} ${INNER} 0 0 0 ${corner(INNER, 1)}Z`,
  ].join("");
}

function stonePolygon(index: number) {
  const sides = [1, 0.5, 0, -0.5, -1];
  const arc = (radius: number, order: number[]) =>
    order.map((t) => at(radius, middle(index) + t * (SPAN / 2 - JOINT / 2 / radius)));
  return [...arc(OUTER, sides), ...arc(INNER, [...sides].reverse())]
    .map(([x, y]) => `${((x / OUTER / 2) * 100).toFixed(3)}% ${((y / OUTER) * 100).toFixed(3)}%`)
    .join(",");
}

const NICHES = Array.from({ length: COUNCIL_SEATS.total }, (_, i) => ({
  d: nichePath(i),
  order: Math.min(i, COUNCIL_SEATS.total - 1 - i),
}));

const [seatX, seatY] = at((INNER + OUTER) / 2, middle(TAKEN_INDEX));

const STONE_STYLE = {
  "--own-stone": `polygon(${stonePolygon(TAKEN_INDEX)})`,
  "--own-seat-x": `${((seatX / OUTER / 2) * 100).toFixed(2)}%`,
  "--own-seat-y": `${((seatY / OUTER) * 100).toFixed(2)}%`,
} as CSSProperties;

const FOUNDERS = [
  { name: "2060", file: "2060", width: 92, height: 34 },
  { name: "Mobiera", file: "mobiera", width: 146, height: 30 },
  { name: "Orchestrating Identity", file: "orchestrating-identity", width: 159, height: 34 },
];

function WallPhoto() {
  return (
    <picture>
      <source
        type="image/avif"
        media="(min-width: 64rem)"
        srcSet="/images/home/arch-1920.avif"
      />
      <source type="image/avif" srcSet="/images/home/arch-1280.avif" />
      <img src="/images/home/arch-1280.webp" alt="" width={1920} height={1080} loading="lazy" />
    </picture>
  );
}

function OrgMark({ name, file, width, height }: (typeof FOUNDERS)[number]) {
  return (
    <img src={`/images/logos/${file}.svg`} alt={name} width={width} height={height} loading="lazy" />
  );
}

function Screws() {
  return (
    <span className="own-screws" aria-hidden>
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function Owned() {
  const { ref, step } = useTimeline<HTMLDivElement>([0, 1150], { amount: 0.55 });

  return (
    <section className="own on-aubergine" data-step={step}>
      <div className="own-stage">
        <div className="own-wall" aria-hidden>
          <WallPhoto />
          <WallPhoto />
        </div>
        <div className="own-arch" ref={ref}>
          <svg
            className="own-ring"
            viewBox={`0 0 ${OUTER * 2} ${OUTER}`}
            aria-hidden
          >
            <path
              className="own-opening"
              d={`M120 ${OUTER}A552 552 0 0 1 1224 ${OUTER}V${OUTER * 3}H120Z`}
            />
            {NICHES.map((niche, i) => (
              <path
                key={niche.d}
                d={niche.d}
                className="own-niche"
                data-next={i === NEXT_INDEX || undefined}
                style={{ "--i": niche.order } as CSSProperties}
              />
            ))}
          </svg>
          <div className="own-seated" style={STONE_STYLE} aria-hidden>
            <div className="own-stone">
              <WallPhoto />
            </div>
            <img
              className="own-stone-mark"
              src="/images/logos/2060.svg"
              alt=""
              width={62}
              height={23}
              loading="lazy"
            />
          </div>
          <div className="own-words">
            <h2 className="display own-title">
              <span>Owned </span>
              <span>by no one</span>
            </h2>
            <p className="own-lead">
              The Council that governs the network has {COUNCIL_SEATS.total}&nbsp;seats, all the
              same size. One is taken. {COUNCIL_SEATS.total - COUNCIL_SEATS.taken} are open.
            </p>
          </div>
        </div>

        <div className="own-plaques">
          <article className="own-plaque on-paper">
            <Screws />
            <div className="own-head">
              <h3 className="own-lockup">
                <img
                  src="/images/logos/verana-foundation.svg"
                  alt="Verana Foundation"
                  width={256}
                  height={36}
                  loading="lazy"
                />
              </h3>
              <p className="own-status">Non-profit, in formation.</p>
            </div>
            <p className="display own-role">Keeps the specifications and the open-source code.</p>
            <p className="own-detail">
              Its open working groups are free to join as a contributor.
            </p>
            <div className="own-base">
              <div>
                <p className="own-label">Founded by</p>
                <ul className="own-logos">
                  {FOUNDERS.map((org) => (
                    <li key={org.file}>
                      <OrgMark {...org} />
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={LINKS.workingGroups}
                target="_blank"
                rel="noopener noreferrer"
                className="link own-groups"
              >
                Join a working group
              </a>
            </div>
          </article>

          <article className="own-plaque on-paper">
            <Screws />
            <div className="own-head">
              <h3 className="own-lockup">
                <span className="sr-only">Verana Council</span>
                <span aria-hidden>
                  <CouncilLogo />
                </span>
              </h3>
              <p className="own-status">Swiss association, in formation.</p>
            </div>
            <p className="display own-role">Sets the rules of the network.</p>
            <p className="own-detail">
              One organisation, one vote. Two thirds must agree to change a rule.
            </p>
            <div className="own-base">
              <div>
                <p className="own-label">In the first seat</p>
                <ul className="own-logos">
                  <li>
                    <OrgMark {...FOUNDERS[0]} />
                  </li>
                </ul>
              </div>
              <a
                href={LINKS.councilJoin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary own-apply"
              >
                Apply for a seat
              </a>
            </div>
          </article>
        </div>
      </div>

      <div className="wrap own-close">
        <p className="display own-promise">
          The Council’s draft rules give it no way to reach inside your ecosystem. It stays
          yours.
        </p>
        <Link href="/about" className="link own-more">
          How governance works
        </Link>
        <p className="own-date">Council seats as of December 2026.</p>
      </div>
    </section>
  );
}
