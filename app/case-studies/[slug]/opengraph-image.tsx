import { caseStudies, getCaseStudy, portfolio } from "../../content";
import { ogSize, renderOgCard } from "../../_components/og-card";

export const alt = `Case study by ${portfolio.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug);
  return renderOgCard({
    eyebrow: study ? `Case study · ${study.year}` : "Case study",
    title: study?.title ?? portfolio.name,
    description: study?.tagline ?? portfolio.hero.description,
    accent: study?.accent,
  });
}
