import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { EmailInput, Input, Select, Textarea } from "./Field";
import { BUDGETS } from "@/lib/site";

const meta = preview.meta({
  title: "Basic parts/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `Form fields in the inquiry-form style: a Red Hat label above a borderless field with one grey underline. \`Input\`, \`Textarea\` and \`Select\` share every prop below; \`EmailInput\` is the boxed newsletter field.

**Usage**
- Put fields in a two-column grid; \`wide\` (the default) spans both columns, \`wide={false}\` takes one.
- Mark required fields with \`required\`. The label gets an asterisk and the browser checks it.
- Use \`state="error"\` with a \`message\` that says how to fix it ("Enter an email like you@company.com").
- \`size="plain"\` for the Contact page form (16px labels), \`card\` for the white card form.

**States**: default, focus (violet underline), error (red line and message), success (green line and message), disabled.

**Accessibility**
- Every field has a visible label; the label wraps the field, so clicking it focuses the field.
- Error and hint text is linked with \`aria-describedby\`; errors also set \`aria-invalid\` and are announced.
- Never use the placeholder as the label.`,
      },
    },
  },
  decorators: [(S) => <div style={{ maxWidth: 420, display: "grid", gap: 26 }}><S /></div>],
  args: { label: "Your Email", name: "email", type: "email", placeholder: "you@company.com" },
  argTypes: { state: { control: "inline-radio", options: ["default", "error", "success"] }, size: { control: "inline-radio", options: ["card", "plain"] } },
});

export const Default = meta.story({});
export const Required = meta.story({ args: { required: true } });
export const Focus = meta.story({ parameters: { pseudo: { focusVisible: true } } });
export const WithHint = meta.story({ args: { label: "WhatsApp Number", type: "tel", placeholder: "+1 234 567 890", hint: "Optional. We only use it if email doesn't reach you." } });
export const Error = meta.story({ args: { state: "error", message: "Enter an email like you@company.com", defaultValue: "jane@" } });
export const Success = meta.story({ args: { state: "success", message: "Looks good.", defaultValue: "jane@company.com" } });
export const Disabled = meta.story({ args: { disabled: true, defaultValue: "jane@company.com" } });

export const TextareaField = meta.story({
  name: "Textarea",
  render: () => (
    <>
      <Textarea label="Project Details" required placeholder="I want to redesign my website..." />
      <Textarea label="Project Details" required state="error" message="Tell us a little about the project." />
    </>
  ),
});

export const SelectField = meta.story({
  name: "Select",
  render: () => (
    <>
      <Select label="Project Budget (optional)" options={BUDGETS} placeholder="Pick a range" />
      <Select label="Service you need" required options={["Web Design", "Brand & Logo Design"]} placeholder="Ex. Web Design" placeholderDisabled state="error" message="Pick the service closest to what you need." />
      <Select label="Project Budget (optional)" options={BUDGETS} placeholder="Pick a range" disabled />
    </>
  ),
});

export const NewsletterEmail = meta.story({
  render: () => (
    <>
      <EmailInput />
      <EmailInput state="error" defaultValue="jane@" />
    </>
  ),
});

export const TypingWorks = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText(/your email/i);
    await userEvent.type(field, "jane@company.com");
    await expect(field).toHaveValue("jane@company.com");
  },
});
