import type { ReactNode } from "react";

// Small rounded labels. The pages repeat two kinds inline:
// - "eyebrow" pills above section headings (mint outline, about 50 copies)
// - "demo" badges that flag placeholder content (grey, about 20 copies)
// Each comes in a light and a dark version depending on the section behind it.

const TONES = {
  eyebrow: {
    light: { border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.06)", color: "#13804d" },
    dark: { border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.08)", color: "#4be3a0" },
  },
  demo: {
    light: { background: "#ececef", color: "#5c5c63" },
    dark: { background: "#26262b", color: "#d4d4d8" },
  },
} as const;

const SHAPES = {
  eyebrow: { padding: "4px 12px", fontSize: 14, lineHeight: 1.4 },
  demo: { padding: "3px 10px", fontSize: 11, fontWeight: 600, letterSpacing: ".05em", textTransform: "uppercase" as const, lineHeight: 1.5 },
};

export type PillProps = {
  children: ReactNode;
  kind?: keyof typeof TONES;
  /** Use "dark" on the near-black sections. */
  surface?: "light" | "dark";
};

export default function Pill({ children, kind = "eyebrow", surface = "light" }: PillProps) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", borderRadius: 999, ...SHAPES[kind], ...TONES[kind][surface] }}>
      {children}
    </span>
  );
}
