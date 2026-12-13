// Storybook's main config. It runs in Node, not the browser, and decides:
// - which files count as stories (the `stories` globs)
// - which addons load (docs pages, accessibility checks)
// - which framework renders them (Next.js, built with Vite)
import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@storybook/addon-docs", // builds a docs page for each component tagged "autodocs"
    "@storybook/addon-a11y", // adds an Accessibility tab that checks contrast, labels and so on
    "storybook-addon-pseudo-states", // a toolbar button and a story parameter to force :hover, :focus and so on
  ],
  // nextjs-vite understands next/link, next/navigation, next/font and the @/ path alias,
  // so components from the app render here without any changes.
  framework: "@storybook/nextjs-vite",
  // Storybook builds with Vite, which knows nothing about the app's Turbopack setup.
  // This adds Tailwind's Vite plugin so src/app/globals.css compiles here too.
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
});
