import type { ReactNode } from "react";

// A client story: quote and name on the left, a photo or video slot on a warm pastel on
// the right with a play button. Shown in a sideways row. Until real clients exist the
// name sits in [brackets] next to a Demo badge (DESIGN.md: never invent proof).

export type StoryCardProps = {
  quote: ReactNode;
  name: string;
  role: string;
  /** Pastel behind the photo or video. */
  color?: string;
  dark?: boolean;
  mediaLabel?: ReactNode;
};

export default function StoryCard({ quote, name, role, color = "#f3d9bf", dark = false, mediaLabel = "Client photo or video" }: StoryCardProps) {
  return (
    <figure className="rg rv rw" style={{ flex: "none", width: "640px", margin: "0", display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: "22px", overflow: "hidden", background: dark ? "#141418" : "#ffffff", border: dark ? "1px solid #26262b" : "1px solid #ececef" }}>
      <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <span className="pf" aria-hidden="true" style={{ fontSize: "clamp(38px, 4.44vw, 64px)", lineHeight: "0.6", color: dark ? "#fafafa" : "#111111" }}>{"“"}</span>
        <blockquote style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: dark ? "#d4d4d8" : "#3d3d45" }}>{quote}</blockquote>
        <figcaption style={{ marginTop: "auto" }}>
          <b className="rh" style={{ display: "block", fontSize: "17px", color: dark ? "#fafafa" : "#111111" }}>{name}</b>
          <span style={{ fontSize: "14px", color: dark ? "#a1a1aa" : "#5c5c63" }}>{role}</span>
        </figcaption>
      </div>
      <div data-picture-slot="" style={{ background: color, display: "grid", placeItems: "center", color: "#3d3d45", fontSize: "13px", minHeight: "360px", position: "relative" }}>
        {mediaLabel}
        <span aria-hidden="true" style={{ position: "absolute", width: "56px", height: "56px", borderRadius: "999px", background: "rgba(255, 255, 255, 0.55)", bottom: "24px", right: "24px", display: "grid", placeItems: "center" }}>{"▶"}</span>
      </div>
    </figure>
  );
}
