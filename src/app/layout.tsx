import type { Metadata, Viewport } from "next";
import { Mona_Sans, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { AnomalyProvider } from "@/lib/anomalies";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Dock from "@/components/Dock";
import Reveal from "@/components/Reveal";
import Tactile from "@/components/Tactile";
import JsonLd from "@/components/JsonLd";
import { PERSON, SITE, WEBSITE, pageMeta } from "@/lib/seo";
import "./globals.css";
import "./demos.css";

// Headlines: Mona Sans, heavy and stretched wide on its width axis.
const display = Mona_Sans({
  subsets: ["latin"],
  variable: "--f-display",
  axes: ["wdth"],
  display: "swap",
});

// Everything else.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--f-sans",
  display: "swap",
});

// Only for real code, never for decorative labels.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--f-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...pageMeta({
    path: "/",
    title: "Kshitij Jha, software developer in the UK and Mauritius",
    description:
      "Computer Science student at the University of Kent looking for a 12-month software engineering placement from July 2027. Hackathon winner, co-founder of Black Reef.",
  }),
  title: { default: "Kshitij Jha, software developer in the UK and Mauritius", template: "%s | Kshitij Jha" },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      {/* Extensions like Grammarly stamp attributes on <body> before hydration. */}
      <body suppressHydrationWarning>
        <JsonLd data={PERSON} />
        <JsonLd data={WEBSITE} />
        <AnomalyProvider>
          <SmoothScroll />
          <Header />
          {children}
          <Dock />
          <Reveal />
          <Tactile />
        </AnomalyProvider>
      </body>
    </html>
  );
}
