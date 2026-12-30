"use client";

import { LINKS } from "../../lib/site";
import "./closing.css";
import { useTimeline } from "./kit/use-timeline";

const SCENE = [450, 1300];
const SIZES = "(min-width: 64rem) 101vw, (min-width: 48rem) 150vw, 240vw";
const srcSet = (ext: string) =>
  [1280, 1920, 2560].map((w) => `/images/home/bridge-${w}.${ext} ${w}w`).join(", ");

const ROWS = 96;
const GAP = 5;
const DOTS = Array.from({ length: ROWS }, (_, i) => {
  const radius = 3.1 * Math.pow(i / ROWS, 0.8);
  return `<circle cx="${i % 2 ? 7.5 : 2.5}" cy="${(i + 0.5) * GAP}" r="${radius.toFixed(2)}"/>`;
}).join("");
const HALFTONE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GAP * 2} ${ROWS * GAP}" width="${GAP * 2}" height="${ROWS * GAP}" fill="#c9b4ff">${DOTS}</svg>`
)}")`;

function Bridge({ className }: { className?: string }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={SIZES} />
      <img
        src="/images/home/bridge-1280.webp"
        srcSet={srcSet("webp")}
        sizes={SIZES}
        alt=""
        width={2560}
        height={813}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

export default function Closing() {
  const { ref, step } = useTimeline<HTMLDivElement>(SCENE, { amount: 0.6 });

  return (
    <section className="close on-purple">
      <div className="close-dots" style={{ backgroundImage: HALFTONE }} aria-hidden />
      <div className="wrap close-copy">
        <h2 className="display giant close-title">Build on it</h2>
        <p className="close-lead">
          Start today from the docs and the{" "}
          <span className="whitespace-nowrap">open-source</span> code, or ask the community
          on Discord.
        </p>
        <div className="close-actions">
          <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
            Read the docs
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="link py-2.5">
            GitHub
          </a>
          <a href={LINKS.discord} target="_blank" rel="noopener noreferrer" className="link py-2.5">
            Discord
          </a>
        </div>
      </div>
      <div ref={ref} className="close-bridge" data-step={step} aria-hidden>
        <Bridge className="close-span" />
        <div className="close-key">
          <span className="close-shade" />
          <div className="close-stone">
            <Bridge />
            <span className="close-tint" />
            <span className="close-tint close-under" />
          </div>
        </div>
      </div>
    </section>
  );
}
