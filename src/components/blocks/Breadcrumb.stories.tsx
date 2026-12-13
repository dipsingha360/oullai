import preview from "../../../.storybook/preview";
import Breadcrumb from "./Breadcrumb";

const meta = preview.meta({
  title: "Content blocks/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `The pill at the top of every inner page hero: Home › Section › Page. PageHero adds it for you.

**Usage**
- Start with Home. Leave \`href\` off the last item (the current page).
- Keep labels to the page names in the dock.

**Accessibility**
- A \`<nav aria-label="Breadcrumb">\`, so screen readers can jump to it.
- The current page has \`aria-current="page"\`. The › separators are hidden from screen readers.`,
      },
    },
  },
  args: { items: [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "AI Website Redesign" }] },
  globals: { backgrounds: { value: "dark" } },
});

export const ThreeLevels = meta.story({});
export const TwoLevels = meta.story({ args: { items: [{ label: "Home", href: "/" }, { label: "Pricing" }] } });
export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });
