import preview from "../../../.storybook/preview";
import Dock from "./Dock";

// The fixed navigation bar at the bottom of every page. Hover "More" to see the menu.
const meta = preview.meta({
  title: "Site/Dock",
  component: Dock,
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div style={{ height: "100vh" }}><Story /></div>],
  globals: { backgrounds: { value: "dark" } },
});

export const Default = meta.story({});

// Storybook can preview phone widths too. The dock has its own small-screen rules.
export const Mobile = meta.story({ globals: { viewport: { value: "mobile1" } } });
