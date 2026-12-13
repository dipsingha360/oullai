// Oullai design tokens as plain data.
// The same values live as CSS variables in src/app/globals.css (@theme) and in DESIGN.md.
// Components read the CSS variables where the pages already do; the Storybook
// foundation pages read this file so the swatches and scales stay in one place.

export const colors = {
  light: {
    page: "#fafafa",
    surface: "#ffffff",
    ink: "#111111",
    "ink-body": "#3d3d45",
    "ink-muted": "#5c5c63",
    line: "#ececef",
    "violet-soft": "#efe9ff",
    "violet-text": "#4a28c9",
    "mint-text": "#13804d",
  },
  dark: {
    page: "#0a0a0b",
    surface: "#1c1c22",
    ink: "#fafafa",
    "ink-body": "#d4d4d8",
    "ink-muted": "#a1a1aa",
    line: "#26262b",
    "violet-soft": "#2a2047",
    "violet-text": "#9b7bff",
    "mint-text": "#4be3a0",
  },
  brand: {
    violet: "#6c3bff",
    mint: "#2fd98a",
    lime: "#b6f06c",
    "lime-soft": "#e2ffb8",
    star: "#ffc531",
    error: "#b42318",
    cross: "#e5484d",
  },
  pastel: {
    "card-sky": "#bfe6ff",
    "card-lime": "#e2ffb8",
    "card-amber": "#ffd36b",
    "card-rose": "#ffb3b8",
    "card-lilac": "#dcd3ff",
  },
} as const;

export const fonts = {
  display: { name: "Red Hat Display", css: "var(--font-display)", weights: [500, 600, 700], use: "Headlines, card titles, numbers" },
  accent: { name: "Playfair Display Bold Italic", css: "var(--font-accent)", weights: [700], use: "1 to 3 accent words per headline" },
  body: { name: "Outfit", css: "var(--font-body)", weights: [400, 500, 600, 700], use: "Body text, buttons, forms, UI" },
} as const;

// Font sizes of 40px and up scale down on small screens. The generator turns a size
// like 48px into clamp(29px, 3.33vw, 48px): 60% of the size (never under 28px) on
// phones, the full size at 1440px wide. fluid() does the same sum.
export function fluid(px: number) {
  if (px < 40) return `${px}px`;
  const lo = Math.max(28, Math.round(px * 0.6));
  const vw = Math.round((px / 14.4) * 100) / 100;
  return `clamp(${lo}px, ${vw}vw, ${px}px)`;
}

export const typeScale = [
  { name: "hero", size: 80, line: 1.12, weight: 700, font: "display", use: "Home hero headline" },
  { name: "page", size: 56, line: 1.14, weight: 600, font: "display", use: "Inner page hero headline" },
  { name: "section", size: 48, line: 1.15, weight: 600, font: "display", use: "Section headlines (46 and 44 in panels)" },
  { name: "h3", size: 28, line: 1.2, weight: 600, font: "display", use: "Step and case titles" },
  { name: "h4", size: 22, line: 1.25, weight: 600, font: "display", use: "Glass card and tile titles" },
  { name: "eyebrow", size: 20, line: 1.2, weight: 700, font: "display", use: "Small real H1 above the home headline" },
  { name: "intro", size: 17, line: 1.6, weight: 400, font: "body", use: "Section intros, hero subtext" },
  { name: "body", size: 16, line: 1.6, weight: 400, font: "body", use: "Default text" },
  { name: "small", size: 14, line: 1.4, weight: 400, font: "body", use: "Tags, roles, footer" },
  { name: "micro", size: 11, line: 1.5, weight: 600, font: "body", use: "Demo badge (uppercase)" },
] as const;

export const containers = { text: 1040, wide: 1176, reading: 880, sidePadding: 24 } as const;

// Spacing steps that the pages actually use, in px.
export const spacing = [
  { name: "2xs", px: 4, use: "Pill padding, tight icon gaps" },
  { name: "xs", px: 8, use: "Chip gaps, breadcrumb gap" },
  { name: "sm", px: 12, use: "Dark panel inset from the page edge, list gaps" },
  { name: "md", px: 18, use: "Section header gap (tag, headline, intro)" },
  { name: "lg", px: 24, use: "Container side padding, card padding" },
  { name: "xl", px: 32, use: "Card grid gaps" },
  { name: "2xl", px: 56, use: "Header to content, two-column gaps" },
  { name: "3xl", px: 110, use: "Section padding top and bottom" },
] as const;

export const radii = [
  { name: "btn", px: 8, use: "Buttons, tabs, inputs" },
  { name: "dock", px: 12, use: "Dock bar and menu" },
  { name: "card-sm", px: 16, use: "Images, industry cards" },
  { name: "card", px: 18, use: "Small dark cards" },
  { name: "card-lg", px: 24, use: "Glass, step and package cards" },
  { name: "panel", px: 32, use: "Dark panels, inner hero bottom" },
  { name: "pill", px: 999, use: "Tags, chips, avatars, badges" },
] as const;

export const shadows = [
  { name: "button", value: "inset 0 1.6px 3px rgba(255, 255, 255, 0.72), 0 8px 24px -8px rgba(108, 59, 255, 0.7)", use: "Violet button" },
  { name: "glass", value: "inset 0 1px 0 rgba(155, 123, 255, 0.45), 0 30px 60px -30px rgba(108, 59, 255, 0.5)", use: "Glass cards on dark panels" },
  { name: "step", value: "0 20px 40px -30px rgba(0,0,0,.2)", use: "White step cards" },
  { name: "service", value: "0 30px 60px -40px rgba(0, 0, 0, 0.25)", use: "Service group cards" },
  { name: "package", value: "0 30px 60px -40px rgba(108,59,255,.6)", use: "Pricing package card" },
  { name: "package-picked", value: "0 0 0 1px rgba(124,92,255,.5), 0 30px 80px -30px rgba(108,59,255,.8)", use: "Most Picked package" },
  { name: "form", value: "0 40px 80px -40px rgba(108, 59, 255, 0.6)", use: "White inquiry form card" },
  { name: "dock", value: "0 0 0 1px rgba(47, 217, 138, 0.15), 0 0 24px rgba(47, 217, 138, 0.12), 0 20px 40px -12px rgba(0, 0, 0, 0.6)", use: "Dock mint glow" },
] as const;

export const motion = [
  { name: "breathe", css: "oul-breathe 7s ease-in-out infinite", className: "glow", use: "Hero and panel glows" },
  { name: "float", css: "oul-float 9s ease-in-out infinite", className: "float", use: "Gems and step shapes" },
  { name: "rise", css: "oul-up 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both", className: "up", use: "Hero content on load" },
  { name: "marquee", css: "24px a second, draggable (Motion.tsx)", className: "mq-row", use: "Logo rows, lime marquee, industries" },
  { name: "edge light", css: "--mx/--my follow the cursor, 0.35s ease-out", className: "vb", use: "Violet buttons" },
  { name: "water drop", css: "canvas ripple on click (HeroDots.tsx)", className: "dots-live", use: "Dot grid on dark surfaces" },
] as const;
