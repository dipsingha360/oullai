"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GROUPS: { title: ReactNode; text: string; href: string; colors: [string, string] }[] = [
  { title: <>UI/UX <span className="pf">Design</span></>, text: "UI/UX Design, Product Design, Vibe-Coded App Redesign, AI Agent UX Design.", href: "/services", colors: ["#bfe6ff", "#e2ffb8"] },
  { title: <>Brand &amp; <span className="pf">Logo</span></>, text: "Brand & Logo Design, Graphic Design, Social Media Design, AI Pitch Deck Design.", href: "/services", colors: ["#ffb3b8", "#ffd36b"] },
  { title: <>Web <span className="pf">Design</span></>, text: "Web Design, AI Website Redesign, Website Design with Claude, AI Startup Branding & Website.", href: "/services", colors: ["#ff8a4c", "#dcd3ff"] },
  { title: <>AI Video &amp; <span className="pf">Content</span></>, text: "AI Video & Motion Design, AI Product Launch Video, AI Content & Visual Production.", href: "/services", colors: ["#1fb5c7", "#ffd36b"] },
  { title: <>AI Audits &amp; <span className="pf">Training</span></>, text: "AI Chatbot UX Audit, AI Accessibility Audit, AI Enablement & Training.", href: "/services", colors: ["#9ac79a", "#c7c9ff"] },
];

function Copy({ g }: { g: (typeof GROUPS)[number] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h3 className="rh" style={{ margin: 0, fontSize: "clamp(28px, 2.78vw, 40px)", lineHeight: 1.15, fontWeight: 700 }}>{g.title}</h3>
      <div style={{ height: 1, background: "linear-gradient(90deg, #6c3bff, rgba(108, 59, 255, 0))" }} />
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#d4d4d8" }}>{g.text}</p>
      <Link href={g.href} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#9b7bff", fontWeight: 700, textDecoration: "none", minHeight: 44 }}>
        See More
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </Link>
    </div>
  );
}

function Sample({ bg, offset }: { bg: string; offset?: boolean }) {
  return (
    <div data-picture-slot="" style={{ flex: "1 1 0", minWidth: 0, aspectRatio: "4 / 5", marginTop: offset ? 60 : 0, borderRadius: 18, background: bg, display: "grid", placeItems: "center", color: "#111111", fontSize: 13 }}>
      Work sample
    </div>
  );
}

// The service list on the home page. On wide screens the copy sits in a sticky
// window on the left and slides up to the next group as its work samples scroll by.
export default function ServicesScroll() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".svc-copy-item", root.current);
      const groups = gsap.utils.toArray<HTMLElement>(".svc-group", root.current);
      groups.forEach((group, i) => {
        if (i === 0) return;
        ScrollTrigger.create({
          trigger: group,
          start: "top center",
          onEnter: () => show(i),
          onLeaveBack: () => show(i - 1),
        });
      });
      function show(n: number) {
        items.forEach((el, i) => {
          gsap.to(el, { yPercent: i < n ? -100 : i === n ? 0 : 100, autoAlpha: i === n ? 1 : 0, duration: 0.7, ease: "power3.out", overwrite: true });
        });
      }
      gsap.set(items, { yPercent: (i) => (i === 0 ? 0 : 100), autoAlpha: (i) => (i === 0 ? 1 : 0) });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="svc">
      <div className="svc-left">
        <div className="svc-window">
          {GROUPS.map((g, i) => (
            <div key={i} className="svc-copy-item">
              <Copy g={g} />
            </div>
          ))}
        </div>
      </div>
      <div className="svc-right">
        {GROUPS.map((g, i) => (
          <div key={i} className="svc-group">
            <div className="svc-inline-copy">
              <Copy g={g} />
            </div>
            <div style={{ display: "flex", gap: 28 }}>
              <Sample bg={g.colors[0]} />
              <Sample bg={g.colors[1]} offset />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
