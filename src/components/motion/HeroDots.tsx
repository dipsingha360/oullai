"use client";

import { useEffect, useRef } from "react";

// Hero background: a fine dot grid in soft violet that fades toward the bottom.
// Clicking the hero drops "water" on it: a bright splash of larger dots at the
// click point that spreads out as a wave with two smaller rings behind it,
// pushing the dots outward as it passes, then settles.
const GAP = 11.5; // px between dot centres
const DOT = 1.5; // dot radius
const SPEED = 480; // px per second the wave travels
const LIFE = 2.2; // seconds until the wave has settled
const RINGS = [1, 0.55, 0.3]; // main wave and the smaller rings behind it
const SPACING = 64; // px between rings
const PUSH = 5; // px the dots are pushed outward at the crest

type Ripple = { x: number; y: number; t0: number };

// Draws the dot field on a canvas and plays the water drop on clicks inside host.
export function attachDots(canvas: HTMLCanvasElement, host: HTMLElement): () => void {
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    let base: number[] = []; // resting alpha per dot
    const ripples: Ripple[] = [];

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const cols = Math.ceil(w / GAP), rows = Math.ceil(h / GAP);
      base = Array.from({ length: cols * rows }, () => (Math.random() < 0.2 ? 0 : 0.25 + Math.random() * 0.6));
      draw(performance.now());
    }

    function draw(now: number) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / GAP), rows = Math.ceil(h / GAP);
      const live = ripples.map((r) => ({ ...r, age: (now - r.t0) / 1000 })).filter((r) => r.age < LIFE);
      for (let j = 0; j < rows; j++) {
        const y0 = j * GAP + GAP / 2;
        const fade = Math.max(0, 1 - y0 / (h * 0.92)); // grid fades out toward the bottom
        for (let i = 0; i < cols; i++) {
          const x0 = i * GAP + GAP / 2;
          let x = x0, y = y0, wave = 0;
          for (const r of live) {
            const dx = x0 - r.x, dy = y0 - r.y;
            const d = Math.hypot(dx, dy) || 1;
            const front = r.age * SPEED;
            const amp = Math.exp(-r.age * 1.4); // energy fades as it spreads
            const width = 18 + r.age * 40; // the wave gets wider as it travels
            let v = 0;
            for (let k = 0; k < RINGS.length; k++) {
              const dist = d - (front - k * SPACING);
              if (front - k * SPACING < 0) continue;
              v += RINGS[k] * Math.exp(-(dist * dist) / (width * width));
            }
            // the splash: a bright disc right where the drop lands
            v += Math.exp(-r.age * 9) * Math.exp(-(d * d) / 2500);
            v *= amp;
            wave += v;
            x += (dx / d) * v * PUSH;
            y += (dy / d) * v * PUSH;
          }
          wave = Math.min(1, wave * 1.6);
          let a = base[j * cols + i] * fade;
          if (a <= 0.01 && wave <= 0.02) continue;
          a = Math.min(1, Math.max(a, 0.25 * fade) * (1 - wave) + wave);
          const rad = DOT + wave * 1.6;
          // dots shift from violet toward white on the crest
          const c = Math.round(150 + wave * 95), g = Math.round(135 + wave * 105);
          ctx.fillStyle = `rgba(${c},${g},250,${a})`;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ripples.splice(0, ripples.length, ...ripples.filter((r) => (now - r.t0) / 1000 < LIFE));
      if (ripples.length) raf = requestAnimationFrame(draw);
      else raf = 0;
    }

    function onDown(e: PointerEvent) {
      if (reduce) return;
      if ((e.target as HTMLElement).closest("a, button, input, select, textarea")) return;
      const r = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    host.addEventListener("pointerdown", onDown);
    return () => {
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
    };
}

export default function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    return attachDots(canvas, canvas.parentElement!.closest("section") ?? canvas.parentElement!);
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
