import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eulim Secret Santa 2026 | School of Sciences, CHRIST Delhi NCR",
  description:
    "Unwrap the Mystery at Eulim Science Club's Secret Santa & Holiday Gala 2026 — School of Sciences, CHRIST (Deemed to be University), Delhi NCR Campus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFFDF9] text-[#1E2420] antialiased selection:bg-[#C1121F]/15 selection:text-[#1B4332]">
        {children}
      </body>
    </html>
  );
}
