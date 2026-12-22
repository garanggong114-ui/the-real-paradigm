"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import GlobalSearch from "@/components/GlobalSearch";

const tabs = [
  ["/", "Home"],
  ["/assistant", "Cyber AI App"],
  ["/ai", "Cybertechnology"],
  ["/basics", "Computer Basics"],
  ["/commands", "Commands"],
  ["/machine-learning", "Machine Learning"],
  ["/technology", "Technology"],
  ["/future", "Future Cyber"],
  ["/learn", "Learn"],
  ["/study", "📚 Offline Study"],
  ["/about", "About"],
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="The Real Paradigm home">
        <span className="brand-mark" aria-hidden="true">🐧</span>
        <span>
          <strong>The Real Paradigm</strong>
          <small>Linux • Cybertechnology • by Garang Gong Guet Garang</small>
        </span>
      </Link>
      <nav className="tabs" aria-label="Main pages">
        {tabs.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "tab active" : "tab"}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <GlobalSearch variant="header" />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>🐧 <strong>The Real Paradigm</strong> — Linux, cybertechnology and digital safety, step by step.</p>
      <p className="footer-note">Founded by <strong>Garang Gong Guet Garang</strong> of Bor, South Sudan.</p>
      <p className="motto">“Let people believe that the Great Paradigm has come.”</p>
      <nav aria-label="Footer pages">
        {tabs.map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      <p className="footer-note">A practice app built for learning. Defensive, educational cybertechnology that protects people, families and communities.</p>
    </footer>
  );
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="hero-text">{text}</p>
    </section>
  );
}

export function TopicCard({ icon, title, text, horizon, id }) {
  return (
    <article className="card reveal" id={id}>
      <div className="card-icon" aria-hidden="true">{icon}</div>
      {horizon ? <p className="card-tag">{horizon}</p> : null}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
