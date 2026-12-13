import preview from "../../../.storybook/preview";
import { expect, waitFor } from "storybook/test";
import Tooltip from "./Tooltip";
import Icon from "./Icon";

const meta = preview.meta({
  title: "Basic parts/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `A one-line hint. Near-black with the dock menu's #26262B line, so it reads as part of the same family.

**Usage**
- For short extra detail on an icon or a term ("Fixed quote: the price won't change unless the scope does").
- Never put something essential only in a tooltip. Touch screens can't hover.

**Accessibility**
- Opens on hover and on keyboard focus, closes on Escape and when focus leaves.
- The trigger gets \`aria-describedby\` pointing at the hint, so screen readers read it after the trigger's name.
- The trigger must be focusable: a button or a link.`,
      },
    },
  },
  args: {
    content: "The price won't change unless the scope does.",
    children: (
      <button type="button" aria-label="What is a fixed quote?" style={{ display: "grid", placeItems: "center", width: 44, height: 44, border: "1px solid #e4e4e7", borderRadius: 999, background: "#ffffff", color: "#5c5c63", cursor: "pointer" }}>
        <Icon name="info" size={20} />
      </button>
    ),
  },
  decorators: [(S) => <div style={{ padding: "60px 120px" }}><S /></div>],
});

export const Default = meta.story({});
export const Open = meta.story({ args: { open: true } });
export const Below = meta.story({ args: { open: true, side: "bottom" } });

export const ShowsOnFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await waitFor(() => expect(canvas.getByRole("tooltip", { hidden: true })).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.getByRole("tooltip", { hidden: true })).not.toBeVisible());
  },
});
