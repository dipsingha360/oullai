import preview from "../../../.storybook/preview";
import GlassCard from "./GlassCard";
import StepCard from "./StepCard";
import PricingCard from "./PricingCard";
import CaseCard from "./CaseCard";
import ServiceCard, { ServiceTile } from "./ServiceCard";
import StoryCard from "./StoryCard";
import Grid from "@/components/layout/Grid";

// One file for all the cards, so they can be compared side by side. Each card is its own
// component with its own props table on the Docs page.

const meta = preview.meta({
  title: "Content blocks/Cards",
  component: GlassCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `The card types the pages use. Each one matches the live markup exactly.

| Card | Where | Notes |
| --- | --- | --- |
| \`GlassCard\` | Dark panels ("How we work") | Line icon, title, short text. \`size="small"\` for numbered steps. |
| \`StepCard\` | Our Process | Numbered rail, "Step N" pill, task chips, floating shape. Set \`last\` on the final one. |
| \`PricingCard\` | Pricing | "Fixed Quote" instead of a price. \`picked\` on the middle card only. |
| \`CaseCard\` | Projects grid | Title as "Name: What Changed", two-line text, one industry chip. |
| \`ServiceCard\` / \`ServiceTile\` | Services, Pricing | Group card with a two-column service list / small link card. |
| \`StoryCard\` | Every page's client stories row | Quote, name, role, photo slot. |

**Accessibility**
- Card titles are \`<h3>\` (or \`<b>\` in small cards), under the section's \`<h2>\`.
- Linked cards (CaseCard, ServiceTile) are one link each, so the whole card is one tab stop with a clear name.
- Decorative shapes and icons are hidden from screen readers.
- Placeholder quotes and names stay in [brackets] with a Demo badge nearby.`,
      },
    },
  },
  args: { icon: "bulb", title: "Built Around Your Customers", children: "We start with who you sell to and what they need to see, so every screen has a job." },
});

export const Glass = meta.story({ globals: { backgrounds: { value: "dark" } }, decorators: [(S) => <div style={{ maxWidth: 360, color: "#fafafa" }}><S /></div>] });

export const GlassGrid = meta.story({
  globals: { backgrounds: { value: "dark" } },
  render: () => (
    <div style={{ color: "#fafafa" }}>
      <Grid cols={3}>
        <GlassCard icon="bulb" title="Built Around Your Customers">We start with who you sell to and what they need to see.</GlassCard>
        <GlassCard icon="support" title="Support After Launch">Small fixes and questions after handover are part of the deal.</GlassCard>
        <GlassCard icon="pen" title="One Team for Everything">Brand, web, product and video from the same designers.</GlassCard>
      </Grid>
      <div style={{ height: 24 }} />
      <Grid cols={4} gap="16px">
        <GlassCard size="small" icon="chat" title="1. Free Strategy Call">We talk through your goals, customers and timeline.</GlassCard>
        <GlassCard size="small" icon="doc" title="2. Fixed Quote in 24 Hours">A written scope, timeline and price.</GlassCard>
        <GlassCard size="small" icon="bolt" title="3. First Designs in Days">We share first directions early, so you can steer.</GlassCard>
        <GlassCard size="small" icon="code" title="4. Build, Launch, Handover">Final files and a walkthrough so your team owns it.</GlassCard>
      </Grid>
    </div>
  ),
});

export const Step = meta.story({
  render: () => (
    <div style={{ maxWidth: 1040 }}>
      <StepCard step={1} title="Free Strategy Call" tasksLabel="What We Cover" tasks={["Your Goals", "Your Customers", "Timeline", "Budget Range"]}>
        Thirty minutes to understand your business, customers and goals.
      </StepCard>
      <StepCard step={2} title="Fixed Quote and Plan" tasksLabel="What You Get" tasks={["Written Scope", "Timeline", "Fixed Price"]} color="#2fd98a" last>
        Within 24 hours you get a written scope, timeline and fixed price.
      </StepCard>
    </div>
  ),
});

const pkg = {
  items: ["Research and a short discovery call", "High-fidelity page designs", "Desktop, tablet and mobile", "Developer handoff"],
  quote: "[Demo quote] Clear, quick and exactly what we asked for.",
  who: "Founder @ [Company]",
};

export const Pricing = meta.story({
  globals: { backgrounds: { value: "dark" } },
  render: () => (
    <div style={{ color: "#fafafa" }}>
      <Grid cols={3} gap="20px" align="start">
        <PricingCard name="Launch Package" kind="Design only" {...pkg} />
        <PricingCard name="Growth Package" kind="Design + build" {...pkg} picked />
        <PricingCard name="Signature Package" kind="Design + build + brand" {...pkg} />
      </Grid>
    </div>
  ),
});

export const Case = meta.story({
  render: () => (
    <Grid cols={2} gap="56px 32px">
      <CaseCard href="/projects/ledgerly" title="Ledgerly: Budgeting That Finally Feels Calm" description="A founder built a budgeting app with AI tools. We redesigned sign-up, budgets and insights so new users stay past day one." industry="FinTech" coverColor="#d7e3ff" coverLabel="Ledgerly cover" />
      <CaseCard href="/projects/ledgerly" title="[Project]: [What Changed]" description="Two lines about the problem and what the redesign changed for the business." industry="SaaS" coverColor="#ffd0de" />
    </Grid>
  ),
});

export const CaseHover = meta.story({ ...Case.input, parameters: { pseudo: { hover: true } } });

export const Service = meta.story({
  render: () => (
    <div style={{ maxWidth: 1040 }}>
      <ServiceCard
        title="UI/UX & Product Design"
        description="We design apps and software that are easy to use from the first tap."
        photoLabel="UI/UX & Product Design photo: designer at work"
        services={["UI/UX Design", "Product Design", "Vibe-Coded App Redesign", "AI Agent UX Design"].map((label) => ({ label, href: "/services/ai-website-redesign" }))}
      />
    </div>
  ),
});

export const Tile = meta.story({
  render: () => (
    <Grid cols={3} gap="16px">
      <ServiceTile icon="palette" title="Brand & Logo Design" href="/services/ai-website-redesign">Logo, colours, type and a short brand guide.</ServiceTile>
      <ServiceTile icon="video" title="AI Product Launch Video" href="/services/ai-website-redesign">A short video that explains your product.</ServiceTile>
      <ServiceTile icon="chat" title="AI Chatbot UX Audit" href="/services/ai-website-redesign">Find where your chatbot loses people.</ServiceTile>
    </Grid>
  ),
});

export const TileFocus = meta.story({ ...Tile.input, parameters: { pseudo: { focusVisible: true } } });

export const Story = meta.story({
  render: () => (
    <div style={{ display: "flex", gap: 20, overflow: "auto" }}>
      <StoryCard quote="Oullai took an app we built with AI tools and made it feel like a real product." name="[Client Name]" role="Founder @ [SaaS Startup]" />
      <StoryCard quote="One team handled our logo, site and launch visuals." name="[Client Name]" role="Co-founder @ [Coffee Brand]" color="#dcd3ff" />
    </div>
  ),
});

export const StoryDark = meta.story({
  globals: { backgrounds: { value: "dark" } },
  render: () => <StoryCard dark quote="They found problems in our chatbot that our own team had stopped noticing." name="[Client Name]" role="Product Lead @ [HealthTech]" color="#bfe6ff" />,
});
