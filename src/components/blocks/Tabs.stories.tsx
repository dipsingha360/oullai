import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import Tabs from "./Tabs";

const meta = preview.meta({
  title: "Content blocks/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `Tabs from the Pricing hero, for dark backgrounds.

**Usage**
- \`segmented\`: one tray, violet active tab. For switching between categories (Website, Web App, Branding...).
- \`pills\`: outlined pills. For a second, smaller choice under the first (1–4 Pages, 5–9 Pages...).
- Give items a \`content\` to show panels, or use \`onChange\` to filter something else on the page.
- Note: the live Pricing hero still uses static markup for these, because the package cards don't change with the tab yet. Swap it to \`<Tabs>\` once each tab has its own packages.

**Accessibility**
- Follows the WAI-ARIA tabs pattern: one tab stop for the whole row, Left and Right arrows move, Home and End jump to the ends.
- The active tab has \`aria-selected\`; panels are linked to their tab.
- Inactive text #D4D4D8 on near-black is about 12.7:1.`,
      },
    },
  },
  args: { label: "Project type", items: ["Website", "Web App", "Mobile App", "Branding", "Video & Content", "Audits"].map((label) => ({ label })), onChange: fn() },
  globals: { backgrounds: { value: "dark" } },
});

export const Segmented = meta.story({});
export const Pills = meta.story({ args: { variant: "pills", label: "Project size", items: ["1–4 Pages", "5–9 Pages", "10–15 Pages", "16+ Pages", "Not Sure Yet"].map((label) => ({ label })) } });
export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });
export const Focus = meta.story({ parameters: { pseudo: { focusVisible: true } } });

export const WithPanels = meta.story({
  args: {
    items: [
      { label: "Website", content: <p style={{ color: "#d4d4d8" }}>Launch, Growth and Signature packages for websites.</p> },
      { label: "Branding", content: <p style={{ color: "#d4d4d8" }}>Logo, colours, type and a short brand guide.</p> },
    ],
  },
});

export const ArrowKeysMove = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Website" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Web App" })).toHaveAttribute("aria-selected", "true");
    await expect(args.onChange).toHaveBeenLastCalledWith(1);
  },
});
