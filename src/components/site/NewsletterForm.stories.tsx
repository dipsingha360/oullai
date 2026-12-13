import preview from "../../../.storybook/preview";
import NewsletterForm from "./NewsletterForm";

const meta = preview.meta({
  title: "Site/NewsletterForm",
  component: NewsletterForm,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
});

export const Default = meta.story({});
