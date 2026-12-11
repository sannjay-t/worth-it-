import Link from "next/link";
import type { ReactNode } from "react";
import SourceAttribution from "@/components/SourceAttribution";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/rankings", label: "Rankings" },
  { href: "/platforms", label: "Platforms" },
  { href: "/explore", label: "Explore" },
  { href: "/awards", label: "Awards" },
  { href: "/methodology", label: "Methodology" },
];

export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Stream Index home">
            <span className="brand-mark" aria-hidden="true">
              SI
            </span>
            <span className="brand-copy">
              <span className="brand-name">Stream Index</span>
              <span className="brand-description">Catalogue intelligence</span>
            </span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-content">{children}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-about">
            <p className="footer-brand">Stream Index</p>
            <p>
              A country-by-country view of streaming catalogues, the evidence
              behind their ratings, and the limits of the available data.
            </p>
          </div>
          <SourceAttribution />
          <div className="footer-bottom">
            <span>Independent catalogue research</span>
            <Link href="/methodology">Sources and methodology</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
