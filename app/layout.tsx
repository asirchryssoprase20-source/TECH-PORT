import type { Metadata, Viewport } from "next";
import { Sora, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Asir MJ Chryssoprase | Embedded systems, AI and electronics", template: "%s | Asir MJ Chryssoprase" },
  description: "Portfolio of Asir MJ Chryssoprase, a third-year EEE student at Ramco Institute of Technology building toward embedded systems engineering, AI and electronics R&D.",
  openGraph: { type: "website", title: "Asir MJ Chryssoprase", description: "Think across disciplines. Build beyond boundaries.", images: [{ url: "/images/enigma-setup.webp", width: 1600, height: 900, alt: "ENIGMA Li-Fi prototype" }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#650E18", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
