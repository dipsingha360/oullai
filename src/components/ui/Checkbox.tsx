"use client";

import type { InputHTMLAttributes, ReactNode } from "react";

// A checkbox in the form style: 20px box with the button's 6px-ish rounding, grey line,
// violet fill and white tick when checked. The site has no checkbox yet; this one is
// built only from existing tokens (violet, line #d4d4d8, error red, focus ring).
// The real <input> stays in the page (visually hidden) so keyboard and screen readers work.

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  /** Shows a red box and the message below. */
  error?: string;
  surface?: "light" | "dark";
};

export default function Checkbox({ label, error, surface = "light", disabled, ...rest }: CheckboxProps) {
  const ink = surface === "dark" ? "#d4d4d8" : "#3d3d45";
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      <label className="oul-check" data-error={error ? "" : undefined} style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 44, fontSize: 15, color: ink, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1 }}>
        <input type="checkbox" className="sr-only" disabled={disabled} aria-invalid={error ? true : undefined} {...rest} />
        <span className="oul-check-box" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5 9-10" />
          </svg>
        </span>
        {label}
      </label>
      {error && (
        <span role="alert" style={{ fontSize: 14, color: "#b42318" }}>
          {error}
        </span>
      )}
    </span>
  );
}
