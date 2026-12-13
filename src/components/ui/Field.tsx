"use client";

import { useId, type CSSProperties, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import Icon from "./Icon";

// Form fields in the style of the inquiry form: a Red Hat label above a borderless field
// with a single grey underline. Every field has a visible label (DESIGN.md accessibility).
// States: focus (violet underline + the site's focus ring), error (red underline and
// message), success (green underline and message), disabled (faded, no pointer).

export type FieldState = "default" | "error" | "success";

type Common = {
  /** The visible label. Always set one. */
  label: string;
  /** Adds an asterisk to the label and the required attribute to the field. */
  required?: boolean;
  /** A short hint under the field. */
  hint?: string;
  state?: FieldState;
  /** Shown under the field when state is "error" or "success". */
  message?: string;
  /** "card" is the white form card (15px labels), "plain" the contact page form (16px). */
  size?: "card" | "plain";
  /** Spans both columns when the field sits in the two-column form grid. */
  wide?: boolean;
};

const LINE = { default: "#d4d4d8", error: "#b42318", success: "#13804d" };

export const fieldStyle = (state: FieldState = "default"): CSSProperties => ({
  width: "100%",
  border: 0,
  borderBottom: `1px solid ${LINE[state]}`,
  borderRadius: 0,
  padding: "6px 0 12px",
  background: "transparent",
  color: "#111111",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
});

function Shell({ label, required, hint, state = "default", message, size = "card", wide = true, id, children }: Common & { id: string; children: ReactNode }) {
  const note = state !== "default" && message ? message : hint;
  return (
    <label className="oul-field" data-state={state} style={{ display: "flex", flexDirection: "column", gap: 8, gridColumn: wide ? "1 / -1" : undefined }}>
      <span className="rh" style={{ fontSize: size === "card" ? 15 : 16, fontWeight: 600, color: "#111111" }}>
        {label}
        {required && "*"}
      </span>
      {children}
      {note && (
        <span id={`${id}-note`} role={state === "error" ? "alert" : undefined} style={{ fontSize: 14, color: state === "error" ? LINE.error : state === "success" ? LINE.success : "#5c5c63" }}>
          {note}
        </span>
      )}
    </label>
  );
}

function aria(id: string, c: Common) {
  const note = (c.state !== "default" && c.message) || c.hint;
  return { "aria-invalid": c.state === "error" || undefined, "aria-describedby": note ? `${id}-note` : undefined };
}

export type InputProps = Common & Omit<InputHTMLAttributes<HTMLInputElement>, "size">;

export function Input({ label, required, hint, state = "default", message, size, wide, style, ...rest }: InputProps) {
  const id = useId();
  const c = { label, required, hint, state, message, size, wide };
  return (
    <Shell {...c} id={id}>
      <input required={required} {...aria(id, c)} {...rest} style={{ ...fieldStyle(state), ...style }} />
    </Shell>
  );
}

export type TextareaProps = Common & TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ label, required, hint, state = "default", message, size, wide, style, rows = 3, ...rest }: TextareaProps) {
  const id = useId();
  const c = { label, required, hint, state, message, size, wide };
  return (
    <Shell {...c} id={id}>
      <textarea required={required} rows={rows} {...aria(id, c)} {...rest} style={{ ...fieldStyle(state), resize: "vertical", ...style }} />
    </Shell>
  );
}

export type SelectProps = Common &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
    options: readonly string[];
    /** The first, empty choice ("Pick a range"). */
    placeholder?: string;
    /** Makes the placeholder unselectable once something is picked. */
    placeholderDisabled?: boolean;
  };

export function Select({ label, required, hint, state = "default", message, size, wide, style, options, placeholder, placeholderDisabled, defaultValue = "", ...rest }: SelectProps) {
  const id = useId();
  const c = { label, required, hint, state, message, size, wide };
  return (
    <Shell {...c} id={id}>
      <select required={required} defaultValue={defaultValue} {...aria(id, c)} {...rest} style={{ ...fieldStyle(state), ...style }}>
        {placeholder !== undefined && (
          <option value="" disabled={placeholderDisabled}>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Shell>
  );
}

/** The boxed email input from the newsletter row: 44px, 8px radius, mail icon. */
export function EmailInput({ label = "Email address", placeholder = "Your email here", state = "default", ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label?: string; state?: FieldState }) {
  return (
    <label className="oul-box" data-state={state} style={{ display: "inline-flex", alignItems: "center", gap: 8, width: 280, maxWidth: "100%", height: 44, padding: "0 14px", border: `1px solid ${state === "default" ? "#e4e4e7" : LINE[state]}`, borderRadius: 8, background: "#ffffff", color: "#8a8a93" }}>
      <Icon name="mail" size={16} />
      <span className="sr-only">{label}</span>
      <input name="email" type="email" required placeholder={placeholder} aria-invalid={state === "error" || undefined} {...rest} style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", fontSize: 14, fontFamily: "inherit", color: "#111111" }} />
    </label>
  );
}
