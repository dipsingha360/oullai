// Storybook's preview config. It runs in the browser, around every story.
// Anything the real app sets up in src/app/layout.tsx (global CSS, fonts) has to be
// set up here as well, or the components will look unstyled.
import { definePreview } from "@storybook/nextjs-vite";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import { Red_Hat_Display, Playfair_Display, Outfit } from "next/font/google";
import "../src/app/globals.css";

// Same three fonts as layout.tsx. They set the CSS variables that globals.css reads.
const display = Red_Hat_Display({ variable: "--font-red-hat", subsets: ["latin"], weight: ["500", "600", "700"] });
const accent = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["700"], style: ["italic"] });
const body = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  // A decorator wraps every story. This one applies the font variables, like <html> does in the app.
  decorators: [
    (Story) => (
      <div className={`${display.variable} ${accent.variable} ${body.variable} antialiased`} style={{ fontFamily: "var(--font-body)" }}>
        <Story />
      </div>
    ),
  ],
  // Which background the toolbar starts on.
  initialGlobals: { backgrounds: { value: "light" } },
  parameters: {
    // The app uses the App Router, so next/navigation (useRouter etc.) is mocked the App Router way.
    nextjs: { appDirectory: true },
    // Lets you flip the canvas between the site's light and dark page colours from the toolbar.
    backgrounds: {
      options: {
        light: { name: "Light page", value: "#fafafa" },
        dark: { name: "Dark page", value: "#0a0a0b" },
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
    // "todo" shows accessibility problems in the panel without failing anything. Switch to "error" later.
    a11y: { test: "todo" },
  },
});
