import preview from "../../../.storybook/preview";
import Consult from "./Consult";
import Footer from "./Footer";

const meta = preview.meta({
  title: "Layout/Closing sections",
  component: Consult,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `The end of every inner page, in this order: Consult (free strategy call + inquiry form) → Marquee (lime pill) → Footer (social links, newsletter, the dark footer with the horizon arc and giant wordmark).

**Usage**
- Add \`<Consult />\`, \`<Marquee />\` and \`<Footer />\` at the end of a page's \`<main>\`. The Thank You and Contact pages skip Consult.
- Contents are fixed for now; edit the component files to change the copy.

**Accessibility**
- The form has visible labels, required fields and a polite status message on error.
- The founder card's "Book a Call Directly" link is underlined, not colour-only.
- Footer links are grouped in columns with headings; the giant wordmark is decorative and hidden.`,
      },
    },
  },
});

export const ConsultSection = meta.story({ name: "Consult" });
export const FooterSection = meta.story({ name: "Footer", render: () => <Footer /> });
