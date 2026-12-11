"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BUDGETS, SERVICES, sendForm } from "@/lib/site";

const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8 };
const field: CSSProperties = {
  width: "100%",
  border: 0,
  borderBottom: "1px solid #d4d4d8",
  borderRadius: 0,
  padding: "6px 0 12px",
  background: "transparent",
  color: "#111111",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
};

export default function InquiryForm({ variant = "card" }: { variant?: "card" | "plain" }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const ok = await sendForm({ subject: `New project inquiry from ${data.name || data.email}`, ...data });
    if (ok) router.push("/thank-you");
    else setState("error");
  }

  const card: CSSProperties =
    variant === "card"
      ? { background: "#ffffff", color: "#111111", borderRadius: 24, padding: 36, boxShadow: "0 40px 80px -40px rgba(108, 59, 255, 0.6)" }
      : { alignContent: "start" };
  const name = (t: string, req = false) => (
    <span className="rh" style={{ fontSize: variant === "card" ? 15 : 16, fontWeight: 600, color: "#111111" }}>
      {t}
      {req && "*"}
    </span>
  );

  return (
    <form
      className="rg inquiry"
      aria-label="Project inquiry"
      onSubmit={onSubmit}
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "26px 24px", ...card }}
    >
      <label style={{ ...label, gridColumn: "1 / -1" }}>
        {name("Full Name")}
        <input name="name" autoComplete="name" placeholder="Jane Doe" style={field} />
      </label>
      <label style={label}>
        {name("Your Email", true)}
        <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" style={field} />
      </label>
      <label style={label}>
        {name("WhatsApp Number")}
        <input name="whatsapp" type="tel" autoComplete="tel" placeholder="+1 234 567 890" style={field} />
      </label>
      <label style={{ ...label, gridColumn: "1 / -1" }}>
        {name("Service you need", variant === "plain")}
        <select name="service" required={variant === "plain"} defaultValue="" style={field}>
          <option value="" disabled>
            Ex. Web Design
          </option>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label style={{ ...label, gridColumn: "1 / -1" }}>
        {name("Project Budget (optional)")}
        <select name="budget" defaultValue="" style={field}>
          <option value="">Pick a range</option>
          {BUDGETS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label style={{ ...label, gridColumn: "1 / -1" }}>
        {name("Project Details", true)}
        <textarea name="details" required rows={3} placeholder="I want to redesign my website..." style={{ ...field, resize: "vertical" }} />
      </label>
      <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <button
          type="submit"
          className="vb"
          disabled={state === "sending"}
          style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 50, padding: "0 24px", borderRadius: 8, background: "var(--color-violet)", color: "#ffffff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}
        >
          {state === "sending" ? "Sending..." : "Send Inquiry"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 14, color: "#b42318" }}>
          {state === "error" && "That didn't send. Please try again or email us directly."}
        </p>
      </div>
    </form>
  );
}
