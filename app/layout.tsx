import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { portfolio } from "./content";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: `${portfolio.name} — ${portfolio.role}`,
  description: portfolio.hero.description,
  icons: { icon: "/teds-logo.png", shortcut: "/teds-logo.png" },
  openGraph: {
    title: `${portfolio.name} — ${portfolio.role}`,
    description: portfolio.hero.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09070f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
