import Link from "next/link";
import type { ReactNode } from "react";

// The violet call-to-action button. The pages repeat this markup inline about 30 times
// with three sizes (44px in the dock, 50px in sections, 52px in the hero). This component
// captures it as it is today, so it can be checked in Storybook before pages switch to it.
// The gradient, edge light and hover come from the .vb class in globals.css.

const SIZES = {
  sm: { height: 44, padding: "0 22px", borderRadius: 8, fontSize: 15, gap: 8 },
  md: { height: 50, padding: "0 24px", borderRadius: 8, fontSize: 15, gap: 10 },
  lg: { height: 52, padding: "0 26px", borderRadius: 10, fontSize: 16, gap: 10 },
} as const;

export type ButtonProps = {
  children: ReactNode;
  /** sm = dock, md = most sections, lg = hero */
  size?: keyof typeof SIZES;
  /** Renders a Next.js link when set, otherwise a plain button element. */
  href?: string;
  /** Shows the right arrow most buttons on the site end with. */
  arrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Button({ children, size = "md", href, arrow = true, type = "button", disabled, onClick }: ButtonProps) {
  const style = {
    ...SIZES[size],
    display: "inline-flex",
    alignItems: "center",
    background: "var(--color-violet)",
    color: "#ffffff",
    fontWeight: 700,
    fontFamily: "inherit",
    textDecoration: "none",
    whiteSpace: "nowrap" as const,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : undefined,
  };
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );

  if (href) {
    return (
      <Link className="vb" href={href} style={style} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button className="vb" type={type} disabled={disabled} onClick={onClick} style={style}>
      {content}
    </button>
  );
}
