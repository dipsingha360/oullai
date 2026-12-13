import preview from "../../../.storybook/preview";
import TextLink from "./TextLink";

const meta = preview.meta({
  title: "Basic parts/Link",
  component: TextLink,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `Text links. Use \`TextLink\` (named so it doesn't clash with Next.js \`Link\`).

**Usage**
- \`underline\`: a secondary action next to a button, like "Book a Call Directly".
- \`arrow\`: the "Get a quote →" line at the bottom of a card.
- \`footer\`: grey links in the dark footer that turn white on hover.
- Paths that start with "/" use Next.js links (no full page reload).

**Accessibility**
- Underline links keep the underline, so they don't rely on colour alone.
- The violet shade changes with \`surface\` to stay above 4.5:1 (#4A28C9 on light, #B9A3FF on dark).
- Link text should say where it goes. Avoid "click here".`,
      },
    },
  },
  args: { href: "/contact", children: "Book a Call Directly" },
  argTypes: { variant: { control: "inline-radio", options: ["underline", "arrow", "footer"] } },
});

export const Underline = meta.story({});
export const UnderlineOnDark = meta.story({ args: { surface: "dark" }, globals: { backgrounds: { value: "dark" } } });
export const Arrow = meta.story({ args: { variant: "arrow", children: "Get a quote", href: "/pricing" } });
export const Footer = meta.story({ args: { variant: "footer", children: "Our Process", href: "/process" }, globals: { backgrounds: { value: "dark" } } });
export const FooterHover = meta.story({ args: { variant: "footer", children: "Our Process", href: "/process" }, globals: { backgrounds: { value: "dark" } }, parameters: { pseudo: { hover: true } } });
export const Focus = meta.story({ parameters: { pseudo: { focusVisible: true } } });
