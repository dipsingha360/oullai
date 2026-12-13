import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumb from "@/components/blocks/Breadcrumb";
import { fluid } from "@/design/tokens";
import Backdrop from "./Backdrop";

// The compact dark hero at the top of every inner page: centred "oullai" wordmark,
// breadcrumb pill, centred headline with a Playfair italic second line, optional intro,
// then anything else (buttons, tabs, a meta row). Rounded 32px at the bottom.

export function Wordmark({ href = "/", color = "#fafafa", size = 26 }: { href?: string; color?: string; size?: number }) {
  return (
    <Link className="rh" href={href} style={{ color, textDecoration: "none", fontSize: `${size}px`, fontWeight: "700", letterSpacing: "-0.03em" }}>
      {"oullai"}
    </Link>
  );
}

export type PageHeroProps = {
  crumbs: { label: string; href?: string }[];
  title: ReactNode;
  intro?: ReactNode;
  /** Under the intro, inside the centred column (buttons, tabs, meta row). */
  children?: ReactNode;
  /** Under the centred column, full width (a mockup, logo strip). */
  after?: ReactNode;
  /** Full violet wash instead of the top glow (service detail pages). */
  full?: boolean;
  /** Bottom padding in px. */
  paddingBottom?: number;
  titleSize?: number;
  titleMaxWidth?: number;
};

export default function PageHero({ crumbs, title, intro, children, after, full = false, paddingBottom = 88, titleSize = 56, titleMaxWidth = 860 }: PageHeroProps) {
  return (
    <section style={{ position: "relative", overflow: "hidden", background: "#0a0a0b", color: "#fafafa", borderRadius: "0 0 32px 32px", padding: `28px 0 ${paddingBottom}px` }}>
      <Backdrop glow={full ? "full" : "hero"} />
      <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
        <Wordmark />
      </div>
      <div className="up" style={{ position: "relative", maxWidth: "1176px", margin: "0 auto", padding: "0 24px", boxSizing: "border-box", paddingTop: "40px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px" }}>
        <Breadcrumb items={crumbs} />
        <h1 className="rh" style={{ margin: "0", maxWidth: `${titleMaxWidth}px`, fontSize: fluid(titleSize), lineHeight: "1.14", fontWeight: "600", letterSpacing: "-0.015em" }}>{title}</h1>
        {intro && <p style={{ margin: "0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.6", color: "#d4d4d8" }}>{intro}</p>}
        {children}
      </div>
      {after}
    </section>
  );
}
