import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import Checkbox from "./Checkbox";

const meta = preview.meta({
  title: "Basic parts/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `A checkbox in the form style. The site doesn't use one yet; this one is built only from existing tokens (violet fill, #D4D4D8 line, 6px rounding, error red).

**Usage**
- For yes/no choices in forms ("Send me an NDA first"). For picking one of many, use Tabs or Select.
- Labels say what happens when it's ticked.

**States**: default, hover (violet edge), focus (violet ring), checked, error, disabled.

**Accessibility**
- A real \`<input type="checkbox">\` stays in the page (visually hidden), so Space toggles it and screen readers read it.
- The whole row, label included, is a 44px click target.
- Errors set \`aria-invalid\` and are announced.`,
      },
    },
  },
  args: { label: "Send me an NDA before the call" },
});

export const Default = meta.story({});
export const Checked = meta.story({ args: { defaultChecked: true } });
export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });
export const Focus = meta.story({ args: { defaultChecked: true }, parameters: { pseudo: { focusVisible: true } } });
export const Error = meta.story({ args: { label: "I agree to the privacy policy", error: "Tick this box to send the form." } });
export const Disabled = meta.story({ args: { disabled: true } });
export const OnDark = meta.story({ args: { surface: "dark" }, globals: { backgrounds: { value: "dark" } } });

export const ClickToggles = meta.story({
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox");
    await userEvent.click(canvas.getByText(/nda/i));
    await expect(box).toBeChecked();
  },
});
