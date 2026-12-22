import "./kit.css";

const TICKS = Array.from({ length: 48 }, (_, i) => i * 7.5);

export function Seal({
  state,
  className = "",
}: {
  state: "none" | "unknown" | "real";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={`k-seal ${className}`} data-state={state} aria-hidden>
      {state === "none" ? (
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="#a98bf6"
          strokeWidth="1.6"
          strokeDasharray="4.9 3.943"
        />
      ) : null}
      {state === "unknown" ? (
        <g fill="#c9b4ff">
          <path
            className="k-seal-l"
            d="M48 12C30 8 14 20 13 38C6 52 14 66 20 74C30 88 42 86 45 87L52 70L43 54L55 40L46 27Z"
          />
          <path
            className="k-seal-r"
            d="M54 13C70 10 84 22 86 38C93 54 86 68 78 76C68 88 58 86 51 87L58 70L49 54L61 40L52 27Z"
          />
        </g>
      ) : null}
      {state === "real" ? (
        <>
          <g className="k-seal-ticks" stroke="#29c68c" strokeWidth="1.5">
            {TICKS.map((deg) => (
              <path key={deg} d="M50 2V8" transform={`rotate(${deg} 50 50)`} />
            ))}
          </g>
          <circle cx="50" cy="50" r="38" fill="#29c68c" />
          <path d="M33 51l12 12 22-26" fill="none" stroke="#1b0836" strokeWidth="7" />
        </>
      ) : null}
    </svg>
  );
}
