// Generated from the Oullai design canvas by to_jsx.py. Edit the design source and regenerate,
// or edit here and stop regenerating this page.
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/site/Footer";
import Marquee from "@/components/site/Marquee";
import Container from "@/components/layout/Container";
import Grid from "@/components/layout/Grid";
import PageHero from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Thank You | Oullai", description: "Thanks for getting in touch with Oullai." };

export default function Page() {
  return (
    <main>
<PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Thank You" }]} title={<>{"Thanks! We'll Be in Touch"}<br /><span className="pf">{"Within 24 Hours"}</span></>} intro={"Your message is on its way. Here's what happens next."} paddingBottom={110} /><section style={{ position: "relative", padding: "80px 0 100px" }}><div className="blob rw" aria-hidden="true" style={{ position: "absolute", left: "60%", top: "0%", width: "420px", height: "420px", borderRadius: "999px", background: "rgba(47, 217, 138, 0.28)", filter: "blur(70px)", pointerEvents: "none" }}></div><Container size="text" relative><Grid gap="16px"><div className="rv" style={{ borderRadius: "20px", padding: "28px", background: "#ffffff", border: "1px solid #ececef", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ background: "var(--color-violet)", color: "#ffffff", borderRadius: "999px", padding: "3px 12px", fontSize: "14px", fontWeight: "600", alignSelf: "flex-start" }}>{"Step 1"}</span><b className="rh" style={{ fontSize: "22px", fontWeight: "600" }}>{"We Read Your Message"}</b><span style={{ color: "#5c5c63" }}>{"A designer reads it today, not a bot."}</span></div><div className="rv" style={{ borderRadius: "20px", padding: "28px", background: "#ffffff", border: "1px solid #ececef", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ background: "var(--color-violet)", color: "#ffffff", borderRadius: "999px", padding: "3px 12px", fontSize: "14px", fontWeight: "600", alignSelf: "flex-start" }}>{"Step 2"}</span><b className="rh" style={{ fontSize: "22px", fontWeight: "600" }}>{"We Reply Within 24 Hours"}</b><span style={{ color: "#5c5c63" }}>{"With questions or a link to book a call."}</span></div><div className="rv" style={{ borderRadius: "20px", padding: "28px", background: "#ffffff", border: "1px solid #ececef", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ background: "var(--color-violet)", color: "#ffffff", borderRadius: "999px", padding: "3px 12px", fontSize: "14px", fontWeight: "600", alignSelf: "flex-start" }}>{"Step 3"}</span><b className="rh" style={{ fontSize: "22px", fontWeight: "600" }}>{"You Get a Fixed Quote"}</b><span style={{ color: "#5c5c63" }}>{"Within a day of the call, in writing."}</span></div></Grid><div style={{ display: "flex", justifyContent: "center", gap: "14px", marginTop: "40px" }}><Button href="/projects">{"See Our Projects"}</Button><Link href="/" style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 22px", borderRadius: "8px", border: "1px solid #d4d4d8", color: "#111111", fontWeight: "600", textDecoration: "none" }}>{"Back to Home"}</Link></div></Container></section><Marquee /><Footer />
    </main>
  );
}
