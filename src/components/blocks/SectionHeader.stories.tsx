import preview from "../../../.storybook/preview";
import SectionHeader, { Accent } from "./SectionHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const meta = preview.meta({
  title: "Content blocks/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `The opening of every section: mint tag pill, headline, one-line intro.

**Usage**
- Title Case headline, 4 to 9 words, with 1 to 3 words in \`<Accent>\` (Playfair bold italic).
- Centred by default. Left-aligned when something sits on the right (\`right\`): a "See All" button or a Demo badge.
- \`size\`: 48 on the light page, 46 in dark panels, 44 for smaller blocks. It shrinks on phones.
- \`Heading\` is the headline alone, for headers that don't follow the tag-headline-intro pattern.

**Accessibility**
- The headline is an \`<h2>\`. Keep one \`<h1>\` per page (the hero).
- Intro text is #5C5C63 on the light page (6.6:1) and #A1A1AA on dark (7.8:1).`,
      },
    },
  },
  args: {
    tag: "Client Stories",
    title: (
      <>
        Success <Accent>Stories</Accent> That <Accent>Inspire</Accent> Us
      </>
    ),
    intro: "Founders and small teams who trusted us with their brand, site or product.",
  },
});

export const Centred = meta.story({});
export const Left = meta.story({ args: { center: false } });
export const WithButton = meta.story({ args: { center: false, intro: undefined, right: <Button href="/projects">See All</Button> } });
export const WithDemoBadge = meta.story({ args: { center: false, intro: undefined, right: <Badge /> } });
export const Dark = meta.story({ args: { dark: true, size: 46 }, globals: { backgrounds: { value: "dark" } } });
export const NoTag = meta.story({ args: { tag: undefined } });
