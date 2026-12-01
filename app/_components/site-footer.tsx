import Image from "next/image";
import { portfolio } from "../content";

export function SiteFooter() {
  return (
    <footer className="site-footer site-shell">
      <a className="footer-brand" href="#top" aria-label={`${portfolio.name}, back to top`}>
        <Image src="/teds-logo.png" alt="" width={34} height={34} />
        <span>© {new Date().getFullYear()} {portfolio.name}</span>
      </a>
      <div className="footer-links">
        {portfolio.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}
      </div>
    </footer>
  );
}
