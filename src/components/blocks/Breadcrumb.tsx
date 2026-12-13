import Link from "next/link";
import { Fragment } from "react";

// The breadcrumb pill at the top of every inner page hero: Home › Section › Page.
// Give the last item no href; it is marked as the current page.

export type BreadcrumbProps = { items: { label: string; href?: string }[] };

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.12)", borderRadius: "999px", padding: "4px 14px", fontSize: "13px" }}>
      {items.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              {" "}
              <span aria-hidden="true" style={{ color: "#5c5c63" }}>{"›"}</span>{" "}
            </>
          )}
          {it.href ? (
            <Link href={it.href} style={{ color: "#a1a1aa", textDecoration: "none" }}>{it.label}</Link>
          ) : (
            <span aria-current="page" style={{ color: "#fafafa" }}>{it.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
