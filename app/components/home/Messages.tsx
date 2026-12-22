"use client";

import { useEffect, useRef, useState } from "react";
import "./messages.css";
import { PersonPhoto } from "./kit/PersonPhoto";
import { ProofCard } from "./kit/ProofCard";
import { useTimeline } from "./kit/use-timeline";

const FRONT = {
  name: "Meridian Bank",
  emblem: "bank",
  kind: "wants to connect",
  message: "Your new account is ready. Reply to open it.",
} as const;

const BACKS = [
  { seal: "none", title: "No seal", text: "Nobody can say who sent this." },
  {
    seal: "unknown",
    title: "Unknown seal",
    text: "Whoever stamped it is not on the list of who may give this card.",
  },
  {
    seal: "real",
    title: "Meridian Bank",
    text: "Republic of Verandia. Company VD-REG-001204. Sealed by someone on the list of who may give this card.",
  },
] as const;

const DELAYS = [0, 3200, 4300, 5400, 6300];
const FIRST_TURN = 2;
const DONE = DELAYS.length;
const TURN_GAP = 900;
const VERDICT = "The third one is your bank. Now you can answer.";

export default function Messages() {
  const { ref, step, go } = useTimeline<HTMLUListElement>(DELAYS, { amount: 0.6 });
  const [turned, setTurned] = useState<boolean[]>(BACKS.map(() => false));
  const [ready, setReady] = useState(false);
  const pending = useRef<number[]>([]);
  const firstCard = useRef<HTMLButtonElement>(null);
  const done = step === DONE;

  const clearPending = () => {
    pending.current.forEach(clearTimeout);
    pending.current = [];
  };

  useEffect(() => {
    if (step < FIRST_TURN) return;
    setTurned((now) => now.map((t, i) => t || i <= step - FIRST_TURN));
  }, [step]);

  useEffect(() => {
    setReady(true);
    return clearPending;
  }, []);

  const turn = (index: number) => {
    if (done) {
      setTurned((now) => now.map((t, i) => (i === index ? !t : t)));
      return;
    }
    clearPending();
    go(1);
    const reveal = (card: number) =>
      setTurned((now) => now.map((t, i) => t || i === card));
    const rest = BACKS.map((_, i) => i).filter((i) => i !== index && !turned[i]);
    reveal(index);
    pending.current = [
      ...rest.map((card, i) => window.setTimeout(() => reveal(card), TURN_GAP * (i + 1))),
      window.setTimeout(() => go(DONE), TURN_GAP * (rest.length + 1)),
    ];
  };

  const turnAllBack = () => {
    clearPending();
    go(1);
    setTurned(BACKS.map(() => false));
    firstCard.current?.focus({ preventScroll: true });
  };

  return (
    <section id="messages" className="msg on-paper bg-bg" data-step={step} data-ready={ready}>
      <PersonPhoto
        who="aria"
        alt="Aria looks up from her phone at a café table"
        sizes="(min-width: 64rem) 50vw, (min-width: 48rem) 60vw, 100vw"
        position="var(--msg-crop)"
        className="msg-photo"
      />
      <div className="msg-body">
        <h2 className="display h2 msg-title">
          Three messages from your bank. Which one is real?
        </h2>
        <p className="msg-lead text-muted">
          Same name, same logo, same words. Anyone can copy those. So your app turns
          each one over and checks who stands behind it.
        </p>
        <ul ref={ref} className="msg-cards">
          {BACKS.map((back, i) => (
            <li
              key={back.seal}
              className="msg-slot"
              data-seal={back.seal}
              style={{ "--i": i } as React.CSSProperties}
            >
              <button
                ref={i === 0 ? firstCard : undefined}
                type="button"
                className="msg-card"
                aria-pressed={turned[i]}
                aria-label={`Message ${i + 1} from Meridian Bank, turn over`}
                aria-describedby={`msg-says-${i}`}
                onClick={() => turn(i)}
              >
                <ProofCard {...FRONT} back={back} flipped={turned[i]} rowOnMobile />
              </button>
              <span id={`msg-says-${i}`} hidden>
                {turned[i] ? `${back.title}. ${back.text}` : FRONT.message}
              </span>
            </li>
          ))}
        </ul>
        <div className="msg-status">
          <div aria-live="polite">
            <p key={done ? "verdict" : "prompt"} className="display msg-line">
              {done ? VERDICT : "Pick the one you would trust."}
            </p>
            <noscript>
              <p className="display msg-line">{VERDICT}</p>
            </noscript>
          </div>
          <button
            type="button"
            className="link msg-back"
            data-shown={done}
            onClick={turnAllBack}
          >
            Turn them back
          </button>
        </div>
        <div className="msg-foot">
          <p>The same check works for a shop, a public office or an AI agent.</p>
          <p className="text-muted">
            Meridian Bank and the Republic of Verandia are fictional. Verana runs on a
            public test network.
          </p>
        </div>
      </div>
    </section>
  );
}
