"use client";

import { cloneElement, useId, useState, type ReactElement, type ReactNode } from "react";

// A short hint that appears above an element on hover and keyboard focus, and hides on
// Escape. Styled like the dock's More menu (near-black, #26262b line, dock shadow) with
// an 8px radius and 13px text so it reads as a hint, not a menu.

export type TooltipProps = {
  /** The hint text. Keep it to one short line. */
  content: ReactNode;
  /** The element that shows the hint. It should be focusable (a button or link). */
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: "top" | "bottom";
  /** Forces it open, for docs and tests. */
  open?: boolean;
};

export default function Tooltip({ content, children, side = "top", open }: TooltipProps) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const visible = open ?? shown;
  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setShown(true)}
      onMouseLeave={() => setShown(false)}
      onFocus={() => setShown(true)}
      onBlur={() => setShown(false)}
      onKeyDown={(e) => e.key === "Escape" && setShown(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span
        id={id}
        role="tooltip"
        style={{
          position: "absolute",
          left: "50%",
          [side === "top" ? "bottom" : "top"]: "calc(100% + 8px)",
          transform: "translateX(-50%)",
          zIndex: 60,
          whiteSpace: "nowrap",
          background: "#0a0a0b",
          color: "#fafafa",
          border: "1px solid #26262b",
          borderRadius: 8,
          padding: "6px 10px",
          fontSize: 13,
          lineHeight: 1.4,
          boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.6)",
          pointerEvents: "none",
          opacity: visible ? 1 : 0,
          visibility: visible ? "visible" : "hidden",
          transition: "opacity 0.15s ease-out",
        }}
      >
        {content}
      </span>
    </span>
  );
}
