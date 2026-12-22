"use client";

import { useEffect, useRef, useState } from "react";
import { EMBLEM_PATHS } from "./kit/Emblem";
import { drawCard, drawPhone } from "./kit/draw";
import "./tunnel.css";

type Wall = {
  near: HTMLCanvasElement;
  far: HTMLCanvasElement;
  door?: HTMLCanvasElement;
  rise: number;
  drop: number;
  sill: number;
};
type Images = Partial<Record<"arch" | "door" | "rulebook" | "board", HTMLImageElement>>;
type Fonts = { serif: string; sans: string };
type Pen = CanvasRenderingContext2D;

const STEPS = [
  {
    title: "Someone writes the rules",
    line: "What an organisation must show to get its card. Published for all to read.",
  },
  {
    title: "They name who may give the card",
    line: "The list of who may give this card is public. Anyone can look at it.",
  },
  {
    title: "The bank gets its card",
    line: "It shows the card in public, so you can check it before you say hello.",
  },
  {
    title: "Your phone checks every link",
    line: "The card, its seal, the list of who may give it, and the rules.",
  },
];

const PANELS = [
  ["How did", "your phone know?"],
  ["Someone writes", "the rules"],
  ["They name who", "may give the card"],
  ["The bank gets", "its card"],
  ["Your phone", "checks every link"],
];

const LAST = 5;
const GAP = 0.9;
const EYE = 0.68;
const OPENING = 0.392;
const MIDDLE = 960;
const HALF_DOOR = 386;
const EYE_LINE = EYE * 1080;
const MARGIN = 800;
const WALL = 1920 + 2 * MARGIN;
const COURSE = 163;
const FOOTING = 1043;
const DROPS = [263, 178, 93];
const PLAIN = [
  { from: 1590, width: 330 },
  { from: 0, width: 215 },
];

function voussoir(count: number, index: number) {
  const at = (turn: number, r: number) =>
    `${(48 - r * Math.cos(turn)).toFixed(2)} ${(48 - r * Math.sin(turn)).toFixed(2)}`;
  const from = (Math.PI * index) / count + 0.03;
  const to = (Math.PI * (index + 1)) / count - 0.03;
  return `M${at(from, 46)}A46 46 0 0 1 ${at(to, 46)}L${at(to - 0.02, 25)}A25 25 0 0 0 ${at(from + 0.02, 25)}Z`;
}
const STONES = STEPS.map((_, i) => voussoir(STEPS.length, i));
const CREST = Array.from({ length: 5 }, (_, i) => voussoir(5, i));

const TRACK = [
  [0, 0],
  [12, 0.16],
  [40, 0.24],
  [76, 1.06],
  [112, 1.14],
  [148, 1.96],
  [184, 2.04],
  [220, 2.86],
  [256, 2.94],
  [288, 3.76],
  [326, 3.84],
  [360, 4.52],
];
const OPEN_AT = 356;
const CLOSE_AT = 344;

const ACT_MS = [0, 1500, 650, 900, 1700];
const END_MS = 2700;
const REWIND_MS = 400;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const during = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const smooth = (v: number) => v * v * (3 - 2 * v);
const easeOut = (v: number) => 1 - (1 - v) ** 4;
const easeInOut = (v: number) => (v < 0.5 ? 8 * v ** 4 : 1 - 8 * (1 - v) ** 4);

function cameraAt(pos: number, stop: number) {
  const next = TRACK.findIndex(([at]) => at > pos);
  if (next < 0) return stop;
  const [from, z] = TRACK[next - 1];
  const [to, end] = TRACK[next];
  return z + ((next === TRACK.length - 1 ? stop : end) - z) * smooth(during(pos, from, to));
}

function keystonePath(c: Pen) {
  c.beginPath();
  c.moveTo(906, 46);
  c.lineTo(1014, 44);
  c.lineTo(1002, 218);
  c.lineTo(920, 214);
  c.closePath();
}

