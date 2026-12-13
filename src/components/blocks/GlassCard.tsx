import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";

// Cards for dark panels: dark-to-violet gradient fill, violet hairline, lighter top edge.
// - large (default): 44px icon, 22px title, used in "How we work" grids
// - small: 30px icon, 19px title, used for numbered steps like "What happens after you book"

export type GlassCardProps = {
  icon: IconName;
  title: ReactNode;
  children: ReactNode;
  size?: "large" | "small";
  /** Anything under the text (a link, chips). Large cards only. */
  extra?: ReactNode;
};

export default function GlassCard({ icon, title, children, size = "large", extra }: GlassCardProps) {
  if (size === "small") {
    return (
      <div className="rv" style={{ borderRadius: "18px", padding: "24px", border: "1px solid rgba(108,59,255,.45)", background: "rgba(20, 18, 30, .7)", display: "flex", flexDirection: "column", gap: "10px" }}>
        <Icon name={icon} size={30} />
        <b className="rh" style={{ fontSize: "19px", marginTop: "8px" }}>{title}</b>
        <p style={{ margin: "0", color: "#a1a1aa", fontSize: "14px" }}>{children}</p>
      </div>
    );
  }
  return (
    <div
      className="rv"
      style={{ position: "relative", borderRadius: "24px", padding: "32px 28px 36px", background: "linear-gradient(180deg, rgba(24, 22, 34, 0.95) 0%, rgba(42, 24, 92, 0.55) 100%)", border: "1px solid rgba(108, 59, 255, 0.28)", boxShadow: "inset 0 1px 0 rgba(155, 123, 255, 0.45), 0 30px 60px -30px rgba(108, 59, 255, 0.5)", display: "flex", flexDirection: "column", gap: "14px" }}
    >
      <span style={{ color: "#fafafa" }}>
        <Icon name={icon} size={44} />
      </span>
      <h3 className="rh" style={{ margin: "14px 0 0", fontSize: "22px", lineHeight: "1.25", fontWeight: "600" }}>{title}</h3>
      <p style={{ margin: "0", color: "#c4c4cc", fontSize: "15px", lineHeight: "1.6" }}>{children}</p>
      {extra}
    </div>
  );
}
