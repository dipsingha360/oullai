import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

// Accordion rows: plain rows with a thin divider and a chevron (DESIGN.md). Built on the
// native <details> element, so it opens with a click, Enter or Space and works without
// JavaScript. Number the rows when they list reasons ("1. We Spot...").

export type AccordionItemProps = {
  question: ReactNode;
  children: ReactNode;
  open?: boolean;
  dark?: boolean;
};

export function AccordionItem({ question, children, open = false, dark = false }: AccordionItemProps) {
  return (
    <details open={open} style={{ borderBottom: dark ? "1px solid #26262b" : "1px solid #e4e4e7", padding: "14px 0" }}>
      <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", cursor: "pointer", listStyle: "none", minHeight: "32px", color: dark ? "#fafafa" : "#111111", fontSize: "17px" }}>
        {question}
        <span style={{ color: dark ? "#a1a1aa" : "#5c5c63", flex: "none" }}>
          <Icon name="chevron" size={22} strokeWidth={1.6} />
        </span>
      </summary>
      <p style={{ margin: "10px 0 4px", color: dark ? "#a1a1aa" : "#5c5c63", fontSize: "15px", lineHeight: "1.6" }}>{children}</p>
    </details>
  );
}

export type AccordionProps = {
  items: { question: ReactNode; answer: ReactNode }[];
  /** Puts "1. ", "2. " in front of each question. */
  numbered?: boolean;
  /** Opens the first row. */
  openFirst?: boolean;
  dark?: boolean;
};

export default function Accordion({ items, numbered = false, openFirst = true, dark = false }: AccordionProps) {
  return (
    <div>
      {items.map((it, i) => (
        <AccordionItem key={i} open={openFirst && i === 0} dark={dark} question={numbered ? <>{`${i + 1}. `}{it.question}</> : it.question}>
          {it.answer}
        </AccordionItem>
      ))}
    </div>
  );
}