function drawPanel(c: Pen, lines: string[], light: number, serif: string) {
  c.fillStyle = "#c9b4ff";
  c.fillRect(560, 200, 800, 322);
  c.save();
  c.beginPath();
  c.rect(560, 200, 800, 322);
  c.clip();
  c.fillStyle = "#fbf8ff";
  c.beginPath();
  c.arc(MIDDLE + 20 * light, 722, 400, 0, Math.PI * 2);
  c.fill();
  c.restore();
  c.fillStyle = "#1b0836";
  c.fillRect(560, 522, 800, 12);
  c.textAlign = "center";
  c.font = `400 64px ${serif}`;
  lines.forEach((line, i) => c.fillText(line, MIDDLE, 412 + i * 72));
}

function drawRulebook(c: Pen, book: CanvasImageSource, x: number, w: number, written: number) {
  const u = w / 720;
  c.save();
  c.translate(x - w / 2, -961 * u);
  c.scale(u, u);
  c.drawImage(book, 0, 0, 720, 961);
  c.strokeStyle = "#1b0836";
  const lengths = [0.62, 0.96, 0.9, 0.97, 0.55, 0.94, 0.88, 0.7];
  lengths.forEach((length, i) => {
    const drawn = clamp(written * lengths.length - i) * length;
    if (!drawn) return;
    const y = 46 + i * 21.5;
    const left = 163 - i * 3.4;
    const end = left + (340 - left) * drawn;
    c.lineWidth = i ? 4.5 : 8;
    c.beginPath();
    c.moveTo(left, y - 1);
    c.quadraticCurveTo((left + end) / 2, y - 7 * drawn, end, y + 5 * drawn);
    c.stroke();
  });
  c.restore();
}

function drawBoard(c: Pen, board: CanvasImageSource, x: number, w: number, fixed: number) {
  const u = w / 600;
  c.save();
  c.translate(x - w / 2, -901 * u);
  c.scale(u, u);
  c.drawImage(board, 0, 0, 600, 901);
  if (fixed) {
    const grow = 1 + 0.35 * (1 - easeOut(fixed));
    c.globalAlpha *= clamp(fixed * 3);
    c.translate(431, 767);
    c.scale(grow, grow);
    c.fillStyle = "#1b0836";
    c.fillRect(-100, -68, 210, 150);
    c.fillStyle = "#fbf8ff";
    c.fillRect(-108, -78, 210, 150);
    c.fillStyle = "#1b0836";
    for (const [px, py] of [[-90, -60], [84, -60], [-90, 54], [84, 54]]) {
      c.beginPath();
      c.arc(px, py, 7, 0, Math.PI * 2);
      c.fill();
    }
    c.translate(-66, -66);
    c.scale(5.2, 5.2);
    c.strokeStyle = "#1b0836";
    c.lineWidth = 1.5;
    c.stroke(new Path2D(EMBLEM_PATHS.registry));
  }
  c.restore();
}

function drawTurningCard(c: Pen, x: number, w: number, turned: number, fonts: Fonts) {
  const angle = Math.cos(Math.PI * (1 - easeInOut(turned)));
  c.save();
  c.translate(x, 0);
  c.scale(Math.max(0.02, Math.abs(angle)), 1);
  if (angle > 0) {
    drawCard(c, 0, 0, w, { verified: false, ...fonts });
  } else {
    const u = w / 264;
    c.scale(u, u);
    c.fillStyle = "#d9caff";
    c.beginPath();
    c.roundRect(-142, -360, 264, 372, 6);
    c.fill();
    c.fillStyle = "#1b0836";
    c.beginPath();
    c.roundRect(-132, -372, 264, 372, 6);
    c.fill();
    c.translate(-72, -238);
    c.scale(1.5, 1.5);
    c.strokeStyle = "#a98bf6";
    c.lineWidth = 1.2;
    c.fillStyle = "#c9b4ff";
    CREST.forEach((stone, i) => {
      const path = new Path2D(stone);
      if (i === 2) c.fill(path);
      else c.stroke(path);
    });
  }
  c.restore();
}

