import preview from "../../../.storybook/preview";
import Pill from "./Pill";

const meta = preview.meta({
  title: "UI/Pill",
  component: Pill,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { children: "Industry Wins" },
});

export const Eyebrow = meta.story({});

export const EyebrowOnDark = meta.story({
  args: { surface: "dark", children: "Free Consultation" },
  globals: { backgrounds: { value: "dark" } },
});

export const Demo = meta.story({ args: { kind: "demo", children: "Demo content" } });

export const DemoOnDark = meta.story({
  args: { kind: "demo", surface: "dark", children: "Demo content" },
  globals: { backgrounds: { value: "dark" } },
});
