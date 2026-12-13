import preview from "../../../.storybook/preview";
import Pill from "./Pill";

const meta = preview.meta({
  title: "Basic parts/Pill (tag)",
  component: Pill,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `The mint tag pill above every section headline ("Client Stories", "Why Us?").

**Usage**
- One per section, always first: tag, headline, intro. SectionHeader adds it for you.
- \`surface="dark"\` on dark heroes and panels. \`solid\` on lilac cards, where the mint outline gets lost.
- Two or three words, Title Case.

**Accessibility**
- Mint text on its light tint is #13804D (4.8:1); on dark it is #4BE3A0.
- It is plain text, not a button. Don't make tags clickable; use the chips in Tabs for filters.`,
      },
    },
  },
  args: { children: "Industry Wins" },
});

export const Light = meta.story({});
export const Dark = meta.story({ args: { surface: "dark", children: "Free Consultation" }, globals: { backgrounds: { value: "dark" } } });
export const Solid = meta.story({ args: { solid: true, children: "Most Requested" }, decorators: [(S) => <div style={{ background: "#dcd3ff", padding: 24, borderRadius: 16 }}><S /></div>] });
