# oullai.com

Website for Oullai, an AI-powered design studio.

## Stack

Next.js (App Router, TypeScript), Tailwind CSS, GSAP with ScrollTrigger, Lenis smooth scroll, canvas background effects, Cal.com booking embed, Web3Forms for forms, hosted on Vercel.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Storybook

Storybook shows the site's components one at a time, outside the pages, so you can see every state of a component and check it in isolation.

```bash
npm run storybook        # opens http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

Stories live next to their component as `*.stories.tsx`. Config is in `.storybook/`.

## Design source

The design spec (colours, type, texture, motion, page templates) lives in the project's DESIGN.md. Proof content such as client names, numbers and quotes is demo content and stays marked with a "Demo" badge until real work replaces it.
