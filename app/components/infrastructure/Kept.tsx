const WHOLE = /(VS-Agent|vt-flow|self-hosted|SD-JWT VC|on-chain|post-quantum|open-source)/i;

export function Kept({ children }: { children: string }) {
  return children.split(WHOLE).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
