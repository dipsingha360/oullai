"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Site-wide motion, matched to the reference site (measured Dec 2026):
// - marquee rows drift at 24px a second and can be dragged
// - violet buttons carry a light on their edge that follows the cursor
// - the AI stages panel builds in when it reaches the middle of the screen
// - case study text darkens from grey to ink as you read (our own design)
const MARQUEE_SPEED = 24; // px per second

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Button edge light: CSS reads --mx/--my (see .vb in globals.css)
    const onMove = (e: PointerEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>(".vb");
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      b.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const onOut = (e: PointerEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>(".vb");
      if (b && !b.contains(e.relatedTarget as Node)) {
        b.style.removeProperty("--mx");
        b.style.removeProperty("--my");
      }
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    cleanups.push(() => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    });

    if (!reduce) {
      // Marquees
      gsap.utils.toArray<HTMLElement>(".mq-row").forEach((row) => {
        const dir = row.classList.contains("rev") ? 1 : -1;
        let x = dir === 1 ? -row.scrollWidth / 2 : 0;
        let dragging = false, lastX = 0;
        const half = () => row.scrollWidth / 2;
        const tick = (_t: number, dt: number) => {
          if (!dragging) x += (dir * MARQUEE_SPEED * dt) / 1000;
          const h = half();
          if (x <= -h) x += h;
          if (x > 0) x -= h;
          row.style.transform = `translate3d(${x}px,0,0)`;
        };
        gsap.ticker.add(tick);
        const down = (e: PointerEvent) => {
          dragging = true; lastX = e.clientX;
          row.setPointerCapture(e.pointerId);
          row.style.cursor = "grabbing";
        };
        const move = (e: PointerEvent) => {
          if (!dragging) return;
          x += e.clientX - lastX; lastX = e.clientX;
        };
        const up = () => { dragging = false; row.style.cursor = "grab"; };
        row.style.cursor = "grab";
        row.style.touchAction = "pan-y";
        row.addEventListener("pointerdown", down);
        row.addEventListener("pointermove", move);
        row.addEventListener("pointerup", up);
        row.addEventListener("pointercancel", up);
        cleanups.push(() => {
          gsap.ticker.remove(tick);
          row.removeEventListener("pointerdown", down);
          row.removeEventListener("pointermove", move);
          row.removeEventListener("pointerup", up);
          row.removeEventListener("pointercancel", up);
        });
      });
    }

    const ctx = gsap.context(() => {
      if (reduce) return;

      // AI stages panel: heading clears from a blur, then the stage cards rise in
      gsap.utils.toArray<HTMLElement>("[data-ai-panel]").forEach((panel) => {
        const head = panel.querySelector("[data-ai-head]");
        const items = panel.querySelectorAll("[data-ai-item]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top center" } });
        if (head) {
          tl.from(head, { autoAlpha: 0, duration: 0.6, ease: "power2.out" })
            .from(head, { rotate: -6, filter: "blur(12px)", duration: 1, ease: "power3.out" }, 0.6);
        }
        tl.from(items, { y: 40, autoAlpha: 0, duration: 0.8, ease: "power2.out", stagger: 0.15 }, 1.25);
      });

      gsap.utils.toArray<HTMLElement>(".ink").forEach((el) => {
        gsap.fromTo(
          el,
          { color: "#c4c4cc" },
          { color: "#111111", ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
        );
      });
    });

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      cleanups.forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