function drawLeaf(c: Pen, { door, sill }: Wall, side: -1 | 1, angle: number) {
  const distance = 1400;
  const at = (u: number) => {
    const k = distance / (distance + u * Math.sin(angle));
    return {
      x: MIDDLE + side * (HALF_DOOR - u * Math.cos(angle)) * k,
      top: EYE_LINE + (200 - EYE_LINE) * k,
      bottom: EYE_LINE + (sill - EYE_LINE) * k,
    };
  };
  const hinge = at(0);
  const edge = at(HALF_DOOR);
  const outline = () => {
    c.beginPath();
    c.moveTo(hinge.x, hinge.top);
    c.lineTo(edge.x, edge.top);
    c.lineTo(edge.x, edge.bottom);
    c.lineTo(hinge.x, hinge.bottom);
    c.closePath();
  };

  c.save();
  outline();
  c.clip();
  if (!door) {
    c.fillStyle = "#34156e";
    c.fill();
  } else if (!angle) {
    c.drawImage(door, side < 0 ? 0 : 400, 0, 400, door.height, side < 0 ? MIDDLE - HALF_DOOR : MIDDLE, 200, HALF_DOOR, sill - 200);
  } else {
    const slices = 80;
    for (let i = 0; i < slices; i++) {
      const a = at((i / slices) * HALF_DOOR);
      const b = at(((i + 1) / slices) * HALF_DOOR);
      const sx = side < 0 ? i * 5 : 795 - i * 5;
      c.drawImage(door, sx, 0, 5, door.height, Math.min(a.x, b.x) - 0.6, a.top, Math.abs(a.x - b.x) + 1.2, a.bottom - a.top);
    }
  }
  c.globalAlpha = 0.62 * Math.sin(angle);
  c.fillStyle = "#1b0836";
  outline();
  c.fill();
  c.restore();
}

function drawDoorway(c: Pen, wall: Wall, t: number, fonts: Fonts) {
  const { sill } = wall;
  const tall = wall.drop / DROPS[0];
  const angle = easeInOut(during(t, 900, 2100)) * 1.47;
  c.fillStyle = "#fbf8ff";
  c.fillRect(560, 200, 800, sill - 200);

  if (angle) {
    c.fillStyle = "#c9b4ff";
    c.fillRect(560, sill - 80, 800, 80);

    c.fillStyle = "#1b0836";
    c.textAlign = "center";
    c.font = `400 ${66 + 6 * tall}px ${fonts.serif}`;
    ["Every link holds.", "It is your bank."].forEach((line, i) => {
      const shown = easeOut(during(t, 1500 + i * 160, 2100 + i * 160));
      c.globalAlpha = shown;
      c.fillText(line, MIDDLE, 432 + 14 * tall + i * (74 + 6 * tall) + 22 * (1 - shown));
    });

    const arrived = easeOut(during(t, 1750, 2500));
    c.globalAlpha = clamp(arrived * 1.6);
    c.save();
    c.translate(MIDDLE, sill - 80 + 46 * arrived);
    const size = (0.8 + 0.2 * arrived) * (1 + 0.36 * tall);
    c.scale(size, size);
    drawCard(c, 0, 0, 336, { verified: true, ...fonts });
    c.strokeStyle = "#c9b4ff";
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(-168, -473.5, 336, 473.5, 7.6);
    c.stroke();
    c.restore();
    c.globalAlpha = 1;
  }

  drawLeaf(c, wall, -1, angle);
  drawLeaf(c, wall, 1, angle);
  if (!angle) {
    c.fillStyle = "#fbf8ff";
    c.fillRect(MIDDLE - 2.5, 200, 5, sill - 200);
  }
  return HALF_DOOR * (1 - Math.cos(angle));
}

function drawFallingStone(c: Pen, { near, rise, sill }: Wall, t: number) {
  if (t <= 0) return;
  const lift = t < 450 ? -84 * (1 - (t / 450) ** 2) : -6 * Math.sin(Math.PI * during(t, 450, 600));
  c.save();
  c.globalAlpha = during(t, 0, 140);
  c.translate(0, lift);
  keystonePath(c);
  c.clip();
  c.drawImage(near, -MARGIN, -rise, WALL, rise + sill);
  const green = during(t, 600, 900);
  if (green) {
    c.fillStyle = "#29c68c";
    c.globalAlpha = green;
    c.globalCompositeOperation = "multiply";
    c.fillRect(880, 20, 160, 220);
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 0.6 * green;
    c.fillRect(880, 20, 160, 220);
  }
  c.restore();
}

