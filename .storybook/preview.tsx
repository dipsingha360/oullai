// Storybook's preview config. It runs in the browser, around every story.
// Anything the real app sets up in src/app/layout.tsx (global CSS, fonts, motion) has to
// be set up here as well, or the components will look unstyled or stand still.
import { useEffect } from "react";
import { definePreview } from "@storybook/nextjs-vite";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import addonPseudo from "storybook-addon-pseudo-states";
import { Red_Hat_Display, Playfair_Display, Outfit } from "next/font/google";
import Motion from "../src/components/Motion";
import SmoothScroll from "../src/components/SmoothScroll";
import "../src/app/globals.css";

// Same three fonts as layout.tsx. Each one sets a CSS variable (--font-red-hat and so on).
const display = Red_Hat_Display({ variable: "--font-red-hat", subsets: ["latin"], weight: ["500", "600", "700"] });
const accent = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["700"], style: ["italic"] });
const body = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const FONT_CLASSES = [display.variable, accent.variable, body.variable, "antialiased"];

// globals.css reads those variables at :root (the <html> element), through the @theme
// block. So the classes must sit on <html>, exactly as layout.tsx puts them. On a wrapper
// div the variables would exist only inside that div and :root would fall back to
// system fonts.
function useHtmlFonts() {
  useEffect(() => {
    document.documentElement.classList.add(...FONT_CLASSES);
  }, []);
}

export default definePreview({
  // addonPseudo lets a story force :hover, :focus-visible and so on (parameters.pseudo).
  addons: [addonDocs(), addonA11y(), addonPseudo()],
  decorators: [
    (Story, { parameters }) => {
      useHtmlFonts();
      return (
        <>
          {/* Lenis smooth scrolling only for full-page layout stories (parameters.smoothScroll). */}
          {parameters.smoothScroll && <SmoothScroll />}
          <Story />
          {/* Button edge light, marquee drift and the AI panel timeline, as on the site. */}
          <Motion />
        </>
      );
    },
  ],
  initialGlobals: { backgrounds: { value: "light" } },
  parameters: {
    // The app uses the App Router, so next/navigation (useRouter etc.) is mocked the App Router way.
    nextjs: { appDirectory: true },
    // Flip the canvas between the site's light and dark page colours from the toolbar.
    backgrounds: {
      options: {
        light: { name: "Light page", value: "#fafafa" },
        dark: { name: "Dark page", value: "#0a0a0b" },
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
    // "todo" lists accessibility problems in the panel without failing anything.
    a11y: { test: "todo" },
    options: {
      storySort: { order: ["Introduction", "Foundations", "Basic parts", "Content blocks", "Layout", "Site"] },
    },
  },
});
