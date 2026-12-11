import type { Metadata } from "next";
import { Red_Hat_Display, Playfair_Display, Outfit } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Dock from "@/components/site/Dock";
import Motion from "@/components/Motion";
import "./globals.css";

const display = Red_Hat_Display({
  variable: "--font-red-hat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const accent = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

const body = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "Oullai | AI-Powered Design Studio", template: "%s" },
  description:
    "Design for startups, small businesses and solo founders. Websites, brands, products and launch videos, built with AI and finished by senior designers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${accent.variable} ${body.variable} antialiased`}
    >
      <body>
        <SmoothScroll />
        <div style={{ overflowX: "clip" }}>{children}</div>
        <Dock />
        <Motion />
      </body>
    </html>
  );
}
