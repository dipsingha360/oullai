import type { ReactNode } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon, { Star } from "@/components/ui/Icon";

// A package card for the Pricing page. No price: "Fixed Quote" sits where a price would be
// (DESIGN.md: every project gets a written quote within 24 hours of a call). The lime
// package name, a check list, a short quote and Book a Call. `picked` adds the lime
// "Most Picked" tab and a stronger violet edge; use it on one card only.

export type PricingCardProps = {
  name: string;
  /** Kind of work, e.g. "Design + build". */
  kind: string;
  items: string[];
  quote: string;
  /** Role line under [Client Name]. */
  who: string;
  picked?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  /** Replaces "Fixed Quote" if a real price is ever shown. */
  priceLabel?: ReactNode;
};

export default function PricingCard({ name, kind, items, quote, who, picked = false, ctaLabel = "Book a Call", ctaHref = "/contact", priceLabel = "Fixed Quote" }: PricingCardProps) {
  return (
    <div
      className="rv"
      style={{ position: "relative", borderRadius: "24px", padding: "40px 28px 28px", background: "linear-gradient(180deg, rgba(40, 22, 90, 0.85) 0%, rgba(14, 12, 22, 0.95) 45%, rgba(40, 22, 90, 0.6) 100%)", border: picked ? "1px solid #7c5cff" : "1px solid rgba(108, 59, 255, 0.35)", boxShadow: picked ? "0 0 0 1px rgba(124,92,255,.5), 0 30px 80px -30px rgba(108,59,255,.8)" : "0 30px 60px -40px rgba(108,59,255,.6)", display: "flex", flexDirection: "column", gap: "16px" }}
    >
      {picked && <Badge kind="ribbon" />}
      <span className="rh" style={{ fontSize: "34px", fontWeight: "700", lineHeight: "1.1" }}>{priceLabel}</span>
      <span style={{ color: "#d4d4d8", fontSize: "15px", marginTop: "-8px" }}>{kind}</span>
      <h3 className="rh" style={{ margin: "8px 0 0", fontSize: "30px", fontWeight: "600", color: "#b6f06c" }}>{name}</h3>
      <hr style={{ width: "100%", border: "0", borderTop: "1px solid rgba(255,255,255,.12)", margin: "4px 0" }} />
      <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px" }}>
        {items.map((x) => (
          <li key={x} style={{ display: "flex", gap: "10px", alignItems: "center", color: "#e4e4e7" }}>
            <Icon name="check" size={18} strokeWidth={2.4} />
            {x}
          </li>
        ))}
      </ul>
      <hr style={{ width: "100%", border: "0", borderTop: "1px solid rgba(255,255,255,.12)", margin: "8px 0 0" }} />
      <p style={{ margin: "0", color: "#d4d4d8", fontSize: "14px" }}>{`“${quote}”`}</p>
      <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}>
        <span style={{ width: "32px", height: "32px", borderRadius: "999px", background: "#3a3a42" }}></span>
        <span>
          <b style={{ display: "block" }}>{"[Client Name]"}</b>
          <span style={{ color: "#8a8a93" }}>{who}</span>
        </span>
        <span style={{ marginLeft: "auto" }}>
          <Star />
          <Star />
          <Star />
          <Star />
          <Star />
        </span>
      </span>
      <div style={{ marginTop: "10px" }}>
        <Button href={ctaHref} fullWidth>
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
