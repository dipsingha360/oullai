import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import NewsletterForm from "./NewsletterForm";

const meta = preview.meta({
  title: "Site/NewsletterForm",
  component: NewsletterForm,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The newsletter row above the footer: boxed email field and a 44px Subscribe button. States: idle, sending (button shows \"Sending...\"), error (red field edge and message), done (\"Thanks. You're on the list.\").\n\n**Accessibility**: the field has a screen-reader label, the browser checks the email format, and the error is announced.",
      },
    },
  },
});

export const Default = meta.story({});
export const Focus = meta.story({ parameters: { pseudo: { focusWithin: true } } });

// Without a Web3Forms key (as here) the send fails, which shows the error state.
export const SendFailsShowsError = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox"), "jane@company.com");
    await userEvent.click(canvas.getByRole("button", { name: /subscribe/i }));
    await expect(await canvas.findByText(/didn't go through/i)).toBeVisible();
  },
});
