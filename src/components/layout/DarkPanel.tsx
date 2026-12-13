import type { ReactNode } from "react";
import Backdrop, { Gem } from "./Backdrop";

// A rounded dark panel inset 12px from the page edge (DESIGN.md): mint glow at the top
// centre, violet glow top-right, dot grid at half strength, grain, and the floating gem.

export type DarkPanelProps = {
  children: ReactNode;
  /** Padding top and bottom in px. */
  padding?: number;
  glow?: "panel" | "violet";
  gem?: boolean;
};

export default function DarkPanel({ children, padding = 110, glow = "panel", gem = true }: DarkPanelProps) {
  return (
    <section style={{ padding: "0 12px" }}>
      <div style={{ position: "relative", overflow: "hidden", background: "#0a0a0b", color: "#fafafa", borderRadius: "32px", padding: `${padding}px 0` }}>
        <Backdrop glow={glow} dots="0.45" />
        {gem && <Gem />}
        <div style={{ position: "relative", maxWidth: "1176px", margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>{children}</div>
      </div>
    </section>
  );
}
