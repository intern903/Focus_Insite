import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soulful Labs — Business Advisor",
  description:
    "AI-powered business advisor. Get a premium, instant snapshot of your growth opportunities and the best-fit Soulful Labs service.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="app-bg min-h-screen font-sans">
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
