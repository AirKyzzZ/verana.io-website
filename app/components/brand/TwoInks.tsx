"use client";

import { useEffect, useState } from "react";
import { useTimeline } from "../home/kit/use-timeline";
import { PagePhoto } from "../page/PagePhoto";
import { PHOTO_TONES } from "./inks";

const REST = 36;
const WIDTHS = [640, 1280, 1920];

const greySet = (ext: string) =>
  WIDTHS.map((w) => `/images/brand/mason-grey-${w}.${ext} ${w}w`).join(", ");

export function TwoInks() {
  const { ref, step } = useTimeline<HTMLDivElement>([350], { amount: 0.4 });
  const [ready, setReady] = useState(false);
  const [dragged, setDragged] = useState<number | null>(null);

  useEffect(() => setReady(true), []);

  const split = dragged ?? (ready && step === 0 ? 100 : REST);

  return (
    <section className="brp-photo on-paper" aria-labelledby="photo">
      <div className="wrap brp-photo-top">
        <h2 id="photo" className="display h2">
          Photographs in two inks
        </h2>
        <p className="brp-lead">
          Shadows print in aubergine and middle tones in purple. The light is the paper itself.
        </p>
      </div>
      <div
        ref={ref}
        className="brp-press"
        data-held={dragged !== null}
        style={{ "--brp-split": `${split}%` } as React.CSSProperties}
      >
        <picture>
          <source type="image/avif" srcSet={greySet("avif")} sizes="100vw" />
          <img
            src="/images/brand/mason-grey-1280.webp"
            srcSet={greySet("webp")}
            sizes="100vw"
            width={1920}
            height={1080}
            alt="A mason cuts a keystone with a mallet and a chisel"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <PagePhoto name="mason" alt="" sizes="100vw" className="brp-press-ink" />
        <span className="brp-tag" data-side="grey">
          Before
        </span>
        <span className="brp-tag" data-side="ink">
          In two inks
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="How much of the photograph is still grey"
          aria-valuetext={`${split}% grey`}
          onChange={(e) => setDragged(Number(e.target.value))}
        />
        <span className="brp-handle" aria-hidden>
          <svg viewBox="0 0 44 40">
            <path d="M0 0H44L38 40H6Z" fill="#fbf8ff" />
            <path d="M17 13l-6 6 6 6M27 13l6 6-6 6" fill="none" stroke="#1b0836" strokeWidth="2" />
          </svg>
        </span>
      </div>
      <div className="wrap">
        <div className="brp-tones" aria-hidden>
          {PHOTO_TONES.map((tone) => (
            <i key={tone} style={{ background: tone }} />
          ))}
        </div>
        <div className="brp-tone-names">
          <p>Shadow</p>
          <p>Middle tone</p>
          <p>Light</p>
        </div>
        <p className="brp-photo-note">
          No third colour goes on a photograph, with one exception: a keystone turns green when a
          check has passed.
        </p>
      </div>
    </section>
  );
}
