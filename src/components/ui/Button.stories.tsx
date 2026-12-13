import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import Button from "./Button";

const meta = preview.meta({
  title: "Basic parts/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `The violet call-to-action. Deep-to-bright violet fill, white label in Outfit Bold, a right arrow, and a soft light on the edge that follows the cursor.

**Usage**
- "Book a Call" is the main action on every page; the dock uses "Let's Talk".
- One violet button per area. Pair it with a text link if a second action is needed.
- Sizes: \`md\` (50px) everywhere, \`lg\` (52px) in the home hero, \`sm\` (44px) next to a 44px input, \`dock\` in the dock.
- \`href\` makes it a link (it navigates); leave it out for a form button.

**Accessibility**
- White on violet is 5.7:1.
- The focus ring is the site-wide 2px violet outline.
- \`loading\` disables the button, swaps the label and sets \`aria-busy\`, so screen readers know it is working.
- Disabled links render as buttons, because a link can't be disabled.`,
      },
    },
  },
  args: { children: "Book a Call", onClick: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg", "dock"] },
    href: { control: "text" },
  },
});

export const Default = meta.story({});
export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });
export const Focus = meta.story({ parameters: { pseudo: { focusVisible: true } } });
export const Disabled = meta.story({ args: { disabled: true } });
export const Loading = meta.story({ args: { loading: true, type: "submit" } });

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button {...args} size="dock">Let&apos;s Talk</Button>
      <Button {...args} size="sm" arrow={false}>Subscribe</Button>
      <Button {...args} size="md" />
      <Button {...args} size="lg">Let&apos;s Talk</Button>
    </div>
  ),
});

export const AsLink = meta.story({ args: { href: "/contact" } });
export const FullWidth = meta.story({ args: { fullWidth: true }, decorators: [(S) => <div style={{ width: 360 }}><S /></div>] });
export const NoArrow = meta.story({ args: { arrow: false, children: "Subscribe", size: "sm" } });
export const OnDark = meta.story({ globals: { backgrounds: { value: "dark" } } });

export const ClickCallsOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /book a call/i }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});