async function loadImage(name: string) {
  for (const type of ["avif", "webp"]) {
    const img = new Image();
    img.src = `/images/home/${name}.${type}`;
    try {
      await img.decode();
      return img;
    } catch {
      continue;
    }
  }
  throw new Error(`Tunnel image missing: ${name}`);
}

function sheet(width: number, height: number, q: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * q);
  canvas.height = Math.round(height * q);
  const c = canvas.getContext("2d");
  if (!c) throw new Error("Tunnel canvas unavailable");
  c.scale(q, q);
  return { canvas, c };
}

function relight(img: HTMLImageElement, q: number) {
  const { canvas, c } = sheet(1920, 1080, q);
  c.drawImage(img, 0, 0, 1920, 1080);
  const shade = c.getImageData(0, 0, canvas.width, Math.round(168 * q));
  const { data, width, height } = shade;
  const lit = c.getImageData(0, Math.round(300 * q), canvas.width, Math.round(120 * q)).data;
  const inks = Array.from({ length: 256 }, () => [0, 0, 0]);
  for (let i = 0; i < lit.length; i += 4) {
    if (lit[i + 3] < 255) continue;
    const ink = inks[lit[i]];
    ink[0]++;
    ink[1] += lit[i + 1];
    ink[2] += lit[i + 2];
  }
  for (let y = 0; y < height; y++) {
    const dark = Math.min(0.78, 0.0068 * (168 - y / q));
    for (let i = y * width * 4; i < (y + 1) * width * 4; i += 4) {
      data[i] = (data[i] - 27 * dark) / (1 - dark);
      const [count, green, blue] = inks[data[i]];
      if (!count) continue;
      data[i + 1] = green / count;
      data[i + 2] = blue / count;
    }
  }
  c.putImageData(shade, 0, 0);
  return canvas;
}

function buildWall(img: HTMLImageElement, rise: number, drop: number): Wall {
  const q = img.naturalWidth / 1920;
  const stone = relight(img, q);
  const patch = sheet(400, 1080, q);
  const row = sheet(WALL, 1080, q);
  const wall = sheet(WALL, rise + 1080 + drop, q);
  const blend = 44;

  const lay = (to: Pen, from: number, width: number, sy: number, height: number, x: number, y: number, side: -1 | 1) => {
    const pc = patch.c;
    pc.globalCompositeOperation = "copy";
    pc.drawImage(stone, from * q, sy * q, width * q, height * q, 0, 0, width, height);
    const inner = side < 0 ? width : 0;
    const fade = pc.createLinearGradient(inner, 0, inner + side * blend, 0);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(1, "#000");
    pc.globalCompositeOperation = "destination-in";
    pc.fillStyle = fade;
    pc.fillRect(0, 0, 400, 1080);
    to.drawImage(patch.canvas, 0, 0, width * q, height * q, x, y, width, height);
  };

  row.c.drawImage(stone, MARGIN, 0, 1920, 1080);
  for (const side of [-1, 1] as const) {
    let edge = side < 0 ? MARGIN : MARGIN + 1920;
    for (let i = side < 0 ? 0 : 1; edge > 0 && edge < WALL; i++) {
      const { from, width } = PLAIN[i % 2];
      lay(row.c, from, width, 0, 1080, side < 0 ? edge + blend - width : edge - blend, 0, side);
      edge += side * (width - blend);
    }
  }

  const c = wall.c;
  c.translate(0, rise);
  for (let x = -blend, i = 0; x < WALL; i++) {
    const { from, width } = PLAIN[i % 2];
    const split = i % 4 === 1 || i % 4 === 2 ? 530 : 163;
    lay(c, from, width, split, FOOTING - split, x, COURSE + 6 - (FOOTING - split) - (split - 163), 1);
    if (split > 163) lay(c, from, width, 163, split - 163, x, COURSE + 6 - (split - 163), 1);
    x += width - blend;
  }
  if (drop) c.drawImage(row.canvas, 0, 600 * q, WALL * q, 480 * q, 0, 600 + drop, WALL, 480);

  const r = row.c;
  r.save();
  r.beginPath();
  r.rect(0, 0, WALL, COURSE + 6);
  r.arc(MARGIN + 960, 640, 586, 0, Math.PI * 2);
  r.moveTo(MARGIN + 905, 45);
  r.lineTo(MARGIN + 1016, 43);
  r.lineTo(MARGIN + 1014, 80);
  r.lineTo(MARGIN + 907, 80);
  r.clip("evenodd");
  r.globalCompositeOperation = "destination-out";
  const lip = r.createLinearGradient(0, COURSE - 10, 0, COURSE + 6);
  lip.addColorStop(0, "#000");
  lip.addColorStop(1, "transparent");
  r.fillStyle = lip;
  r.fillRect(0, 0, WALL, COURSE + 6);
  r.restore();
  if (drop) {
    r.globalCompositeOperation = "destination-out";
    const seam = r.createLinearGradient(0, FOOTING - 28, 0, FOOTING);
    seam.addColorStop(0, "transparent");
    seam.addColorStop(1, "#000");
    r.fillStyle = seam;
    r.fillRect(0, FOOTING - 28, WALL, 1108 - FOOTING);
  }
  c.drawImage(row.canvas, 0, 0, WALL, 1080);

  const far = sheet(WALL, rise + 1080 + drop, 1 / 3);
  far.c.imageSmoothingQuality = "high";
  far.c.drawImage(wall.canvas, 0, 0, WALL, rise + 1080 + drop);
  return { near: wall.canvas, far: far.canvas, rise, drop, sill: 1080 + drop };
}

