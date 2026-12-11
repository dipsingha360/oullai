export const SERVICES = [
  "UI/UX Design",
  "Product Design",
  "Brand & Logo Design",
  "Graphic Design",
  "Social Media Design",
  "Web Design",
  "AI Website Redesign",
  "Website Design with Claude",
  "AI Video & Motion Design",
  "AI Content & Visual Production",
  "Vibe-Coded App Redesign",
  "AI Product Launch Video",
  "AI Chatbot UX Audit",
  "AI Accessibility Audit",
  "AI Pitch Deck Design",
  "AI Enablement & Training",
  "AI Agent UX Design",
  "AI Startup Branding & Website",
];

export const BUDGETS = ["Under $1,000", "$1,000 to $3,000", "$3,000 to $7,500", "$7,500 to $15,000", "$15,000+", "Not sure yet"];

// Web3Forms sends form entries to Oullai's inbox. Get a free key at web3forms.com
// and set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel.
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export async function sendForm(data: Record<string, string>) {
  if (!WEB3FORMS_KEY) {
    console.warn("NEXT_PUBLIC_WEB3FORMS_KEY is not set, so the form was not sent.");
    return false;
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...data }),
  });
  const json = await res.json().catch(() => ({}));
  return res.ok && json.success !== false;
}
