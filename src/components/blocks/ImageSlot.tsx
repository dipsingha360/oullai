import type { CSSProperties, ReactNode } from "react";

// A placeholder where a real photo, mockup or video will go. It keeps the final size and
// shape so layouts don't jump when the picture arrives. The label says what belongs there.

export type ImageSlotProps = {
  label: ReactNode;
  /** Fill colour or gradient. Pastels for case studies, dark gradients for videos. */
  background?: string;
  color?: string;
  /** CSS aspect ratio, e.g. "16 / 11". */
  ratio?: string;
  radius?: number;
  style?: CSSProperties;
};

export default function ImageSlot({ label, background = "#e9e9ee", color = "#5c5c63", ratio = "4 / 3", radius = 16, style }: ImageSlotProps) {
  return (
    <div
      data-picture-slot=""
      style={{ width: "100%", aspectRatio: ratio, borderRadius: `${radius}px`, background, display: "grid", placeItems: "center", color, fontSize: "13px", textAlign: "center", ...style }}
    >
      {label}
    </div>
  );
}
