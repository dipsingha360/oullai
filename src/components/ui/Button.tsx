import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";

// The violet call-to-action button. Its gradient, white sheen and the edge light that
// follows the cursor come from the .vb class in globals.css (Motion.tsx moves the light).
// The sizes are the four the site uses; the style objects keep the generator's order so
// a page that swaps to <Button> renders the same HTML.

const SIZES = {
  /** 44px, the dock's "Let's Talk" */
  dock: { gap: "8px", height: "44px", padding: "0 22px", borderRadius: "8px", fontSize: "15px" },
  /** 44px, next to a 44px input (newsletter) */
  sm: { gap: "10px", height: "44px", padding: "0 24px", borderRadius: "8px", fontSize: "15px" },
  /** 50px, every section button */
  md: { gap: "10px", height: "50px", padding: "0 24px", borderRadius: "8px", fontSize: "15px" },
  /** 52px, the home hero */
  lg: { gap: "10px", height: "52px", padding: "0 26px", borderRadius: "10px", fontSize: "16px" },
} as const;

export type ButtonSize = keyof typeof SIZES;

export type ButtonProps = {
  children: ReactNode;
  size?: ButtonSize;
  /** Renders a Next.js link when set, otherwise a <button>. */
  href?: string;
  /** The right arrow most buttons end with. */
  arrow?: boolean;
  /** Stretches to the width of its box (package cards). */
  fullWidth?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Shows loadingLabel, disables the button and tells screen readers it is busy. */
  loading?: boolean;
  loadingLabel?: string;
  onClick?: () => void;
  "aria-current"?: "page";
};

export function buttonStyle(size: ButtonSize = "md", fullWidth = false): CSSProperties {
  const s = SIZES[size];
  return {
    ...(fullWidth ? { width: "100%", justifyContent: "center" } : {}),
    display: "inline-flex",
    alignItems: "center",
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    borderRadius: s.borderRadius,
    background: "var(--color-violet)",
    color: "#ffffff",
    fontWeight: "700",
    fontSize: s.fontSize,
    textDecoration: "none",
    whiteSpace: "nowrap",
    ...(size === "md" || size === "sm" ? { boxSizing: "border-box" as const } : {}),
  };
}

export default function Button({
  children,
  size = "md",
  href,
  arrow = true,
  fullWidth = false,
  type = "button",
  disabled = false,
  loading = false,
  loadingLabel = "Sending...",
  onClick,
  "aria-current": current,
}: ButtonProps) {
  const style = buttonStyle(size, fullWidth);
  const content = (
    <>
      {loading ? loadingLabel : children}
      {arrow && " "}
      {arrow && <Icon name="arrow" size={18} strokeWidth={2.2} />}
    </>
  );

  if (href && !disabled) {
    return (
      <Link className="vb" href={href} style={style} onClick={onClick} aria-current={current}>
        {content}
      </Link>
    );
  }
  const off = disabled || loading;
  return (
    <button
      className="vb"
      type={type}
      disabled={off}
      aria-busy={loading || undefined}
      onClick={onClick}
      style={{ ...style, cursor: off ? "not-allowed" : "pointer", fontFamily: "inherit", opacity: off ? 0.6 : undefined }}
    >
      {content}
    </button>
  );
}
