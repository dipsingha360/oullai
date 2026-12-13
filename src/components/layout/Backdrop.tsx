import type { CSSProperties } from "react";
import DotField from "@/components/motion/DotField";

// The texture stack every dark surface shares (DESIGN.md "Background texture"):
// 1. a breathing violet (or mint) glow, 2. the live dot grid with the water-drop click,
// 3. a film-grain noise layer. Put it first inside a position: relative box.

export const GLOWS = {
  /** Inner page hero: violet from the top edge, softer violet along the bottom. */
  hero: "radial-gradient(ellipse 75% 85% at 50% -25%, var(--color-violet) 0%, rgba(76, 40, 190, 0.6) 38%, rgba(10, 10, 11, 0) 75%), radial-gradient(ellipse 60% 40% at 50% 115%, rgba(108, 59, 255, 0.55) 0%, rgba(10, 10, 11, 0) 70%)",
  /** Service detail hero: a full violet wash that fades to black. */
  full: "radial-gradient(ellipse 90% 80% at 50% 0%, var(--color-violet) 0%, rgba(76, 40, 190, 0.75) 40%, rgba(24, 14, 60, 0.9) 75%, #0a0a0b 100%)",
  /** Dark panel: mint at the top centre, violet in the top-right corner. */
  panel: "radial-gradient(ellipse 55% 35% at 50% 0%, rgba(47, 217, 138, 0.22) 0%, rgba(10, 10, 11, 0) 70%), radial-gradient(ellipse 40% 40% at 100% 0%, rgba(108, 59, 255, 0.35) 0%, rgba(10, 10, 11, 0) 70%)",
  /** Dark panel, violet only. */
  violet: "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(108, 59, 255, 0.4) 0%, rgba(10, 10, 11, 0) 70%)",
  /** Consultation panel: violet bottom-left, mint top-right. */
  consult: "radial-gradient(ellipse 50% 70% at 0% 100%, rgba(108, 59, 255, 0.45) 0%, rgba(10, 10, 11, 0) 70%), radial-gradient(ellipse 40% 40% at 100% 0%, rgba(47, 217, 138, 0.18) 0%, rgba(10, 10, 11, 0) 70%)",
} as const;

export function Noise() {
  return (
    <svg aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.2", mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="oul-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#oul-noise)" />
    </svg>
  );
}

/** The iridescent gem that floats at the top-right edge of dark panels. */
export function Gem({ right = "-40px", top = "-40px", size = 160 }: { right?: string; top?: string; size?: number }) {
  return (
    <div className="float" aria-hidden="true" style={{ position: "absolute", right, top, width: `${size}px`, height: `${size}px`, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: "14%", transform: "rotate(32deg)", borderRadius: "26%", background: "conic-gradient(from 210deg, #3b1fd1, #6c3bff, #2fd98a, #bfe6ff, #ff7ad9, #6c3bff, #1b0f6b, #3b1fd1)", boxShadow: "inset 0 0 22px rgba(255, 255, 255, 0.55), 0 0 60px rgba(108, 59, 255, 0.45)" }}></div>
      <div style={{ position: "absolute", inset: "30%", transform: "rotate(32deg)", borderRadius: "22%", background: "linear-gradient(135deg, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0) 60%)", mixBlendMode: "screen" }}></div>
    </div>
  );
}

export type BackdropProps = {
  glow?: keyof typeof GLOWS;
  /** Dot grid strength, 0 to 1. Omit for full strength. */
  dots?: string;
};

export default function Backdrop({ glow = "hero", dots }: BackdropProps) {
  const dotStyle: CSSProperties = dots ? { position: "absolute", inset: "0", opacity: dots } : { position: "absolute", inset: "0" };
  return (
    <>
      <div className="glow" aria-hidden="true" style={{ position: "absolute", inset: "0", background: GLOWS[glow] }}></div>
      <DotField style={dotStyle} />
      <Noise />
    </>
  );
}
