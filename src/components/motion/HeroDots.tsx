"use client";

import { useEffect, useRef } from "react";

// Hero background: a fine dot grid in soft violet that fades toward the bottom.
// Clicking anywhere on the hero sends a ring of brighter, larger dots outward.
const GAP = 11.5; // px between dot centres
const DOT = 1.4; // dot radius
const RING_SPEED = 300; // px per second
const RING_LIFE = 1.1; // seconds
const RING_WIDTH = 46; // px

type Ripple = { x: number; y: number; t0: number };

export default function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!.closest("section") ?? canvas.parentElement!;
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
      base = Array.from({ length: cols * rows }, () => (Math.random() < 0.35 ? 0 : 0.15 + Math.random() * 0.6));
      draw(performance.now());
    }

    function draw(now: number) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / GAP), rows = Math.ceil(h / GAP);
      const live = ripples.map((r) => ({ ...r, age: (now - r.t0) / 1000 })).filter((r) => r.age < RING_LIFE);
      for (let j = 0; j < rows; j++) {
        const y = j * GAP + GAP / 2;
        const fade = Math.max(0, 1 - y / (h * 0.92)); // grid fades out toward the bottom
        for (let i = 0; i < cols; i++) {
          const x = i * GAP + GAP / 2;
          let a = base[j * cols + i] * fade;
          let boost = 0;
          for (const r of live) {
            const d = Math.hypot(x - r.x, y - r.y);
            const front = r.age * RING_SPEED;
            const k = 1 - Math.abs(d - front) / RING_WIDTH;
            if (k > 0) boost = Math.max(boost, k * (1 - r.age / RING_LIFE));
          }
          if (a <= 0.01 && boost <= 0.01) continue;
          a = Math.min(1, a + boost * 0.9);
          const rad = DOT + boost * 1.4;
          // dots shift from violet toward white inside the ring
          const c = Math.round(150 + boost * 105), g = Math.round(135 + boost * 120);
          ctx.fillStyle = `rgba(${c},${g},250,${a})`;
          ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        }
      }
      ripples.splice(0, ripples.length, ...ripples.filter((r) => (now - r.t0) / 1000 < RING_LIFE));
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
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
