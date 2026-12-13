import preview from "../../../.storybook/preview";
import Badge from "./Badge";

const meta = preview.meta({
  title: "Basic parts/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `Small labels that are not section tags.

**Usage**
- \`demo\`: put it next to any placeholder name, number, rating or quote. Oullai never presents invented proof as real.
- \`step\`: the violet "Step 1" pill on step cards.
- \`chip\`: grey labels for industries and tasks.
- \`ribbon\`: the lime "Most Picked" tab. It hangs off the top edge of a package card, so its parent needs \`position: relative\`.

**Accessibility**
- All four meet 4.5:1 on their own fill. The demo badge is uppercase 11px with extra letter spacing, so keep it to two words.`,
      },
    },
  },
  argTypes: { kind: { control: "inline-radio", options: ["demo", "step", "chip", "ribbon"] } },
});

export const Demo = meta.story({});
export const DemoOnDark = meta.story({ args: { surface: "dark" }, globals: { backgrounds: { value: "dark" } } });
export const Step = meta.story({ args: { kind: "step", children: "Step 1" } });
export const Chip = meta.story({ args: { kind: "chip", children: "FinTech" } });
export const Ribbon = meta.story({
  args: { kind: "ribbon" },
  decorators: [(S) => <div style={{ position: "relative", width: 300, height: 120, borderRadius: 24, border: "1px solid #7c5cff", background: "#1c1530" }}><S /></div>],
});
