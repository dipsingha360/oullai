import preview from "../../.storybook/preview";
import type { ReactNode } from "react";
import { colors, containers, fluid, fonts, motion, radii, shadows, spacing, typeScale } from "./tokens";

// Foundations: the raw values every component is built from. Read from tokens.ts, which
// mirrors the @theme block in globals.css and the tables in DESIGN.md.

const meta = preview.meta({
  title: "Foundations/Tokens",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The values behind every Oullai component: colour, type, spacing, radius, shadow and motion. They come from `src/design/tokens.ts`, which matches the `@theme` block in `globals.css` and DESIGN.md.\n\n**Rules from DESIGN.md**\n- White text on violet only (5.7:1 contrast).\n- Ink text on every pastel.\n- Violet as text on dark uses `violet-text` (#9B7BFF).\n- Mint is for tags and outlines only.\n- Text contrast is 4.5:1 or more in both themes.",
      },
    },
  },
});

const Label = ({ children }: { children: ReactNode }) => (
  <h3 className="rh" style={{ margin: "32px 0 12px", fontSize: 20, fontWeight: 600 }}>{children}</h3>
);

function Swatch({ name, value, dark = false }: { name: string; value: string; dark?: boolean }) {
  return (
    <div style={{ width: 150, borderRadius: 16, overflow: "hidden", border: `1px solid ${dark ? "#26262b" : "#ececef"}`, background: dark ? "#1c1c22" : "#ffffff" }}>
      <div style={{ height: 72, background: value, borderBottom: `1px solid ${dark ? "#26262b" : "#ececef"}` }} />
      <div style={{ padding: "10px 12px", fontSize: 13, color: dark ? "#d4d4d8" : "#3d3d45" }}>
        <b style={{ display: "block", color: dark ? "#fafafa" : "#111111" }}>{name}</b>
        <code>{value}</code>
      </div>
    </div>
  );
}

function SwatchRow({ set, dark }: { set: Record<string, string>; dark?: boolean }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {Object.entries(set).map(([k, v]) => (
        <Swatch key={k} name={k} value={v} dark={dark} />
      ))}
    </div>
  );
}

export const Colour = meta.story({
  render: () => (
    <div>
      <Label>Brand</Label>
      <SwatchRow set={colors.brand} />
      <Label>Light theme</Label>
      <SwatchRow set={colors.light} />
      <div style={{ marginTop: 32, padding: 24, borderRadius: 24, background: "#0a0a0b" }}>
        <h3 className="rh" style={{ margin: "0 0 12px", fontSize: 20, fontWeight: 600, color: "#fafafa" }}>Dark theme</h3>
        <SwatchRow set={colors.dark} dark />
      </div>
      <Label>Case study pastels (one per project)</Label>
      <SwatchRow set={colors.pastel} />
    </div>
  ),
});

