import type { ReactNode } from "react";
import Badge from "@/components/ui/Badge";

// One step of a process: a numbered violet circle on a rail at the left, then a white card
// with a "Step N" pill, title, text, a label and task chips, and a floating 3D shape in the
// step's colour. Stack them; set `last` on the final one so the rail fades out.

export type StepCardProps = {
  step: number;
  title: ReactNode;
  children: ReactNode;
  /** Label above the chips, e.g. "Tasks Involved". */
  tasksLabel?: string;
  tasks?: string[];
  /** Colour of the floating shape. */
  color?: string;
  last?: boolean;
};

export default function StepCard({ step, title, children, tasksLabel = "Tasks Involved", tasks = [], color = "#6c3bff", last = false }: StepCardProps) {
  return (
    <div className="rg" style={{ display: "grid", gridTemplateColumns: "46px 1fr", gap: "32px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ width: "46px", height: "46px", borderRadius: "999px", background: "var(--color-violet)", color: "#ffffff", display: "grid", placeItems: "center", fontWeight: "700" }}>{step}</span>
        <span style={{ flex: "1", width: "3px", background: last ? "linear-gradient(180deg, var(--color-violet), rgba(0,0,0,0))" : "linear-gradient(180deg, var(--color-violet), #ececef)", marginTop: "4px" }}></span>
      </div>
      <div className="rg rv" style={{ marginBottom: "26px", borderRadius: "24px", background: "#ffffff", border: "1px solid #ececef", padding: "32px", display: "grid", gridTemplateColumns: "1fr 160px", gap: "24px", alignItems: "center", boxShadow: "0 20px 40px -30px rgba(0,0,0,.2)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
          <Badge kind="step">{`Step ${step}`}</Badge>
          <h3 className="rh" style={{ margin: "0", fontSize: "28px", fontWeight: "600" }}>{title}</h3>
          <p style={{ margin: "0", color: "#5c5c63" }}>{children}</p>
          {tasks.length > 0 && (
            <>
              <b style={{ fontWeight: "500", marginTop: "6px" }}>{tasksLabel}</b>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {tasks.map((t) => (
                  <Badge key={t} kind="chip">{t}</Badge>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="float" aria-hidden="true" style={{ width: "120px", height: "120px", justifySelf: "center", borderRadius: "30px", transform: "rotate(14deg)", background: `conic-gradient(from 200deg, #1b0f6b, ${color}, #ffffff, ${color}, #1b0f6b)`, boxShadow: `inset 0 0 18px rgba(255,255,255,.6), 0 20px 40px -10px ${color}` }}></div>
      </div>
    </div>
  );
}
