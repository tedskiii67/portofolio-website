import { portfolio } from "./content";
import { ogSize, renderOgCard } from "./_components/og-card";

export const alt = `${portfolio.name} — ${portfolio.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "Portfolio",
    title: `${portfolio.hero.greeting.replace(/\s+/g, " ")}.`,
    description: portfolio.hero.lineOne,
    portrait: portfolio.avatar || undefined,
  });
}