export const Typography = meta.story({
  render: () => (
    <div>
      <Label>Families</Label>
      <div style={{ display: "grid", gap: 16 }}>
        {Object.entries(fonts).map(([k, f]) => (
          <div key={k} style={{ display: "flex", gap: 24, alignItems: "baseline", borderBottom: "1px solid #ececef", paddingBottom: 16 }}>
            <span style={{ width: 120, fontSize: 13, color: "#5c5c63" }}>{k}</span>
            <span style={{ fontFamily: f.css, fontSize: 32, fontStyle: k === "accent" ? "italic" : undefined, fontWeight: k === "accent" ? 700 : 600 }}>{f.name}</span>
            <span style={{ marginLeft: "auto", fontSize: 13, color: "#5c5c63" }}>
              {f.weights.join(" · ")} — {f.use}
            </span>
          </div>
        ))}
      </div>
      <Label>Scale</Label>
      <p style={{ margin: "0 0 16px", color: "#5c5c63", fontSize: 14 }}>Sizes of 40px and up shrink on phones: {fluid(48)} for a 48px headline.</p>
      <div style={{ display: "grid", gap: 20 }}>
        {typeScale.map((t) => (
          <div key={t.name} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 24, alignItems: "baseline" }}>
            <span style={{ fontSize: 13, color: "#5c5c63" }}>
              <b style={{ display: "block", color: "#111111" }}>{t.name}</b>
              {t.size}/{t.line} · {t.weight}
              <br />
              {t.use}
            </span>
            <span
              className={t.font === "display" ? "rh" : undefined}
              style={{ fontSize: t.size >= 40 ? fluid(t.size) : t.size, lineHeight: t.line, fontWeight: t.weight, textTransform: t.name === "micro" ? "uppercase" : undefined, letterSpacing: t.name === "micro" ? ".05em" : undefined }}
            >
              {t.font === "display" ? (
                <>
                  Proven Results in <span className="pf">Every Industry</span>
                </>
              ) : (
                "Plain words a founder would use. Short sentences."
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
});

function Bar({ name, px, use, max = 120 }: { name: string; px: number; use: string; max?: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 260px", gap: 16, alignItems: "center", fontSize: 13 }}>
      <b>
        {name} <span style={{ color: "#5c5c63", fontWeight: 400 }}>{px}px</span>
      </b>
      <span style={{ height: 14, width: Math.min(px, max) * 3, maxWidth: "100%", borderRadius: 4, background: "var(--color-violet)" }} />
      <span style={{ color: "#5c5c63" }}>{use}</span>
    </div>
  );
}

export const Spacing = meta.story({
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      {spacing.map((s) => (
        <Bar key={s.name} {...s} />
      ))}
      <Label>Containers</Label>
      <Bar name="reading" px={containers.reading} use="Case study reading column" max={1200} />
      <Bar name="text" px={containers.text} use="Text-led sections" max={1200} />
      <Bar name="wide" px={containers.wide} use="Wide sections, grids, heroes" max={1200} />
      <p style={{ margin: 0, fontSize: 13, color: "#5c5c63" }}>Bars are drawn at a quarter of their width. Every container has {containers.sidePadding}px side padding.</p>
    </div>
  ),
});

export const Radius = meta.story({
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
      {radii.map((r) => (
        <div key={r.name} style={{ width: 150, fontSize: 13 }}>
          <div style={{ height: 100, borderRadius: Math.min(r.px, 50), background: "#efe9ff", border: "1px solid #dcd3ff" }} />
          <b style={{ display: "block", marginTop: 8 }}>
            {r.name} · {r.px === 999 ? "pill" : `${r.px}px`}
          </b>
          <span style={{ color: "#5c5c63" }}>{r.use}</span>
        </div>
      ))}
    </div>
  ),
});

export const Shadow = meta.story({
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 32, padding: 24 }}>
      {shadows.map((s) => (
        <div key={s.name} style={{ fontSize: 13 }}>
          <div style={{ height: 110, borderRadius: 18, background: s.name.startsWith("package") || s.name === "glass" ? "#1c1530" : "#ffffff", boxShadow: s.value }} />
          <b style={{ display: "block", marginTop: 14 }}>{s.name}</b>
          <span style={{ color: "#5c5c63" }}>{s.use}</span>
        </div>
      ))}
    </div>
  ),
});

export const Motion = meta.story({
  parameters: {
    docs: {
      description: {
        story: "Live examples of the site's motion. Everything stops when the visitor's system asks for reduced motion (globals.css and Motion.tsx both check `prefers-reduced-motion`).",
      },
    },
  },
  render: () => (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
        <div style={{ position: "relative", height: 160, borderRadius: 24, overflow: "hidden", background: "#0a0a0b" }}>
          <div className="glow" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 75% 85% at 50% -25%, var(--color-violet) 0%, rgba(76, 40, 190, 0.6) 38%, rgba(10, 10, 11, 0) 75%)" }} />
          <span style={{ position: "absolute", left: 16, bottom: 12, color: "#fafafa", fontSize: 13 }}>breathe · .glow</span>
        </div>
        <div style={{ position: "relative", height: 160, borderRadius: 24, background: "#fafafa", border: "1px solid #ececef", display: "grid", placeItems: "center" }}>
          <div className="float" style={{ width: 70, height: 70, borderRadius: 20, transform: "rotate(14deg)", background: "conic-gradient(from 200deg, #1b0f6b, #6c3bff, #ffffff, #6c3bff, #1b0f6b)" }} />
          <span style={{ position: "absolute", left: 16, bottom: 12, fontSize: 13 }}>float · .float</span>
        </div>
        <div style={{ position: "relative", height: 160, borderRadius: 24, background: "#fafafa", border: "1px solid #ececef", display: "grid", placeItems: "center" }}>
          <span className="up rh" style={{ fontSize: 28, fontWeight: 600 }}>
            Rise <span className="pf">in</span>
          </span>
          <span style={{ position: "absolute", left: 16, bottom: 12, fontSize: 13 }}>rise · .up (on load)</span>
        </div>
      </div>
      <Label>All motion</Label>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <tbody>
          {motion.map((m) => (
            <tr key={m.name} style={{ borderBottom: "1px solid #ececef" }}>
              <td style={{ padding: "10px 0", fontWeight: 600 }}>{m.name}</td>
              <td><code>.{m.className}</code></td>
              <td><code>{m.css}</code></td>
              <td style={{ color: "#5c5c63" }}>{m.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
});
