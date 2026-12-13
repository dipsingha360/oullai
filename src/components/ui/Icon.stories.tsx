import preview from "../../../.storybook/preview";
import Icon, { ICON_NAMES, Star } from "./Icon";

const meta = preview.meta({
  title: "Basic parts/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `Simple line icons on a 24px grid. Never emoji (DESIGN.md).

**Usage**
- 44px in glass cards, 30px in small cards, 18px in buttons and lists, 22px for the accordion chevron.
- Stroke 1.5 for card icons, 2.2 for arrows, 2.4 for checks.
- Colour follows the text around it unless you pass \`color\`.

**Accessibility**
- Icons are hidden from screen readers by default, because the text next to them already says the thing.
- Pass \`label\` only when the icon stands alone and means something (for example a yes or no in a table).`,
      },
    },
  },
  args: { name: "bolt", size: 44 },
  argTypes: { name: { control: "select", options: ICON_NAMES } },
});

export const Single = meta.story({});

export const All = meta.story({
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 16 }}>
      {ICON_NAMES.map((n) => (
        <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 16, borderRadius: 16, background: "#ffffff", border: "1px solid #ececef", fontSize: 12, color: "#5c5c63" }}>
          <span style={{ color: "#111111" }}>
            <Icon name={n} size={30} />
          </span>
          {n}
        </div>
      ))}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 16, borderRadius: 16, background: "#ffffff", border: "1px solid #ececef", fontSize: 12, color: "#5c5c63" }}>
        <Star size={30} />
        Star
      </div>
    </div>
  ),
});

export const WithLabel = meta.story({ args: { name: "check", size: 22, strokeWidth: 2.2, label: "Yes" } });
