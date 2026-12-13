import Link from "next/link";
import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import ImageSlot from "./ImageSlot";

// Service cards.
// - ServiceCard: a service group on the Services page. Wide photo, big title, short line,
//   two columns of services with arrows and divider lines, then tool avatars.
// - ServiceTile: a small white link card ("Other services" on Pricing): violet icon,
//   title, one line, and "Get a quote →".

const TOOLS = [
  ["Fi", "#1e1e1e"],
  ["Fr", "#0055ff"],
  ["Wf", "#146ef5"],
  ["Cl", "#d97757"],
] as const;

export type ServiceCardProps = {
  title: ReactNode;
  description: ReactNode;
  services: { label: string; href: string }[];
  /** Pastel behind the photo until a real one is in. */
  photoColor?: string;
  photoLabel?: ReactNode;
  /** Shows the round tool avatars (Figma, Framer, Webflow, Claude). */
  tools?: boolean;
};

export default function ServiceCard({ title, description, services, photoColor = "#bfe6ff", photoLabel = "Photo: designer at work", tools = true }: ServiceCardProps) {
  return (
    <article className="rv" style={{ borderRadius: "24px", overflow: "hidden", background: "#fafafa", border: "1px solid #ececef", boxShadow: "0 30px 60px -40px rgba(0, 0, 0, 0.25)" }}>
      <ImageSlot label={photoLabel} background={photoColor} color="#3d3d45" ratio="1080 / 340" radius={0} />
      <div style={{ padding: "48px 52px 44px" }}>
        <h2 className="rh" style={{ margin: "0 0 14px", fontSize: "clamp(28px, 3.06vw, 44px)", fontWeight: "600" }}>{title}</h2>
        <p style={{ margin: "0 0 28px", color: "#5c5c63", fontSize: "15px", maxWidth: "900px" }}>{description}</p>
        <div className="rg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 48px" }}>
          {services.map((s) => (
            <Link key={s.label} href={s.href} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #e4e4e7", color: "#111111", textDecoration: "none", fontSize: "19px" }}>
              {s.label}
              <span style={{ color: "#5c5c63" }}>
                <Icon name="arrow" size={18} strokeWidth={2.2} />
              </span>
            </Link>
          ))}
        </div>
        {tools && (
          <div style={{ display: "flex", marginTop: "28px" }}>
            {TOOLS.map(([t, c], i) => (
              <span key={t} style={{ width: "36px", height: "36px", borderRadius: "999px", background: c, color: "#ffffff", display: "grid", placeItems: "center", fontSize: "11px", fontWeight: "700", marginLeft: i === 0 ? "0" : "-6px", border: "2px solid #fafafa" }}>{t}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export type ServiceTileProps = {
  icon: IconName;
  title: ReactNode;
  children: ReactNode;
  href: string;
  linkLabel?: string;
};

export function ServiceTile({ icon, title, children, href, linkLabel = "Get a quote" }: ServiceTileProps) {
  return (
    <Link className="rv" href={href} style={{ display: "flex", flexDirection: "column", gap: "10px", borderRadius: "18px", padding: "24px", background: "#ffffff", border: "1px solid #ececef", textDecoration: "none", color: "#111111" }}>
      <Icon name={icon} size={30} color="#6c3bff" />
      <b className="rh" style={{ fontSize: "19px", marginTop: "6px" }}>{title}</b>
      <span style={{ color: "#5c5c63", fontSize: "14px" }}>{children}</span>
      <span style={{ marginTop: "auto", display: "inline-flex", gap: "6px", alignItems: "center", color: "#4a28c9", fontWeight: "600", fontSize: "14px" }}>
        {`${linkLabel} `}
        <Icon name="arrow" size={18} strokeWidth={2.2} />
      </span>
    </Link>
  );
}
