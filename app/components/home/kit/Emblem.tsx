import "./kit.css";

export type EmblemName =
  | "citizen"
  | "bank"
  | "registry"
  | "network"
  | "ticket"
  | "work"
  | "product"
  | "phone"
  | "lender"
  | "repairer"
  | "agent"
  | "diploma"
  | "meter"
  | "address";

const oval = (cx: number, cy: number, rx: number, ry = rx) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;

export const EMBLEM_PATHS: Record<EmblemName, string> = {
  citizen: `M3 6H21V19H3Z${oval(8.5, 11, 1.8)}M5.5 16c.4-2.4 5.6-2.4 6 0M14.5 10.5h4M14.5 14h3`,
  bank: "M3 9.5L12 4l9 5.5ZM5.5 12v6M9.8 12v6M14.2 12v6M18.5 12v6M3.5 20.5h17",
  registry: "M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2ZM5 18a2 2 0 0 1 2-2h12M8.5 8h7M8.5 11.5h4.5",
  network: `${oval(12, 12, 2.6)}${oval(12, 4.5, 1.7)}${oval(4.8, 18, 1.7)}${oval(19.2, 18, 1.7)}M12 6.2v3.2M9.9 13.6l-3.7 3.1M14.1 13.6l3.7 3.1`,
  ticket: "M3 7h18v3.2a1.8 1.8 0 0 0 0 3.6V17H3v-3.2a1.8 1.8 0 0 0 0-3.6ZM15 7v10",
  work: "M4 8.5h16V19H4ZM9 8.5v-3h6v3M4 13h16",
  product: "M12 3l8 4.5v9L12 21l-8-4.5v-9ZM4 7.5l8 4.5 8-4.5M12 12v9",
  phone: "M7 3h10v18H7ZM10.5 18h3",
  lender: "M13.5 3L6 13.5h5L9.5 21 18 10h-5.5Z",
  repairer: "M20 7.2a5 5 0 0 1-6.7 5.6L7 19.1a1.9 1.9 0 0 1-2.7 0l-.4-.4a1.9 1.9 0 0 1 0-2.7L10.2 9.7A5 5 0 0 1 15.8 3L12.9 5.9l.7 3.5 3.5.7Z",
  agent: "M5 8h14v10H5ZM12 8V4.5M9.5 12v2M14.5 12v2M2.5 12v2.5M21.5 12v2.5",
  diploma: `M12.5 15H4V4h16v11h-1.5M7.5 8h9M7.5 11h4M14 17.6v3.9l1.5-1 1.5 1v-3.9${oval(15.5, 15.5, 2.5)}`,
  meter: `${oval(12, 12, 9)}M12 13l3.5-4.5M6.5 13a5.5 5.5 0 0 1 11 0M9 17h6`,
  address: "M3 5h18v14H3ZM3 9h18M5.5 7h1M8 7h1",
};

export function Emblem({ name, className = "" }: { name: EmblemName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`k-emblem ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={EMBLEM_PATHS[name]} />
    </svg>
  );
}
