import "./kit.css";
import { Emblem, type EmblemName } from "./Emblem";
import { Keystone } from "./Keystone";
import { Seal } from "./Seal";

const WAVES = Array.from({ length: 9 }, (_, i) => {
  const points = Array.from(
    { length: 45 },
    (_, k) => `${k * 6} ${(22 + (5 + i) * Math.sin(k * 0.29 + i * 0.35)).toFixed(1)}`
  );
  return `M${points.join("L")}`;
}).join("");

function keepNumbersWhole(text: string) {
  return text.split(/(\S+-\d\S*)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="k-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function ProofCard({
  name,
  emblem,
  kind,
  message,
  state = "claimed",
  back,
  flipped = false,
  rowOnMobile = false,
  className = "",
  style,
}: {
  name: string;
  emblem: EmblemName;
  kind?: string;
  message?: string;
  state?: "claimed" | "verified";
  back?: { seal: "none" | "unknown" | "real"; title: string; text: string };
  flipped?: boolean;
  rowOnMobile?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const turned = Boolean(back) && flipped;

  return (
    <span
      className={`k-card ${rowOnMobile ? "k-card-row" : ""} ${className}`}
      style={style}
      data-flipped={back ? turned : undefined}
    >
      <span className="k-card-in">
        <span className="k-face k-front" aria-hidden={turned || undefined}>
          <span className="k-window">
            <Emblem name={emblem} />
          </span>
          <Keystone state={state === "verified" ? "verified" : "empty"} />
          <span className="k-card-text">
            <span className="k-card-name">{name}</span>
            {kind ? <span className="k-card-kind">{kind}</span> : null}
            {message ? <span className="k-card-message">{message}</span> : null}
          </span>
          {message ? null : (
            <svg viewBox="0 0 264 44" className="k-waves" aria-hidden>
              <path d={WAVES} fill="none" stroke="currentColor" strokeWidth=".8" />
            </svg>
          )}
        </span>
        {back ? (
          <span className="k-face k-back" aria-hidden={!turned || undefined}>
            <Seal state={back.seal} />
            <span className="k-card-text">
              <span className="k-card-name">{back.title}</span>
              <span className="k-card-note">{keepNumbersWhole(back.text)}</span>
            </span>
          </span>
        ) : null}
      </span>
    </span>
  );
}
