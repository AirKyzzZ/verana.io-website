"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAG = `
precision highp float;
uniform vec2 r;uniform vec2 m;uniform float t;uniform float p;uniform float h;
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
vec4 k=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+1.,vec2(12.9,78.2))))*4375.5);
return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);}
void main(){
  mat2 q=mat2(.7071,-.7071,.7071,.7071);
  vec2 c=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);
  vec2 u=q*c/p;vec2 cell=floor(u)+.5;
  vec2 o=(cell*q)*p;
  float y=o.y/r.y;
  vec2 w=o/r.x*vec2(3.2,6.);
  float cloud=n(w+vec2(t*.05,0.))*.65+n(w*2.3-vec2(t*.08,t*.02))*.35;
  float d=pow(clamp((y-h)/(1.02-h),0.,1.),1.2)*.8;
  d+=(cloud-.5)*.55*smoothstep(h-.12,h+.3,y);
  float g=distance(o,m)/(p*17.);
  d+=.2*exp(-g*g);
  float s=sqrt(clamp(d,0.,.86))*.66;
  float e=1.1/p;
  float k=smoothstep(s+e,s-e,length(u-cell))*smoothstep(.0,.12,s);
  gl_FragColor=vec4(vec3(.788,.706,1.)*k,k);
}`;

export default function HeroSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let stop = () => {};

    const start = () => {
      const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
      if (!gl) return;
      const prog = gl.createProgram();
      for (const [type, src] of [
        [gl.VERTEX_SHADER, VERT],
        [gl.FRAGMENT_SHADER, FRAG],
      ] as const) {
        const shader = gl.createShader(type);
        if (!shader) return;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        gl.attachShader(prog, shader);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      const u = Object.fromEntries(
        ["r", "m", "t", "p", "h"].map((n) => [n, gl.getUniformLocation(prog, n)])
      );

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
      let raf = 0;
      let visible = true;
      let last = 0;
      let horizon = 0.5;

      const draw = (now: number) => {
        gl.uniform2f(u.r, canvas.width, canvas.height);
        gl.uniform2f(u.m, mouse.x * dpr, mouse.y * dpr);
        gl.uniform1f(u.t, now / 1000);
        gl.uniform1f(u.p, 6 * dpr);
        gl.uniform1f(u.h, horizon);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const loop = (now: number) => {
        raf = visible ? requestAnimationFrame(loop) : 0;
        const moving = Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.5;
        if (!moving && now - last < 32) return;
        const k = 1 - Math.exp(-(now - last) / 90);
        last = now;
        mouse.x += (mouse.tx - mouse.x) * k;
        mouse.y += (mouse.ty - mouse.y) * k;
        draw(now);
      };
      const resize = () => {
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
        const copy = canvas.parentElement?.querySelector<HTMLElement>(".hero-copy");
        if (copy) {
          const end = (copy.offsetTop + copy.offsetHeight) / canvas.clientHeight;
          horizon = Math.min(0.66, end - 0.08);
        }
        draw(last || 1);
      };
      const move = (e: PointerEvent) => {
        const b = canvas.getBoundingClientRect();
        mouse.tx = e.clientX - b.left;
        mouse.ty = e.clientY - b.top;
        if (mouse.x < -999) {
          mouse.x = mouse.tx;
          mouse.y = mouse.ty;
        }
      };

      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf && !still) raf = requestAnimationFrame(loop);
      });
      io.observe(canvas);
      if (fine && !still) window.addEventListener("pointermove", move, { passive: true });
      canvas.style.opacity = "1";

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", move);
      };
    };

    const queue = () => {
      if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 1200 });
      else setTimeout(start, 200);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });

    return () => {
      window.removeEventListener("load", queue);
      stop();
    };
  }, []);

  return <canvas ref={ref} className="hero-sky" aria-hidden />;
}
