import Link from "next/link";
import { PageHero } from "@/components/SiteChrome";
import { learningSteps, glossary } from "@/lib/content";
import { slugify } from "@/lib/slug";

export const metadata = {
  title: "Learn Cybertechnology — The Real Paradigm",
  description: "A step-by-step cybertechnology path: computer basics, digital safety, networks, systems and web, defensive security, AI in security and cyber careers.",
};

export default function LearnPage() {
  return (
    <>
      <PageHero
        eyebrow="Learn"
        title="Your cybertechnology path"
        text="You do not need to know everything at once. Learn one step, practise it safely on your own devices, then take the next step. That is how honest cyber defenders are made."
      />

      <section className="panel reveal">
        <h2>New to computers? Start with the basics</h2>
        <p>Ten short beginner lessons — hardware, files, keyboard, Windows, internet and safety — then the commands that control the computer.</p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/study">📚 Offline Self Learning — 68 lessons</Link>
          <Link className="btn btn-ghost" href="/basics">🖥 Computer Basics</Link>
          <Link className="btn btn-ghost" href="/commands">⌨ Computer Commands</Link>
          <Link className="btn btn-ghost" href="/machine-learning">🤖 Machine Learning</Link>
          <Link className="btn btn-ghost" href="/technology">🌍 Technology Library &amp; Roadmaps</Link>
        </div>
      </section>

      <section className="block">
        <h2>Six steps, <span className="gradient">one at a time</span></h2>
        <div className="grid three">
          {learningSteps.map((item) => (
            <article className="card reveal" key={item.step} id={`learn-${slugify(item.title)}`}>
              <div className="step-num">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <h2>Safe practice projects to try</h2>
        <ul className="check-list">
          <li><strong>Secure your own phone:</strong> strong lock, updates, 2FA on email and money accounts, and a backup.</li>
          <li><strong>A family safety lesson:</strong> teach relatives to spot phishing and never share codes.</li>
          <li><strong>A home network check:</strong> strong Wi-Fi password, updated router, and know which devices are connected.</li>
          <li><strong>A cyber awareness page</strong> that explains one safety topic in simple words, like this app.</li>
        </ul>
        <p>Always practise only on your own devices and accounts, or with clear written permission. That is the ethical rule of cybertechnology.</p>
      </section>

      <section className="block">
        <h2>Cyber words to <span className="gradient">know</span></h2>
        <dl className="glossary">
          {glossary.map(([word, meaning]) => (
            <div key={word} id={`word-${slugify(word)}`}>
              <dt>{word}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