function buildDoor(img: HTMLImageElement, drop: number) {
  const step = drop > 130 ? 262 : 0;
  const { canvas, c } = sheet(800, 914 + step, 1);
  c.drawImage(img, 0, 0);
  if (!step) return canvas;
  const lower = sheet(800, 914, 1);
  lower.c.drawImage(img, 0, 0);
  lower.c.globalCompositeOperation = "destination-in";
  const seam = lower.c.createLinearGradient(0, 580, 0, 614);
  seam.addColorStop(0, "transparent");
  seam.addColorStop(1, "#000");
  lower.c.fillStyle = seam;
  lower.c.fillRect(0, 0, 800, 914);
  c.drawImage(lower.canvas, 0, step);
  return canvas;
}

function frameFor(W: number, H: number, foot: number) {
  const phone = W < 640;
  const cover = Math.max(W * 1.04, Math.min((W * 0.8) / OPENING, H * 1.2));
  const base = Math.max(Math.min(cover, H * 1.45), W * 0.66);
  const rest = base / 0.87 / 1920;
  const floor = H - foot;
  const room = (floor - 36) / rest - 1036;
  const drop = DROPS.find((d) => d <= room + 30) ?? 0;
  const vy = Math.min(H * 0.56, floor - (1080 + drop - EYE_LINE) * rest * (phone ? 1 : 1.12));
  const tallest = ((vy + (phone ? 0 : 0.03 * H)) * 1.03 * 1920) / base - EYE_LINE;
  const rise = Math.min(700, Math.max(80, Math.ceil((tallest + 20) / 40) * 40));
  return { phone, base, vy, drop, rise };
}

function drawFloor(c: Pen, W: number, H: number, vy: number, z: number, run: number, scale: number, opened: number) {
  const ground = (depth: number) => vy + run / depth;
  const top = ground(z);
  c.fillStyle = "#34156e";
  c.fillRect(0, top, W, H);

  if (opened) {
    const far = z - GAP * (0.7 - 0.42 * opened);
    const near = z - GAP * 0.7;
    const edge = (depth: number) => (depth > 0.1 ? Math.min(ground(depth), H * 2) : H * 2);
    c.fillStyle = "#fbf8ff";
    c.beginPath();
    c.moveTo(0, edge(far));
    c.lineTo(W, edge(far * 0.93));
    c.lineTo(W, edge(near * 0.9));
    c.lineTo(0, edge(near));
    c.fill();
  }

  if (z > 2.8) return;
  c.strokeStyle = "#1b0836";
  c.globalAlpha = 0.38;
  c.lineWidth = Math.max(1, 2.4 * scale);
  c.beginPath();
  const pitch = 190 * scale;
  const flare = (H - vy) / (top - vy);
  const reach = Math.min(14, Math.ceil(W / 2 / pitch));
  for (let k = -reach; k < reach; k++) {
    const x = (k + 0.5) * pitch;
    c.moveTo(W / 2 + x, top);
    c.lineTo(W / 2 + x * flare, H);
  }
  for (let k = 1; k < 6; k++) {
    const depth = z - (GAP * k) / 6;
    if (depth < 0.12) break;
    c.moveTo(0, ground(depth));
    c.lineTo(W, ground(depth));
  }
  c.stroke();
  c.globalAlpha = 1;
}

