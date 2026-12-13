import type { CSSProperties, ReactNode } from "react";

// Card grids. On tablets (960px and under) grids fold to two columns and on phones
// (640px and under) to one; the .rg class in globals.css does that. Gaps of 100px and
// more shrink to 32px on small screens (.rgap).

export type GridProps = {
  children: ReactNode;
  /** A number of equal columns, or any grid-template-columns value ("1fr 1.1fr"). */
  cols?: number | string;
  /** CSS gap, e.g. "28px" or "56px 32px". */
  gap?: string;
  align?: CSSProperties["alignItems"];
  style?: CSSProperties;
};

export default function Grid({ children, cols = 3, gap = "28px", align, style }: GridProps) {
  const template = typeof cols === "number" ? `repeat(${cols}, minmax(0, 1fr))` : cols;
  const className = /\b\d{3}px/.test(gap) ? "rg rgap" : "rg";
  return (
    <div className={className} style={{ display: "grid", gridTemplateColumns: template, gap, ...(align ? { alignItems: align } : {}), ...style }}>
      {children}
    </div>
  );
}
