import preview from "../../../.storybook/preview";
import { fn } from "storybook/test";
import Button from "./Button";

// A "meta" describes the component once: its name in the sidebar, the component itself,
// and default args. Each `meta.story(...)` below is one saved state of it.
const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"], // builds a Docs page from the props and the stories below
  parameters: { layout: "centered" },
  args: { children: "Let's Talk", onClick: fn() }, // fn() logs clicks in the Actions panel
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
});

export const Default = meta.story({});

export const Small = meta.story({ args: { size: "sm" } });

export const Large = meta.story({ args: { size: "lg" } });

export const AsLink = meta.story({ args: { href: "/contact", children: "Book a Call" } });

export const NoArrow = meta.story({ args: { arrow: false, children: "Send Inquiry" } });

export const Disabled = meta.story({ args: { disabled: true, children: "Sending..." } });

// The button sits on both page colours, so check it on the dark one too.
export const OnDark = meta.story({ globals: { backgrounds: { value: "dark" } } });
