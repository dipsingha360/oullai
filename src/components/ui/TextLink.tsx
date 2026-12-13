import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";

// Text links. The site has three kinds:
// - footer: grey link that turns white on hover (.fl in globals.css), for dark footers
// - underline: violet underlined link, like "Book a Call Directly" in the consult panel
// - arrow: violet "Get a quote →" at the bottom of small service cards
// Internal paths ("/pricing") use Next.js links; anything else is a plain <a>.

export type TextLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "footer" | "underline" | "arrow";
  /** Which background the link sits on. Changes the violet shade so it stays readable. */
  surface?: "light" | "dark";
};

export default function TextLink({ children, href, variant = "underline", surface = "light" }: TextLinkProps) {
  const violet = surface === "dark" ? "#b9a3ff" : "#4a28c9";
  let style: CSSProperties | undefined;
  let className: string | undefined;
  let content: ReactNode = children;

  if (variant === "footer") {
    className = "fl";
  } else if (variant === "underline") {
    style = { color: violet, fontWeight: "600", fontSize: "15px", textDecoration: "underline", textUnderlineOffset: "3px" };
  } else {
    style = { display: "inline-flex", gap: "6px", alignItems: "center", color: violet, fontWeight: "600", fontSize: "14px", textDecoration: "none" };
    content = (
      <>
        {children} <Icon name="arrow" size={18} strokeWidth={2.2} />
      </>
    );
  }

  return href.startsWith("/") ? (
    <Link href={href} className={className} style={style}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className} style={style}>
      {content}
    </a>
  );
}
