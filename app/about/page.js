import Link from "next/link";
import { PageHero } from "@/components/SiteChrome";

export const metadata = {
  title: "About — The Real Paradigm",
  description: "Let people believe that the Great Paradigm has come. About The Real Paradigm, a practice AI app mostly about cybertechnology, cybersecurity and digital safety.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Why The Real Paradigm?"
        text="Let people believe that the Great Paradigm has come. This is a practice AI app built for learning — mostly cybertechnology: how networks work, how to stay safe online, and how AI can help defend people. Building it also teaches React, Next.js, GitHub and Netlify."
      />

      <section className="block">
        <div className="grid">
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">🐧</div>
            <h3>Founder — Garang Gong Guet Garang</h3>
            <p>The Real Paradigm was founded by Garang Gong Guet Garang of Bor, South Sudan, to help ordinary people learn Linux, computers and cybertechnology step by step, even offline.</p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">🛡</div>
            <h3>The idea</h3>
            <p>
              A paradigm is the lens through which we see the world. As money, work and family
              life move onto connected devices, that lens must include protection. Understanding
              cybertechnology calmly helps us use it well instead of being cheated by it.
            </p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">🌅</div>
            <h3>The vision</h3>
            <p className="motto">“Let people believe that the Great Paradigm has come.”</p>
            <p>
              A new way of seeing technology has arrived — one where ordinary people can
              understand computers, protect themselves online, and learn powerful skills
              step by step, even offline. The Great Paradigm is not fear of the future;
              it is confidence, knowledge and honest work for a safer digital generation.
              This app is a humble practice step toward that vision.
            </p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">✦</div>
            <h3>The mission</h3>
            <p>
              Explain cybersecurity and digital safety in simple language, encourage step-by-step
              learning and honest cyber careers, and keep people, families and communities at
              the centre. Defence only — never harm.
            </p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">⚙</div>
            <h3>How it was built</h3>
            <p>
              With React and Next.js for the app, Tailwind CSS for design support, Git for
              saving every version, GitHub for storing the code online, and Netlify for
              publishing it to the internet.
            </p>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">→</div>
            <h3>What comes next</h3>
            <p>
              More cyber lessons, safety checklists and career guidance — added one step at
              a time as the learning continues.
            </p>
          </article>
        </div>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/learn">Start the cyber path</Link>
          <Link className="btn btn-ghost" href="/">Back to Home</Link>
        </div>
      </section>
    </>
  );
}
