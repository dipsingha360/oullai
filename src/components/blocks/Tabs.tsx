"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

// Tabs in the style of the Pricing hero, on dark backgrounds.
// - segmented: the category bar (one dark rounded tray, violet active tab)
// - pills: the size row (outlined pills, violet active pill)
// Arrow keys move between tabs, Home and End jump to the ends (WAI-ARIA tabs pattern).
// Give items a `content` to render panels under the tabs; leave it out for a filter row.

export type TabItem = { label: string; content?: ReactNode };

export type TabsProps = {
  items: TabItem[];
  /** Names the tab list for screen readers, e.g. "Project type". */
  label: string;
  variant?: "segmented" | "pills";
  defaultIndex?: number;
  onChange?: (index: number) => void;
};

export default function Tabs({ items, label, variant = "segmented", defaultIndex = 0, onChange }: TabsProps) {
  const [active, setActive] = useState(defaultIndex);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const seg = variant === "segmented";

  const pick = (i: number) => {
    setActive(i);
    onChange?.(i);
    refs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const n = items.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      pick(next);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
        style={seg ? { display: "flex", gap: "4px", background: "rgba(255,255,255,.05)", border: "1px solid #26262b", borderRadius: "12px", padding: "5px" } : { display: "flex", gap: "8px" }}
      >
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              className="oul-tab"
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={it.content !== undefined ? `${id}-panel-${i}` : undefined}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                height: seg ? "40px" : "34px",
                padding: seg ? "0 16px" : "0 14px",
                borderRadius: "8px",
                fontSize: seg ? "14px" : "13px",
                fontFamily: "inherit",
                cursor: "pointer",
                whiteSpace: "nowrap",
                border: !seg && !on ? "1px solid #3a3a42" : "0",
                background: on ? "var(--color-violet)" : "transparent",
                color: on ? "#ffffff" : "#d4d4d8",
                fontWeight: seg && on ? 600 : 400,
              }}
            >
              {it.label}
            </button>
          );
        })}
      </div>
      {items.map((it, i) =>
        it.content !== undefined ? (
          <div key={i} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} tabIndex={0}>
            {it.content}
          </div>
        ) : null,
      )}
    </div>
  );
}
