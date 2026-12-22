"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "An ecosystem writes the rules",
    body: "It publishes its governance framework and defines the credentials it recognises.",
  },
  {
    title: "It accredits who may issue",
    body: "Accreditations live on a public registry, not on a private list.",
  },
  {
    title: "A service carries its credentials",
    body: "They are published with its identifier, so anyone can read them before connecting.",
  },
  {
    title: "You check the chain to its root",
    body: "Every issuer is verified, link by link, back to the ecosystem. Then you connect.",
  },
];

const ARCHES = 8;
const GAP = 0.9;
const TRAVEL = 1 + (ARCHES - 1) * GAP - 0.06;
const OPENING = 0.392;
const EYE = 0.68;
const RATIO = 1512 / 2688;

export default function Arcade() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const section = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const arch = new Image();
    let ready = false;
    let near = false;
    let raf = 0;
    let last = 0;
    let cam = -1;
    let W = 0;
    let H = 0;

    const target = () => {
      const b = section.getBoundingClientRect();
      return Math.min(1, Math.max(0, -b.top / (b.height - window.innerHeight)));
    };

    const paint = (p: number) => {
      const z0 = p * TRAVEL;
      const base = Math.max(W * 1.04, Math.min((W * 0.8) / OPENING, H * 1.2));
      const vy = H * (W > H ? 0.56 : 0.44);
      const ground = (z: number) => vy + ((1 - EYE) * base * RATIO) / z;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fbf8ff";
      ctx.fillRect(0, 0, W, H);

      for (let i = ARCHES - 1; i >= 0; i--) {
        const z = 1 + i * GAP - z0;
        if (z < 0.12) break;
        const w = base / z;
        const h = w * RATIO;
        const x = (W - w) / 2;
        const top = vy - EYE * h;
        const front = Math.max(0.1, z - GAP);

        if (top > 0) {
          ctx.fillStyle = "#1b0836";
          ctx.fillRect(0, 0, W, top + 1);
        }
        for (let n = x > 0 ? -1 : 0; n <= (x > 0 ? 1 : 0); n++) {
          const flip = (i + n) % 2 !== 0;
          ctx.save();
          if (flip) {
            ctx.translate(W, 0);
            ctx.scale(-1, 1);
          }
          ctx.drawImage(arch, x + (flip ? -n : n) * (w - 1), top, w, h);
          ctx.restore();
        }

        ctx.fillStyle = "#34156e";
        ctx.fillRect(0, ground(z), W, H - ground(z));
        ctx.fillStyle = "#d9caff";
        ctx.beginPath();
        const far = front + (z - front) * 0.72;
        const close = front + (z - front) * 0.3;
        ctx.moveTo(0, ground(far));
        ctx.lineTo(W, ground(far * 0.93));
        ctx.lineTo(W, ground(close * 0.9));
        ctx.lineTo(0, ground(close));
        ctx.fill();

        const fog = 1 - Math.exp(-0.26 * Math.min(GAP, z));
        ctx.globalAlpha = fog;
        ctx.fillStyle = i > 4 ? "#c9b4ff" : "#763ef0";
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }

      const light = Math.max(0, (p - 0.93) / 0.07);
      if (light) {
        ctx.globalAlpha = light;
        ctx.fillStyle = "#fbf8ff";
        ctx.fillRect(0, 0, W, H);
      }
    };

    const loop = (now: number) => {
      const t = target();
      const dt = Math.min(64, now - last);
      last = now;
      cam = cam < 0 ? t : cam + (t - cam) * (1 - Math.exp(-dt / 110));
      if (Math.abs(t - cam) < 0.0002) cam = t;
      paint(cam);
      setStep(Math.min(STEPS.length - 1, Math.floor(cam * 1.08 * STEPS.length)));
      raf = near && cam !== t ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!ready || !near || raf) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2, 2400 / canvas.clientWidth);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cam = -1;
      kick();
    };

    arch.onerror = () => {
      if (arch.src.endsWith(".avif")) arch.src = "/images/home/arch-1280.webp";
    };
    arch.onload = () => {
      ready = true;
      resize();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near && !arch.src) {
          const wide = canvas.clientWidth * (window.devicePixelRatio || 1) > 1500;
          arch.src = `/images/home/arch-${wide ? 1920 : 1280}.avif`;
        }
        kick();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(section);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
    };
  }, []);

  return (
    <section ref={root} className="arcade on-aubergine" aria-labelledby="arcade-title">
      <div className="arcade-stage">
        <canvas ref={canvasRef} className="arcade-canvas" aria-hidden />
        <div className="arcade-panel on-aubergine">
          <h2 id="arcade-title" className="display h3">
            Trust you can trace back to its source
          </h2>
          <ol className="arcade-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} data-state={i === step ? "on" : i < step ? "past" : "next"}>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="arcade-keys" aria-hidden>
            {STEPS.map((s, i) => (
              <i key={s.title} data-on={i <= step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
