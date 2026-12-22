export type Ink = "Purple" | "Aubergine" | "Paper" | "Lilac" | "Green";

export const HEX: Record<Ink, string> = {
  Purple: "#763EF0",
  Aubergine: "#1B0836",
  Paper: "#FBF8FF",
  Lilac: "#C9B4FF",
  Green: "#29C68C",
};

export const GREEN_TEXT = "#0B6B4C";

const channels = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

export const toRgb = (hex: string) => `rgb(${channels(hex).join(", ")})`;

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const mix = (from: string, to: string, share: number) => {
  const end = channels(to);
  return `rgb(${channels(from)
    .map((value, i) => Math.round(value + (end[i] - value) * share))
    .join(", ")})`;
};

export const PHOTO_TONES = [
  ...[0, 0.25, 0.5, 0.75].map((share) => mix(HEX.Aubergine, HEX.Purple, share)),
  ...[0, 0.2, 0.4, 0.6, 0.8, 1].map((share) => mix(HEX.Purple, HEX.Paper, share)),
];
