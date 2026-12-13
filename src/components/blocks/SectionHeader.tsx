import type { ReactNode } from "react";
import Pill from "@/components/ui/Pill";
import { fluid } from "@/design/tokens";

// Every section opens the same way: mint tag pill, headline, one-line intro (DESIGN.md).
// Headlines are Title Case with 1 to 3 words in the Playfair italic accent; wrap those in
// <Accent>. The headline scales down on phones (see fluid() in tokens.ts).

/** Playfair Display bold italic accent words inside a headline. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="pf">{children}</span>;
}

export type HeadingProps = {
  children: ReactNode;
  dark?: boolean;
  center?: boolean;
  /** Font size at full width in px. 48 for sections, 46 inside dark panels, 44 for smaller blocks. */
  size?: number;
  maxWidth?: number;
};

/** The section headline on its own (h2). */
export function Heading({ children, dark = false, center = false, size = 48, maxWidth = 760 }: HeadingProps) {
  return (
    <h2
      className="rh rv"
      style={{ margin: center ? "0 auto" : "0", maxWidth: `${maxWidth}px`, textAlign: center ? "center" : "left", fontSize: fluid(size), lineHeight: "1.15", fontWeight: "600", letterSpacing: "-0.01em", color: dark ? "#fafafa" : "#111111" }}
    >
      {children}
    </h2>
  );
}

export type SectionHeaderProps = {
  /** Text in the mint tag pill. Leave empty for no pill. */
  tag?: string;
  title: ReactNode;
  /** One-line intro under the headline. */
  intro?: ReactNode;
  dark?: boolean;
  /** Centred (default) or left-aligned. */
  center?: boolean;
  /** Space under the header in px. */
  spaceBelow?: number;
  size?: number;
  maxWidth?: number;
  /** Something on the right, level with the headline's last line (a button or a demo badge). Forces left alignment. */
  right?: ReactNode;
};

export default function SectionHeader({ tag, title, intro, dark = false, center = true, spaceBelow = 56, size = 48, maxWidth = 760, right }: SectionHeaderProps) {
  const inner = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: center ? "center" : "flex-start", gap: "18px" }}>
      {tag && <Pill surface={dark ? "dark" : "light"}>{tag}</Pill>}
      <Heading dark={dark} center={center} size={size} maxWidth={maxWidth}>
        {title}
      </Heading>
      {intro && (
        <p style={{ margin: "0", maxWidth: "680px", fontSize: "17px", lineHeight: "1.6", color: dark ? "#a1a1aa" : "#5c5c63", textAlign: center ? "center" : "left" }}>{intro}</p>
      )}
    </div>
  );
  if (right) {
    return (
      <div className="rf" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px", marginBottom: `${spaceBelow}px` }}>
        {inner}
        {right}
      </div>
    );
  }
  return <div style={{ marginBottom: `${spaceBelow}px` }}>{inner}</div>;
}
