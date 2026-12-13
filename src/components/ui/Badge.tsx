import type { ReactNode } from "react";

// Small labels that are not section tags.
// - demo: flags placeholder content until real work exists (DESIGN.md: "Never invent proof")
// - step: the violet "Step 1" pill on step cards
// - chip: grey label for industries and tasks (.chip in globals.css)
// - ribbon: the lime "Most Picked" tab that hangs off the top of a package card

export type BadgeProps = {
  kind?: "demo" | "step" | "chip" | "ribbon";
  /** Text. The demo badge defaults to "Demo content". */
  children?: ReactNode;
  /** Only the demo badge has a dark version. */
  surface?: "light" | "dark";
};

export default function Badge({ kind = "demo", children, surface = "light" }: BadgeProps) {
  if (kind === "chip") return <span className="chip">{children}</span>;
  if (kind === "step") {
    return <span style={{ background: "var(--color-violet)", color: "#ffffff", borderRadius: "999px", padding: "3px 12px", fontSize: "14px", fontWeight: "600" }}>{children}</span>;
  }
  if (kind === "ribbon") {
    return (
      <span style={{ position: "absolute", top: "-1px", right: "18px", background: "#b6f06c", color: "#0a0a0b", borderRadius: "0 0 10px 10px", padding: "8px 14px", fontWeight: "700", fontSize: "14px" }}>
        {children ?? "⚡ Most Picked"}
      </span>
    );
  }
  const dark = surface === "dark";
  return (
    <span style={{ display: "inline-block", background: dark ? "#26262b" : "#ececef", color: dark ? "#d4d4d8" : "#5c5c63", borderRadius: "999px", padding: "3px 10px", fontSize: "11px", fontWeight: "600", letterSpacing: ".05em", textTransform: "uppercase", lineHeight: "1.5" }}>
      {children ?? "Demo content"}
    </span>
  );
}
