"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { attachDots } from "./HeroDots";

// The live dot grid for dark surfaces (inner page heroes, dark panels, the
// free-call panel). Clicking the surface plays the water drop.
export default function DotField({ style }: { style?: CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!.parentElement!;
    return attachDots(canvas, host);
  }, []);

  return (
    <div className="dots dots-live" aria-hidden="true" style={style}>
      <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
    </div>
  );
}
