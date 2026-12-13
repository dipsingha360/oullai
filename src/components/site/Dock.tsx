// Generated from the Oullai design canvas by to_jsx.py, then edited by hand.
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Dock() {
  return (
    <>
<nav className="dock" aria-label="Main" style={{ position: "fixed", left: "50%", bottom: "20px", transform: "translateX(-50%)", zIndex: "50", display: "flex", alignItems: "center", gap: "2px", background: "#0a0a0b", border: "1px solid #1f3d2e", borderRadius: "12px", padding: "6px", boxShadow: "0 0 0 1px rgba(47, 217, 138, 0.15), 0 0 24px rgba(47, 217, 138, 0.12), 0 20px 40px -12px rgba(0, 0, 0, 0.6)" }}><Link className="dk" href="/projects">{"Projects"}</Link><Link className="dk" href="/services">{"Services"}</Link><Button href="/contact" size="dock">{"Let's Talk"}</Button><Link className="dk" href="/pricing">{"Pricing"}</Link><div className="more" style={{ position: "relative" }}><Link className="dk" href="/about" aria-haspopup="true">{"More"}</Link><div className="more-menu" style={{ position: "absolute", right: "0", bottom: "54px", width: "190px", background: "#0a0a0b", border: "1px solid #26262b", borderRadius: "12px", padding: "6px", flexDirection: "column", gap: "2px" }}><Link className="dk" href="/about" style={{ width: "100%", justifyContent: "flex-start" }}>{"About Us"}</Link><Link className="dk" href="/process" style={{ width: "100%", justifyContent: "flex-start" }}>{"Our Process"}</Link><Link className="dk" href="/faq" style={{ width: "100%", justifyContent: "flex-start" }}>{"FAQ"}</Link><Link className="dk" href="/contact" style={{ width: "100%", justifyContent: "flex-start" }}>{"Contact"}</Link></div></div></nav>
    </>
  );
}
