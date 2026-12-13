import preview from "../../../.storybook/preview";
import Marquee from "./Marquee";

// The lime "Book a free call" strip. The scrolling motion comes from Motion.tsx (GSAP),
// which only runs in the app, so here it shows as a still strip.
const meta = preview.meta({
  title: "Site/Marquee",
  component: Marquee,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({});
