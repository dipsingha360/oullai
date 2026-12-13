"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BUDGETS, SERVICES, sendForm } from "@/lib/site";
import Button from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Field";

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
  const size = variant === "card" ? "card" : "plain";

  return (
    <form
      className="rg inquiry"
      aria-label="Project inquiry"
      onSubmit={onSubmit}
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "26px 24px", ...card }}
    >
      <Input label="Full Name" size={size} name="name" autoComplete="name" placeholder="Jane Doe" />
      <Input label="Your Email" size={size} wide={false} required name="email" type="email" autoComplete="email" placeholder="you@company.com" />
      <Input label="WhatsApp Number" size={size} wide={false} name="whatsapp" type="tel" autoComplete="tel" placeholder="+1 234 567 890" />
      <Select label="Service you need" size={size} required={variant === "plain"} name="service" options={SERVICES} placeholder="Ex. Web Design" placeholderDisabled />
      <Select label="Project Budget (optional)" size={size} name="budget" options={BUDGETS} placeholder="Pick a range" />
      <Textarea label="Project Details" size={size} required name="details" placeholder="I want to redesign my website..." />
      <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <Button type="submit" loading={state === "sending"}>
          Send Inquiry
        </Button>
        <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 14, color: "#b42318" }}>
          {state === "error" && "That didn't send. Please try again or email us directly."}
        </p>
      </div>
    </form>
  );
}
