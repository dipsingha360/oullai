import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Accordion, { AccordionItem } from "./Accordion";

const meta = preview.meta({
  title: "Content blocks/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `FAQ and "Why us" lists: plain rows with a thin divider and a chevron.

**Usage**
- FAQ: two columns of \`Accordion\`, first row of the left column open.
- Reasons: \`numbered\` ("1. We Spot Problems Early").
- Questions are full sentences; answers are one to three short sentences.
- \`AccordionItem\` is one row, when you need to place rows yourself.

**Accessibility**
- Built on the native \`<details>\` and \`<summary>\` elements: Enter or Space toggles a row, screen readers announce "expanded" or "collapsed", and it works without JavaScript.
- The chevron is decorative and hidden.
- Each row is at least 32px tall plus 28px padding, so it clears the 44px touch target.`,
      },
    },
  },
  args: {
    items: [
      { question: "How do I start a project?", answer: "Book a free call or send the form. We reply within 24 hours." },
      { question: "Why don't you show prices?", answer: "Every business needs something slightly different. A short call lets us quote the smallest scope that works." },
      { question: "Can I pay in stages?", answer: "Yes. Most projects are split into a deposit and payments at agreed milestones." },
    ],
  },
  decorators: [(S) => <div style={{ maxWidth: 560 }}><S /></div>],
});

export const FAQ = meta.story({});
export const Numbered = meta.story({ args: { numbered: true } });
export const AllClosed = meta.story({ args: { openFirst: false } });
export const Dark = meta.story({ args: { dark: true }, globals: { backgrounds: { value: "dark" } } });
export const Focus = meta.story({ parameters: { pseudo: { focusVisible: true } } });
export const SingleItem = meta.story({ render: () => <AccordionItem question="Is the quote really fixed?">Yes. New work is quoted separately before we start.</AccordionItem> });

export const ClickOpens = meta.story({
  args: { openFirst: false },
  play: async ({ canvas, userEvent }) => {
    const summary = canvas.getByText("How do I start a project?");
    await userEvent.click(summary);
    await expect(summary.closest("details")).toHaveAttribute("open");
  },
});
