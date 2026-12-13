import preview from "../../../.storybook/preview";
import Container from "./Container";
import Grid from "./Grid";
import PageHero from "./PageHero";
import HomeHero from "./HomeHero";
import DarkPanel from "./DarkPanel";
import Backdrop from "./Backdrop";
import SectionHeader, { Accent } from "@/components/blocks/SectionHeader";
import GlassCard from "@/components/blocks/GlassCard";
import Button from "@/components/ui/Button";

const meta = preview.meta({
  title: "Layout/Page structure",
  component: Container,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    smoothScroll: true,
    docs: {
      description: {
        component: `The parts every page is built on.

| Part | What it does |
| --- | --- |
| \`Container\` | The page column: \`wide\` 1176px, \`text\` 1040px, \`reading\` 880px, 24px side padding. |
| \`Grid\` | Equal columns that fold to two on tablets and one on phones. |
| \`PageHero\` | The compact dark hero on inner pages: wordmark, breadcrumb, headline, intro, extras. 32px round bottom. |
| \`HomeHero\` | The home page hero with the live dot grid, headline, Let's Talk and the drifting shots row. |
| \`DarkPanel\` | Rounded dark section inset 12px from the edge, with mint and violet glows, dots, grain and the gem. |
| \`Backdrop\` | The glow + dots + grain stack on its own, for any dark box. |

**Usage**
- One hero per page; it holds the page's only \`<h1>\`.
- Light sections sit on #FAFAFA with about 110px padding top and bottom.
- Click any dark surface to see the water-drop ripple.

**Accessibility**
- Glows, dots, grain and gems are decorative and hidden from screen readers.
- The breathing glow, floating gem and drifting rows stop under reduced motion.
- Grids fold to one column on phones, so nothing needs sideways scrolling.`,
      },
    },
  },
});

const Box = ({ n }: { n: number }) => (
  <div style={{ height: 120, borderRadius: 16, background: "#efe9ff", border: "1px solid #dcd3ff", display: "grid", placeItems: "center", color: "#4a28c9", fontWeight: 600 }}>{n}</div>
);

export const Containers = meta.story({
  render: () => (
    <div style={{ padding: "40px 0", display: "grid", gap: 16 }}>
      {(["wide", "text", "reading"] as const).map((size) => (
        <Container key={size} size={size}>
          <div style={{ padding: 16, borderRadius: 12, background: "#ffffff", border: "1px dashed #6c3bff", fontSize: 14 }}>{size}</div>
        </Container>
      ))}
    </div>
  ),
});

export const Grids = meta.story({
  render: () => (
    <Container style={{ padding: "40px 24px", display: "grid", gap: 32 }}>
      <Grid cols={3}>{[1, 2, 3].map((n) => <Box key={n} n={n} />)}</Grid>
      <Grid cols={4} gap="16px">{[1, 2, 3, 4].map((n) => <Box key={n} n={n} />)}</Grid>
      <Grid cols={2} gap="56px 32px">{[1, 2].map((n) => <Box key={n} n={n} />)}</Grid>
    </Container>
  ),
});

export const InnerPageHero = meta.story({
  render: () => (
    <PageHero
      crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      title={
        <>
          Premium Design,
          <br />
          <Accent>Priced Around Your Project</Accent>
        </>
      }
      intro="No fixed price list. Pick what you need, book a free call, and get a fixed quote within 24 hours."
    >
      <div style={{ marginTop: 14 }}>
        <Button href="/contact">Book a Call</Button>
      </div>
    </PageHero>
  ),
});

export const ServiceDetailHero = meta.story({
  render: () => (
    <PageHero full crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "AI Website Redesign" }]} title={<>AI Website Redesign, <Accent>Done by Designers</Accent></>} intro="We redesign your website with AI speed and a senior designer's eye." />
  ),
});

export const Home = meta.story({ render: () => <HomeHero /> });

export const Panel = meta.story({
  render: () => (
    <div style={{ padding: "40px 0" }}>
      <DarkPanel>
        <SectionHeader dark size={46} tag="How We Work" title={<>Thoughtful <Accent>UI/UX Design</Accent></>} />
        <Grid cols={3}>
          <GlassCard icon="bulb" title="Built Around Your Customers">Every screen has a job.</GlassCard>
          <GlassCard icon="support" title="Support After Launch">Small fixes are part of the deal.</GlassCard>
          <GlassCard icon="pen" title="One Team for Everything">Brand, web, product and video.</GlassCard>
        </Grid>
      </DarkPanel>
    </div>
  ),
});

export const BackdropOnly = meta.story({
  render: () => (
    <div style={{ position: "relative", height: 320, overflow: "hidden", background: "#0a0a0b", borderRadius: 32, margin: 12 }}>
      <Backdrop glow="consult" dots="0.4" />
      <p style={{ position: "relative", margin: 0, padding: 32, color: "#d4d4d8" }}>Click anywhere for the water drop.</p>
    </div>
  ),
});
