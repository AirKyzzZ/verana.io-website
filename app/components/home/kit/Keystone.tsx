import "./kit.css";

export function Keystone({
  state = "empty",
  className = "",
}: {
  state?: "empty" | "verified";
  className?: string;
}) {
  return <i aria-hidden className={`k-key ${className}`} data-state={state} />;
}
