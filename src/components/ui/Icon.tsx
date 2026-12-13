import type { ReactNode } from "react";

// Line icons used across the site: simple 24px strokes, no fills (DESIGN.md: "Icons:
// simple 2px stroke line icons. Never emoji."). The shapes are the same ones the design
// generator draws, so a page that switches to <Icon> renders the same SVG.

const PATHS = {
  "arrow": <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  "chevron": <><path d="M6 9l6 6 6-6" /></>,
  "check": <><path d="M5 12l5 5 9-10" /></>,
  "close": <><path d="M6 6l12 12M18 6L6 18" /></>,
  "circle-check": <><circle cx="12" cy="12" r="9.5" /><path d="M8 12.5l2.8 2.8L16.5 9.5" /></>,
  "bulb": <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /><path d="M12 1v0M4 4l1 1M20 4l-1 1M2 11h1M21 11h1" /></>,
  "support": <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" /></>,
  "pen": <><path d="M12 20l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><circle cx="11" cy="11" r="2" /></>,
  "tree": <><rect x="9" y="2" width="6" height="5" rx="1" /><rect x="2" y="17" width="6" height="5" rx="1" /><rect x="9" y="17" width="6" height="5" rx="1" /><rect x="16" y="17" width="6" height="5" rx="1" /><path d="M12 7v5M5 17v-3h14v3M12 12v5" /></>,
  "text": <><path d="M3 4h7M6.5 4v8M3 12l3.5-8 3.5 8M13 5h8M13 9h8M3 15h18M3 19h18" /></>,
  "eye": <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>,
  "search": <><path d="M3 5h8M3 10h5M3 15h7" /><circle cx="16" cy="12" r="4" /><path d="M19 15l3 3" /></>,
  "refresh": <><path d="M21 12a9 9 0 1 1-2.6-6.4" /><path d="M21 3v6h-6" /></>,
  "window": <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  "palette": <><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.6 0-1.3-1-1.6-1-2.6 0-.9.7-1.4 1.6-1.4H17a4 4 0 0 0 4-4c0-4.7-4-8.4-9-8.4z" /><circle cx="7.5" cy="11" r="1.2" /><circle cx="10" cy="7" r="1.2" /><circle cx="15" cy="7.5" r="1.2" /></>,
  "device": <><rect x="5" y="3" width="11" height="12" rx="2" /><rect x="10" y="6" width="4" height="5" rx="1" /><path d="M3 21h16l-2-6H5z" /></>,
  "layout": <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 21V9M13 13h4M13 17h4" /></>,
  "chat": <><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  "code": <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M10 10l-2 2 2 2M14 10l2 2-2 2" /></>,
  "bolt": <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>,
  "shield": <><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  "clock": <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  "users": <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14.2a5 5 0 0 1 5.5 4.8" /></>,
  "sparkle": <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>,
  "video": <><rect x="2" y="5" width="14" height="14" rx="3" /><path d="M16 10l6-3v10l-6-3" /></>,
  "repeat": <><path d="M17 2l4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></>,
  "doc": <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  "globe": <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  "heart": <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></>,
  "mail": <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  "info": <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v5h1" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;
export const ICON_NAMES = Object.keys(PATHS) as IconName[];

export type IconProps = {
  name: IconName;
  /** Width and height in px. Cards use 44 (glass) or 30 (small cards); buttons use 18. */
  size?: number;
  /** Stroke colour. Defaults to the text colour around the icon. */
  color?: string;
  /** Line weight. 1.5 for card icons, 2.2 for the button arrow, 2.4 for checks. */
  strokeWidth?: number;
  /** Give a label only when the icon means something on its own. Otherwise it is hidden from screen readers. */
  label?: string;
};

export default function Icon({ name, size = 24, color = "currentColor", strokeWidth = 1.5, label }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Yellow review star (filled, not a line icon). */
export function Star({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#ffc531" aria-hidden="true">
      <path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4L1.5 9.5 9 8.9z" />
    </svg>
  );
}
