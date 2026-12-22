import Link from "next/link";
import { PageHero, TopicCard } from "@/components/SiteChrome";
import { cyberTopics, aiTopics } from "@/lib/content";
import { slugify } from "@/lib/slug";

export const metadata = {
  title: "Cybertechnology — The Real Paradigm",
  description: "Cybersecurity, digital safety, networks, passwords, phishing, encryption and AI in defence — in simple language.",
};

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="Cybertechnology"
        title="What is cybertechnology?"
        text="Cybertechnology is the world of connected computers, phones and networks — and cybersecurity is protecting that world. Every account, message, photo and mobile-money balance depends on it. Here it is explained simply, for defence and honest learning."
      />

      <section className="block">
        <h2>The main fields of <span className="gradient">cybertechnology</span></h2>
        <div className="grid three">
          {cyberTopics.map((topic) => (
            <TopicCard key={topic.title} {...topic} id={slugify(topic.title)} />
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <h2>The five strong habits</h2>
        <ul className="check-list">
          <li><strong>Strong, different passwords</strong> for every account — long phrases are best.</li>
          <li><strong>Turn on 2FA</strong> (two-factor authentication) wherever it is offered, especially email and money accounts.</li>
          <li><strong>Never share codes:</strong> no real bank, company or friend needs your one-time code or PIN.</li>
          <li><strong>Update everything:</strong> phone, apps, browser and router — updates close known security holes.</li>
          <li><strong>Back up your files</strong> somewhere safe and separate, so theft, damage or ransomware cannot destroy everything.</li>
        </ul>
      </section>

      <section className="block">
        <h2>AI in <span className="gradient">cybersecurity</span></h2>
        <p className="lead">Artificial intelligence is one tool inside cybertechnology — a fast helper for defenders, and sadly also misused by criminals. Learn both sides so you can protect yourself.</p>
        <div className="grid">
          {aiTopics.map((topic) => (
            <TopicCard key={topic.title} {...topic} id={slugify(topic.title)} />
          ))}
        </div>
      </section>

      <section className="block">
        <h2>Ethical, defensive, <span className="gradient">lawful</span></h2>
        <div className="grid">
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">✓</div>
            <h3>Defenders do</h3>
            <p>Protect their own and their organisation's systems with permission, teach digital safety, test security only when authorised in writing, and report weaknesses honestly.</p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">⚠</div>
            <h3>Never do</h3>
            <p>Break into accounts or networks, steal data or money, spread malware, or spy on people. That is crime, not skill — and it harms real families and businesses.</p>
          </article>
        </div>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/learn">Learn the cyber path</Link>
          <Link className="btn btn-ghost" href="/future">See Future Cyber</Link>
        </div>
      </section>
    </>
  );
}
