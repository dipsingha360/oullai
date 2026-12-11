"use client";

import { useState, type FormEvent } from "react";
import { sendForm } from "@/lib/site";

export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setState((await sendForm({ subject: "New newsletter signup", email })) ? "done" : "error");
  }

  if (state === "done") {
    return <p style={{ margin: 0, color: "#13804d", fontSize: 15 }}>Thanks. You&apos;re on the list.</p>;
  }

  return (
    <form aria-label="Newsletter" onSubmit={onSubmit} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8, width: 280, maxWidth: "100%", height: 44, padding: "0 14px", border: "1px solid #e4e4e7", borderRadius: 8, background: "#ffffff", color: "#8a8a93" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
        <span className="sr-only">Email address</span>
        <input name="email" type="email" required placeholder="Your email here" style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", fontSize: 14, fontFamily: "inherit", color: "#111111" }} />
      </label>
      <button
        type="submit"
        className="vb"
        disabled={state === "sending"}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 44, padding: "0 24px", borderRadius: 8, background: "var(--color-violet)", color: "#ffffff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}
      >
        {state === "sending" ? "Sending..." : "Subscribe"}
      </button>
      {state === "error" && <p role="status" style={{ margin: 0, width: "100%", fontSize: 14, color: "#b42318" }}>That didn&apos;t go through. Please try again.</p>}
    </form>
  );
}
