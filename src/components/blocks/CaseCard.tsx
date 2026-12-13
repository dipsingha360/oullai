import Link from "next/link";
import type { ReactNode } from "react";
import ImageSlot from "./ImageSlot";

// A project in the Projects grid: cover image (16px radius), "Name: What Changed" title,
// a two-line description and one grey industry chip. The whole card is one link.

export type CaseCardProps = {
  href: string;
  /** "Ledgerly: Budgeting App People Keep Using" */
  title: ReactNode;
  description: ReactNode;
  industry: string;
  /** Pastel behind the cover until a real image is in. */
  coverColor?: string;
  coverLabel?: ReactNode;
};

export default function CaseCard({ href, title, description, industry, coverColor = "#e9e9ee", coverLabel = "Project cover" }: CaseCardProps) {
  return (
    <Link className="rv" href={href} style={{ display: "flex", flexDirection: "column", gap: "16px", textDecoration: "none", color: "#111111" }}>
      <ImageSlot label={coverLabel} background={coverColor} color="#3d3d45" ratio="16 / 11" radius={16} />
      <h3 className="rh" style={{ margin: "4px 0 0", fontSize: "24px", lineHeight: "1.3", fontWeight: "600" }}>{title}</h3>
      <p style={{ margin: "0", color: "#5c5c63", fontSize: "15px", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>{description}</p>
      <span className="chip" style={{ alignSelf: "flex-start" }}>{industry}</span>
    </Link>
  );
}
