import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

/*
 * Display font: Fraunces — warm, characterful serif (the "soulful" part).
 * Body font: Instrument Sans — clean, precise (the "labs" part).
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soulful Labs — Business Advisor",
  description:
    "A business-first AI studio. Turn your website into a warm, actionable growth plan in 30 seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable}`}
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
