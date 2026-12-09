import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C1121F",
};

export const metadata: Metadata = {
  title: "Eulim Secret Santa | CHRIST University Delhi NCR",
  description:
    "Join Eulim Science Club's Secret Santa exchange — get matched, chat anonymously with your Secret Santa and your giftee, and celebrate Christmas together.",
  appleWebApp: {
    capable: true,
    title: "Secret Santa",
    statusBarStyle: "default",
  },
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
      <body className="min-h-full bg-white text-[#221D1E] antialiased selection:bg-[#C1121F]/15 selection:text-[#C1121F]">
        {children}
      </body>
    </html>
  );
}
