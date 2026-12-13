"use client";

import { useState, type FormEvent } from "react";
import { sendForm } from "@/lib/site";
import Button from "@/components/ui/Button";
import { EmailInput } from "@/components/ui/Field";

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
      <EmailInput state={state === "error" ? "error" : "default"} />
      <Button type="submit" size="sm" arrow={false} loading={state === "sending"}>
        Subscribe
      </Button>
      {state === "error" && <p role="status" style={{ margin: 0, width: "100%", fontSize: 14, color: "#b42318" }}>That didn&apos;t go through. Please try again.</p>}
    </form>
  );
}
