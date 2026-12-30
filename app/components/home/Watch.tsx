"use client";

import { LINKS } from "../../lib/site";
import IntroVideo from "../IntroVideo";
import { ProofCard } from "./kit/ProofCard";
import { useTimeline } from "./kit/use-timeline";
import "./watch.css";

export default function Watch() {
  const { ref, step } = useTimeline<HTMLDivElement>([350, 1150], { amount: 0.6 });

  return (
    <section className="watch on-paper bg-bg">
      <div className="watch-grid wrap">
        <div className="watch-video">
          <IntroVideo />
        </div>
        <div className="watch-text">
          <h2 className="display h2 max-w-[12ch]">Watch it, or try it on your phone</h2>
          <p className="mt-6 max-w-[28rem] text-lg leading-relaxed text-muted">
            In the Playground, a demo office sends a card to the app on your phone and
            you show it to a demo counter. It takes about five minutes, with no account
            and no setup.
          </p>
          <a href={LINKS.playground} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
            Open the Playground
          </a>
        </div>
        <div
          ref={ref}
          className="watch-phone"
          data-step={step}
          role="img"
          aria-label="A phone. A Citizen ID card from a demo office has just arrived on it."
        >
          <div className="watch-screen" aria-hidden>
            <p className="watch-title">Your cards</p>
            <div className="watch-slot">
              <ProofCard
                name="Citizen ID"
                emblem="citizen"
                kind="Republic of Verandia"
                className="watch-card"
              />
            </div>
            <p className="watch-note">Sent by a demo office</p>
          </div>
        </div>
      </div>
    </section>
  );
}
