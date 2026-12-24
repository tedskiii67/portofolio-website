import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { portfolio } from "./content";
import { siteUrl } from "./site-url";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const siteTitle = `${portfolio.name} — ${portfolio.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: portfolio.hero.description,
  authors: [{ name: portfolio.name }],
  icons: { icon: "/teds-logo.png", shortcut: "/teds-logo.png" },
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: portfolio.hero.description,
    siteName: portfolio.name,
    url: "/",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: portfolio.hero.description,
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