function clipToOpening(c: Pen) {
  c.beginPath();
  c.moveTo(583, 0);
  c.lineTo(583, 652);
  c.lineTo(609, 668);
  c.lineTo(609, 700);
  c.lineTo(583, 726);
  c.lineTo(583, 9000);
  c.lineTo(1338, 9000);
  c.lineTo(1338, 726);
  c.lineTo(1312, 700);
  c.lineTo(1312, 668);
  c.lineTo(1338, 652);
  c.lineTo(1338, 0);
  c.clip();
}

export default function Tunnel() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [ending, setEnding] = useState<"closed" | "opening" | "open">("closed");
  const [resting, setResting] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = root.current;
    const canvas = canvasRef.current;
    const foot = footRef.current;
    const c = canvas?.getContext("2d", { alpha: false });
    if (!section || !canvas || !foot || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const fonts: Fonts = {
      serif: css.getPropertyValue("--font-source-serif") || "serif",
      sans: css.getPropertyValue("--font-inter") || "sans-serif",
    };
    const images: Images = {};
    let wall: Wall | null = null;
    let frame = frameFor(1440, 900, 100);
    const acts = [0, 0, 0, 0, 0];
    let W = 0;
    let H = 0;
    let near = false;
    let live = true;
    let requested = false;
    let raf = 0;
    let last = 0;
    let cam = -1;
    let end = 0;
    let opening = false;

    const scrolled = () => {
      if (still) return 400;
      const b = section.getBoundingClientRect();
      return (Math.max(0, Math.min(b.height - H, -b.top)) / H) * 100;
    };

    const stop = () => 1 + LAST * GAP - (W < 640 ? 0.95 : 0.98);

    const paint = (z0: number) => {
      if (!wall) return;
      const { near: stone, far: stoneFar, rise, drop, sill } = wall;
      const { rulebook, board } = images;
      const { phone, base } = frame;
      const vy = frame.vy + (phone ? 0 : 0.03 * H) * during(z0, 3.84, 4.5);
      const run = ((sill - EYE_LINE) * base) / 1920;
      const dpr = canvas.width / W;
      const ground = (z: number) => vy + run / z;
      const depth = (i: number) => 1 + i * GAP - z0;
      const doorway = wall;
      let nearest = 0;
      while (depth(nearest) < 0.12) nearest++;

      c.globalAlpha = 1;
      c.fillStyle = "#1b0836";
      c.fillRect(0, 0, W, H);

      for (let i = LAST; i >= nearest; i--) {
        const z = depth(i);
        const s = base / z / 1920;
        const w = 1920 * s;
        const x = (W - w) / 2;
        const top = vy - EYE_LINE * s;
        const flip = i % 2 === 0;
        const image = w * dpr < 800 ? stoneFar : stone;
        const isDoor = i === LAST;
        const inUnits = (draw: () => void) => {
          c.save();
          c.translate(x, top);
          c.scale(s, s);
          draw();
          c.restore();
        };

        c.save();
        if (i > nearest) {
          const outer = base / depth(i - 1) / 1920;
          c.beginPath();
          c.rect(W / 2 - 396 * outer, vy - (EYE_LINE - 290) * outer, 792 * outer, H * 20);
          c.clip();
        }

        let light = 0;
        if (isDoor) {
          inUnits(() => {
            light = drawDoorway(c, doorway, end, fonts);
          });
        } else {
          const shown = phone ? clamp((1.42 - z) / 0.2) : clamp((2.2 - z) / 0.3);
          if (shown) {
            c.globalAlpha = shown;
            inUnits(() => drawPanel(c, PANELS[i], flip ? -1 : 1, fonts.serif));
            c.globalAlpha = 1;
          }
        }

        const sky = top - rise * s;
        if (sky > 0) {
          c.fillStyle = "#1b0836";
          c.fillRect(0, 0, W, sky + 1);
        }
        c.save();
        c.translate(x + (flip ? w : 0), top);
        c.scale(flip ? -s : s, s);
        c.drawImage(image, -MARGIN, -rise, WALL, rise + sill);
        c.restore();
        if (isDoor) {
          inUnits(() => {
            keystonePath(c);
            c.fillStyle = "#1b0836";
            c.fill();
            drawFallingStone(c, doorway, end);
          });
        }

        drawFloor(c, W, H, vy, z, run, s, 1 - (isDoor ? smooth(during(end, 500, 1100)) : during(z, 1, 0.89)));

        if (light) {
          const spread = 1 + (H - ground(z)) / (753 * s);
          c.fillStyle = "#e9e0ff";
          c.beginPath();
          c.moveTo(W / 2 - light * s, ground(z));
          c.lineTo(W / 2 + light * s, ground(z));
          c.lineTo(W / 2 + light * s * spread, H);
          c.lineTo(W / 2 - light * s * spread, H);
          c.fill();
        }

        const veil = isDoor ? clamp((z - 1) / 0.9) : clamp((z - 0.2) / 0.4);
        c.globalAlpha = veil * (1 - Math.exp(-0.26 * Math.min(GAP, z)));
        c.fillStyle = "#763ef0";
        c.fillRect(0, 0, W, H);
        c.globalAlpha = 1;

        const reach = z + 0.16;
        const leaving = smooth(during(z, 0.75, phone ? 0.44 : 0.38));
        const solid = clamp((3.7 - z) / 0.4);
        if (i && !isDoor && solid && leaving < 1) {
          const so = base / reach / 1920;
          const width =
            (phone ? [0, 400, 360, 400, 280] : [0, 340, 304, 286, 236])[i] *
            (1 + ((phone ? 0.3 : 0.12) * drop) / DROPS[0]);
          const way = i % 2 ? -1 : 1;
          const home = phone ? 0 : 222;
          const away = W / 2 / so + width * 0.65;
          const side = way * (home + (away - home) * leaving);
          c.save();
          c.translate(x, top);
          c.scale(s, s);
          clipToOpening(c);
          c.setTransform(dpr, 0, 0, dpr, 0, 0);
          c.globalAlpha = solid;
          c.translate(W / 2, ground(reach));
          c.scale(so, so);
          c.save();
          c.globalAlpha = 0.45 * solid;
          c.fillStyle = "#1b0836";
          c.beginPath();
          c.ellipse(side + 14, 2, width * (i === 1 ? 0.32 : 0.56), 13, 0, 0, Math.PI * 2);
          c.fill();
          c.restore();
          if (i === 1 && rulebook) drawRulebook(c, rulebook, side, width, acts[1]);
          if (i === 2 && board) drawBoard(c, board, side, width, acts[2]);
          if (i === 3) drawTurningCard(c, side, width, acts[3], fonts);
          if (i === 4) drawPhone(c, side, 0, width, { ticks: acts[4] * 4, ...fonts });
          c.restore();
        }
        c.restore();
      }
    };

    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(64, now - last));
      last = now;
      const goal = scrolled();
      cam = cam < 0 ? goal : cam + (goal - cam) * (1 - Math.exp(-dt / 110));
      if (Math.abs(goal - cam) < 0.05) cam = goal;

      const z0 = cameraAt(cam, stop());
      if (cam >= OPEN_AT) opening = true;
      if (cam < CLOSE_AT) opening = false;
      end = opening
        ? Math.min(END_MS, end + dt)
        : Math.max(0, end - (dt * END_MS) / REWIND_MS);

      let busy = cam !== goal || (opening ? end < END_MS : end > 0);
      for (let i = 1; i < LAST; i++) {
        const on = z0 > i * GAP + 0.02;
        acts[i] = clamp(acts[i] + (on ? dt / ACT_MS[i] : -dt / 300));
        if (acts[i] !== (on ? 1 : 0)) busy = true;
      }

      paint(z0);
      setStep(Math.min(LAST, Math.max(0, Math.round((z0 - 0.2) / GAP))));
      const inside = z0 % GAP;
      setResting(z0 > GAP && inside > 0.12 && inside < 0.27);
      setEnding(end === 0 ? "closed" : cam >= OPEN_AT && end > 2150 ? "open" : "opening");
      raf = near && busy ? requestAnimationFrame(loop) : 0;
    };

    const kick = () => {
      if (!wall || !near || raf) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(loop);
    };

    const settle = () => {
      cam = scrolled();
      opening = cam >= OPEN_AT;
      end = opening ? END_MS : 0;
      const z0 = cameraAt(cam, stop());
      for (let i = 1; i < LAST; i++) acts[i] = z0 > i * GAP + 0.02 ? 1 : 0;
    };

    const fit = () => {
      frame = frameFor(W, H, foot.offsetHeight);
      const { arch, door } = images;
      if (!arch) return;
      const { rise, drop } = frame;
      if (!wall || wall.drop !== drop || wall.rise < rise) wall = buildWall(arch, rise, drop);
      if (door && !wall.door) wall.door = buildDoor(door, drop);
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || (width === W && height === H)) return;
      W = width;
      H = height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, 2400 / W);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
      fit();
      if (wall) paint(cameraAt(Math.max(0, cam), stop()));
      kick();
    };

    const load = async () => {
      requested = true;
      const wide = canvas.clientWidth * (window.devicePixelRatio || 1) > 1500;
      const later = (name: "door" | "rulebook" | "board", file: string) =>
        loadImage(file).then((img) => {
          images[name] = img;
          if (live && wall) fit();
          kick();
        }, console.error);
      later("door", "door-800");
      if (!still) {
        later("rulebook", "rulebook-720");
        later("board", "board-600");
      }
      const [arch] = await Promise.all([
        loadImage(`arch-${wide ? 1920 : 1280}`),
        document.fonts.load(`400 40px ${fonts.serif}`),
        document.fonts.load(`500 20px ${fonts.sans}`),
        document.fonts.load(`600 20px ${fonts.sans}`),
      ]);
      if (!live) return;
      images.arch = arch;
      fit();
      settle();
      setReady(true);
      kick();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near && !requested) load().catch(console.error);
        if (near && wall) settle();
        kick();
      },
      { rootMargin: "100% 0px" }
    );
    const ro = new ResizeObserver(resize);
    resize();
    io.observe(section);
    ro.observe(canvas);
    if (!still) window.addEventListener("scroll", kick, { passive: true });

    return () => {
      live = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
    };
  }, []);

  const lit = step >= 1 && step < LAST && ending === "closed";
  const lines = [...STEPS.map((s) => s.line), "Now you can answer."];

  return (
    <section ref={root} className="tun on-aubergine" aria-labelledby="tun-title">
      <div className="tun-body wrap">
        <h2 id="tun-title" className="display h2">
          How did your phone know?
        </h2>
        <ol className="tun-steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3 className="display text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.line}</p>
            </li>
          ))}
        </ol>
        <div className="tun-close">
          <p className="display h3">Every link holds. It is your bank.</p>
          <p className="mt-3 text-lg">Now you can answer.</p>
        </div>
      </div>
      <div className="tun-stage" aria-hidden>
        <canvas ref={canvasRef} className="tun-canvas" data-ready={ready} />
        <div ref={footRef} className="tun-foot">
          <div className="tun-lines">
            {lines.map((line, i) => (
              <p
                key={line}
                className={i === LAST - 1 ? "display tun-answer" : undefined}
                data-on={i === LAST - 1 ? ending === "open" : lit && resting && step === i + 1}
              >
                {line}
              </p>
            ))}
          </div>
          <svg className="tun-arch" viewBox="0 0 96 66" data-on={lit && resting}>
            <path className="tun-piers" d="M0 50H27V54H0ZM69 50H96V54H69ZM4 57H22V66H4ZM74 57H92V66H74Z" />
            {STONES.map((d, i) => (
              <path key={d} d={d} className="tun-stone" data-on={i < step} data-new={i === step - 1} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
