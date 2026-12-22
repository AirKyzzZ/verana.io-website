import { EMBLEM_PATHS } from "./Emblem";

const ROWS = ["The card", "The seal", "The list", "The rules"];
const TICK_LENGTH = 34.8;

export function drawKeystone(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  fill: string
): void {
  const h = w / 1.1;
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x - w / 2, y);
  c.lineTo(x + w / 2, y);
  c.lineTo(x + w * 0.36, y + h);
  c.lineTo(x - w * 0.36, y + h);
  c.fill();
}

export function drawCard(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  o: { verified: boolean; serif: string; sans: string }
): void {
  const u = w / 264;
  c.save();
  c.translate(x - w / 2, y - 372 * u);
  c.scale(u, u);

  c.fillStyle = "#d9caff";
  c.beginPath();
  c.roundRect(10, 12, 264, 372, 6);
  c.fill();
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.roundRect(0, 0, 264, 372, 6);
  c.fill();

  c.fillStyle = "#763ef0";
  c.beginPath();
  c.roundRect(71, 18.5, 122, 137.5, [61, 61, 0, 0]);
  c.fill();
  c.save();
  c.translate(93, 48);
  c.scale(3.25, 3.25);
  c.strokeStyle = "#fbf8ff";
  c.lineWidth = 1.5;
  c.stroke(new Path2D(EMBLEM_PATHS.bank));
  c.restore();
  drawKeystone(c, 132, 7, 32, o.verified ? "#29c68c" : "#c9b4ff");

  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  c.fillStyle = "#1b0836";
  c.font = `400 26.4px ${o.serif}`;
  c.fillText("Meridian Bank", 132, 194);
  c.fillStyle = "#57456f";
  c.font = `500 15px ${o.sans}`;
  c.fillText("Identity card for a company", 132, 220);

  c.strokeStyle = "#a98bf6";
  c.lineWidth = 0.8;
  for (let i = 0; i < 9; i++) {
    c.beginPath();
    for (let k = 0; k <= 44; k++) {
      c.lineTo(k * 6, 342 + (5 + i) * Math.sin(k * 0.29 + i * 0.35));
    }
    c.stroke();
  }
  c.restore();
}

export function drawPhone(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  o: { ticks: number; serif: string; sans: string }
): void {
  const u = w / 200;
  c.save();
  c.translate(x - w / 2, y - 400 * u);
  c.scale(u, u);

  c.fillStyle = "#1b0836";
  c.beginPath();
  c.roundRect(0, 0, 200, 400, 26);
  c.fill();
  c.fillStyle = "#fbf8ff";
  c.beginPath();
  c.roundRect(8, 8, 184, 384, 18);
  c.fill();

  c.textAlign = "left";
  c.textBaseline = "alphabetic";
  c.fillStyle = "#1b0836";
  c.font = `400 25px ${o.serif}`;
  c.fillText("Meridian Bank", 22, 62);

  ROWS.forEach((row, i) => {
    const mid = 112 + i * 58;
    c.strokeStyle = "#d9cbf7";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(22, mid - 26);
    c.lineTo(178, mid - 26);
    c.stroke();
    c.fillStyle = "#1b0836";
    c.font = `600 18px ${o.sans}`;
    c.fillText(row, 22, mid + 10);

    const drawn = Math.min(1, Math.max(0, o.ticks - i));
    if (!drawn) return;
    c.strokeStyle = "#0b6b4c";
    c.lineWidth = 3;
    c.setLineDash([TICK_LENGTH * drawn, TICK_LENGTH]);
    c.beginPath();
    c.moveTo(152, mid + 4);
    c.lineTo(160, mid + 12);
    c.lineTo(175, mid - 6);
    c.stroke();
    c.setLineDash([]);
  });
  c.restore();
}
