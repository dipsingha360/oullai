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

Stories live next to their component as `*.stories.tsx`. Config is in `.storybook/`. The toolbar has a button to force hover and focus states, and the Accessibility tab checks contrast and labels.

## Design system

| Folder | What's in it |
| --- | --- |
| `src/design/tokens.ts` | Colours, type scale, spacing, radius, shadow and motion values |
| `src/components/ui` | Button, Pill, Badge, TextLink, Icon, Input / Textarea / Select, Checkbox, Tooltip |
| `src/components/blocks` | SectionHeader, cards (glass, step, pricing, case, service, story), Accordion, Tabs, Breadcrumb |
| `src/components/layout` | Container, Grid, PageHero, HomeHero, DarkPanel, Backdrop |
| `src/components/site` | Dock, Consult, Marquee, Footer, InquiryForm, NewsletterForm |

The pages are generated from the design canvas by `to_jsx.py`. After generating, run

```bash
python3 scripts/componentize.py src/app src/components/site
```

It swaps the repeated inline markup for the components above. It only replaces blocks that match a component exactly, so the pages look the same before and after. (`to_jsx.py` now runs it for you at the end.)

## Design source

The design spec (colours, type, texture, motion, page templates) lives in the project's DESIGN.md. Proof content such as client names, numbers and quotes is demo content and stays marked with a "Demo" badge until real work replaces it.
