import type { ReactNode } from "react";
import HeroDots from "@/components/motion/HeroDots";
import Button from "@/components/ui/Button";

// The home page hero: violet glow from the top, the live dot grid (click for the water
// drop), grain, the wordmark, a review line, a small real H1, the big headline with
// Playfair accents and three round icons, a tagline pill, Let's Talk, then a sideways
// row of project shots that drifts and can be dragged (Motion.tsx).

export type Shot = { label: string; width: number; background: string; color: string };

const DEFAULT_SHOTS: Shot[] = [
    { label: "Project shot", width: 300, background: "#1c1a2b", color: "#a1a1aa" },
    { label: "Brand shot", width: 180, background: "#ffd36b", color: "#111111" },
    { label: "Website shot", width: 380, background: "#26222f", color: "#a1a1aa" },
    { label: "App shot", width: 180, background: "#bfe6ff", color: "#111111" },
    { label: "Project shot", width: 300, background: "#1c1a2b", color: "#a1a1aa" },
];

const DEFAULT_TITLE = <>{"We "}<span className="pf">{"Design"}</span>{" Brands & Products That "}<span style={{ display: "inline-flex", verticalAlign: "middle", margin: "0 6px" }}><span style={{ width: "52px", height: "52px", borderRadius: "999px", border: "3px solid #0a0a0b", background: "#bfe6ff", display: "grid", placeItems: "center", marginLeft: "0", color: "#111111" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /></svg></span><span style={{ width: "52px", height: "52px", borderRadius: "999px", border: "3px solid #0a0a0b", background: "#e2ffb8", display: "grid", placeItems: "center", marginLeft: "-14px", color: "#111111" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /></svg></span><span style={{ width: "52px", height: "52px", borderRadius: "999px", border: "3px solid #0a0a0b", background: "#ffd36b", display: "grid", placeItems: "center", marginLeft: "-14px", color: "#111111" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span></span>{" "}<span className="pf">{"Grow"}</span></>;

export type HomeHeroProps = {
  /** The small real H1 above the headline (for search engines and screen readers). */
  eyebrow?: string;
  /** The big headline (an h2). Wrap accent words in <span className="pf">. */
  title?: ReactNode;
  tagline?: string;
  rating?: string;
  reviews?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Labels of the picture slots in the drifting row. The row repeats them twice so it can loop. */
  shots?: Shot[];
};

export default function HomeHero({
  eyebrow = "AI-Powered Design Studio for Startups & Small Businesses",
  title = DEFAULT_TITLE,
  tagline = "Human-Crafted Design + AI-Powered Speed",
  rating = "[4.9]",
  reviews = "[00]",
  ctaLabel = "Let's Talk",
  ctaHref = "/contact",
  shots = DEFAULT_SHOTS,
}: HomeHeroProps) {
  return (
    <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0a0b", color: "#fafafa", padding: "28px 0 120px" }}><div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(ellipse 80% 70% at 50% -10%, var(--color-violet) 0%, rgba(76, 40, 190, 0.55) 35%, rgba(10, 10, 11, 0) 72%)" }}></div><HeroDots /><svg aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.22", mixBlendMode: "overlay", pointerEvents: "none" }}><filter id="oul-noise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#oul-noise)" /></svg><div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto", padding: "0 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}><a className="rh" href="#top" style={{ color: "#fafafa", textDecoration: "none", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.02em" }}>{"oullai"}</a><div style={{ marginTop: "36px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}><div style={{ display: "flex", gap: "2px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" /></svg></div><div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#d4d4d8" }}><b style={{ color: "#fafafa" }}>{rating}</b>{` from ${reviews} client reviews `}<span style={{ background: "#26262b", color: "#d4d4d8", borderRadius: "999px", padding: "3px 10px", fontSize: "12px", fontWeight: "600", letterSpacing: ".04em", textTransform: "uppercase" }}>{"Demo"}</span></div></div><h1 className="rh" style={{ margin: "22px 0 0", fontSize: "20px", lineHeight: "1.2", fontWeight: "700", color: "#fafafa" }}>{eyebrow}</h1><h2 className="rh" style={{ margin: "18px 0 0", maxWidth: "980px", fontSize: "clamp(44px, 6.4vw, 80px)", lineHeight: "1.12", fontWeight: "700", letterSpacing: "-0.01em" }}>{title}</h2><span style={{ marginTop: "26px", display: "inline-flex", border: "1px solid #3a3a42", background: "rgba(10, 10, 11, 0.6)", borderRadius: "999px", padding: "6px 14px", fontSize: "14px", color: "#e4e4e7" }}>{tagline}</span><div style={{ marginTop: "32px" }}><Button href={ctaHref} size="lg">{ctaLabel}</Button></div></div><div className="mq" style={{ position: "relative", marginTop: "72px", overflow: "hidden" }}><div className="mq-row" style={{ display: "flex", gap: "16px", width: "max-content", paddingRight: "16px" }}>{[...shots, ...shots].map((s, n) => (<div key={n} className={s.width >= 300 ? "rw" : undefined} data-picture-slot="" style={{ flex: "0 0 auto", width: `${s.width}px`, height: "230px", borderRadius: "16px", background: s.background, display: "grid", placeItems: "center", color: s.color, fontSize: "13px" }}>{s.label}</div>))}</div></div></section>
  );
}
