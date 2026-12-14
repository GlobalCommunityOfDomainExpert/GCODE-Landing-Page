import { ANIMATIONS_OFF } from "@/lib/motion";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ScrollReveal from "@/components/layout/ScrollReveal";
import SoonDialog from "@/components/layout/SoonDialog";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gcode.in"),
  title: {
    default: "GCODE | Global Community of Domain Experts",
    template: "%s | GCODE",
  },
  description:
    "GCODE is a global platform that connects domain experts, industry professionals, and interns to collaborate, share expertise, and drive innovation.",
  icons: { icon: "/favicon.ico" },
  openGraph: { siteName: "GCODE", type: "website", images: ["/assets/img/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#1b3041" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior: Next 16 only turns off the CSS smooth scroll while navigating when this is set;
    // without it, the jump to the top of a new page animates and can stop near the bottom.
    <html lang="en" data-scroll-behavior="smooth" data-motion={ANIMATIONS_OFF ? "off" : undefined}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a className="absolute -left-[999px] top-2 z-[100] rounded-lg bg-navy px-3.5 py-2 text-white focus:left-2" href="#main">Skip to content</a>
        {children}
        <SoonDialog />
        <ScrollReveal />
      </body>
    </html>
  );
}
