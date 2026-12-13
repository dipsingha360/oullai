import type { ReactNode } from "react";

// The tag pill that sits above every section headline (DESIGN.md: "Section headers always
// come in this order: mint tag pill, headline, one-line intro").
// - light: on the light page
// - dark: on dark heroes and panels
// - solid: a white pill, used on lilac cards where the mint outline would get lost

const STYLES = {
  light: { display: "inline-flex", alignItems: "center", border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.06)", color: "#13804d", borderRadius: "999px", padding: "4px 12px", fontSize: "14px", lineHeight: "1.4" },
  dark: { display: "inline-flex", alignItems: "center", border: "1px solid #2fd98a", background: "rgba(47, 217, 138, 0.08)", color: "#4be3a0", borderRadius: "999px", padding: "4px 12px", fontSize: "14px", lineHeight: "1.4" },
  solid: { display: "inline-flex", alignItems: "center", background: "#ffffff", color: "#111111", borderRadius: "999px", padding: "4px 12px", fontSize: "13px", lineHeight: "1.4", boxShadow: "0 1px 2px rgba(0, 0, 0, 0.08)" },
} as const;

export type PillProps = {
  children: ReactNode;
  /** Which background the pill sits on. */
  surface?: "light" | "dark";
  /** White pill for lilac cards. Overrides surface. */
  solid?: boolean;
};

export default function Pill({ children, surface = "light", solid = false }: PillProps) {
  return <span style={STYLES[solid ? "solid" : surface]}>{children}</span>;
}
