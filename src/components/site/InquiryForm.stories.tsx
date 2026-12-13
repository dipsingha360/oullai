import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import InquiryForm from "./InquiryForm";

// An existing app component, shown exactly as the pages use it.
// It calls useRouter(), which Storybook's Next.js framework mocks for us.
const meta = preview.meta({
  title: "Site/InquiryForm",
  component: InquiryForm,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
});

// The white card version used inside the dark Consult section.
export const Card = meta.story({
  args: { variant: "card" },
  globals: { backgrounds: { value: "dark" } },
});

// The bare version used on the Contact page.
export const Plain = meta.story({ args: { variant: "plain" } });

// A play function runs after the story renders, like a tiny test.
// Here it submits the empty form and checks the browser blocks it (email is required).
export const EmptySubmitIsBlocked = meta.story({
  args: { variant: "plain" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /send inquiry/i }));
    await expect(canvas.getByLabelText(/your email/i)).toBeInvalid();
  },
});
