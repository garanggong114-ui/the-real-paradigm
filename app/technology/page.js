import Link from "next/link";
import { PageHero } from "@/components/SiteChrome";
import TechnologyExplorer from "@/components/TechnologyExplorer";
import { techTopics, roadmaps } from "@/lib/technology";
import { slugify } from "@/lib/slug";
import { Suspense } from "react";

export const metadata = {
  title: "Technology Library — The Real Paradigm",
  description:
    "Anything touching technology: programming, web and mobile development, databases, cloud, data science, robotics, IoT, blockchain, games, AR/VR, quantum, space and green tech, careers and roadmaps.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology library"
        title="Anything touching technology."
        text={`${techTopics.length} topics across programming, web, mobile, databases, cloud, data, robotics, IoT, blockchain, games, AR/VR, quantum, space and green technology — each in simple English with a first step. Cybertechnology stays our biggest focus and shield over all of it.`}
      />

      <section className="block">
        <p className="eyebrow">Search &amp; explore</p>
        <h2>Find your <span className="gradient">technology</span></h2>
        <Suspense fallback={null}><TechnologyExplorer /></Suspense>
      </section>

      <section className="block">
        <p className="eyebrow">Roadmaps</p>
        <h2>Paths to <span className="gradient">follow</span></h2>
        <p className="lead">A roadmap orders the skills so you never feel lost. Pick one path, learn one step at a time, build small projects, and keep a portfolio.</p>
        <div className="grid">
          {roadmaps.map((roadmap) => (
            <article className="card reveal" key={roadmap.title} id={`roadmap-${slugify(roadmap.title)}`}>
              <div className="card-icon" aria-hidden="true">{roadmap.icon}</div>
              <h3>{roadmap.title}</h3>
              <ul className="check-list">
                {roadmap.steps.map((step, i) => (
                  <li key={step}><strong>Step {i + 1}:</strong> {step}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <h2>Technology with wisdom</h2>
        <p>
          Every technology can build or harm. The real paradigm chooses honest, defensive,
          life-giving use: protect people, tell the truth, verify before trusting, and teach
          others what you learn.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/ai">Cybertechnology first</Link>
          <Link className="btn btn-ghost" href="/basics">Computer Basics</Link>
          <Link className="btn btn-ghost" href="/commands">Commands</Link>
          <Link className="btn btn-ghost" href="/machine-learning">Machine Learning</Link>
        </div>
      </section>
    </>
  );
}
