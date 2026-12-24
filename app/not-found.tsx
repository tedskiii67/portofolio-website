import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "./content";
import { Icon } from "./_components/icon";
import { IridescentLight } from "./_components/iridescent-light";
import { Navigation } from "./_components/portfolio-interactions";
import { SiteFooter } from "./_components/site-footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <div className="ambient-light" aria-hidden="true" />
      <IridescentLight />
      <Navigation />

      <main id="main" className="site-shell not-found">
        <section className="glass not-found-panel" id="top" aria-labelledby="not-found-title">
          <div className="contact-glow" aria-hidden="true" />
          <p className="not-found-code" aria-hidden="true">404</p>
          <h1 id="not-found-title">This page wandered off.</h1>
          <p>The link may be old, or the page has moved. Here are a few places worth visiting instead.</p>
          <div className="not-found-actions">
            <Link className="button button-light" href="/"><Icon name="left" /> Back to home</Link>
            <Link className="button button-glass" href="/#case-studies">See case studies</Link>
          </div>
          {caseStudies.length > 0 && (
            <ul className="not-found-links">
              {caseStudies.map((study) => (
                <li key={study.slug}>
                  <Link href={`/case-studies/${study.slug}`}>{study.title} <Icon name="right" /></Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
