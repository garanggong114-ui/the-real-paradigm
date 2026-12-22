import Link from "next/link";
import { PageHero, TopicCard } from "@/components/SiteChrome";
import { futureTopics } from "@/lib/content";
import { slugify } from "@/lib/slug";

export const metadata = {
  title: "Future Cyber — The Real Paradigm",
  description: "Quantum-safe security, passwordless sign-in, smart-device safety, secure 5G and satellites, AI defenders and cyber-safe communities.",
};

export default function FuturePage() {
  return (
    <>
      <PageHero
        eyebrow="Future Cyber"
        title="Where is cybertechnology going?"
        text="Connection is reaching every home, farm, school and business. The future question is not only 'are we connected?' but 'are we protected?' These are the cyber frontiers to watch and prepare for."
      />

      <section className="block">
        <h2>Six cyber frontiers <span className="gradient">to watch</span></h2>
        <div className="grid three">
          {futureTopics.map((topic) => (
            <TopicCard key={topic.title} {...topic} id={slugify(topic.title)} />
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <h2>Honest expectations</h2>
        <ul className="check-list">
          <li><strong>Attacks will get smarter,</strong> with AI-made fake voices, messages and videos.</li>
          <li><strong>Defence will get smarter too,</strong> with passkeys, AI monitoring and automatic response.</li>
          <li><strong>Human habits still matter most:</strong> verification before sending money defeats most scams.</li>
          <li><strong>Communities that teach digital safety</strong> will protect their money, records and people best.</li>
        </ul>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/learn">Prepare by learning</Link>
        </div>
      </section>
    </>
  );
}
