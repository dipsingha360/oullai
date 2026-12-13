import type { CSSProperties, ReactNode } from "react";

// The page column. DESIGN.md: 1040px for text-led sections, 1176px for wide ones, 880px
// for reading. 24px side padding on every size.

const WIDTHS = { text: "1040px", wide: "1176px", reading: "880px" } as const;

export type ContainerProps = {
  children: ReactNode;
  size?: keyof typeof WIDTHS;
  /** Lifts the content above absolutely placed backgrounds (glows, dots). */
  relative?: boolean;
  /** Extra layout on the same box (flex, grid). */
  style?: CSSProperties;
  className?: string;
};

export default function Container({ children, size = "wide", relative = false, style, className }: ContainerProps) {
  return (
    <div className={className} style={{ ...(relative ? { position: "relative" as const } : {}), maxWidth: WIDTHS[size], margin: "0 auto", padding: "0 24px", boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );
}
