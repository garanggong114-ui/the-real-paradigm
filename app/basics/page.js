import Link from "next/link";
import { PageHero } from "@/components/SiteChrome";
import { basicsLessons, basicsGlossary } from "@/lib/basics";
import { slugify } from "@/lib/slug";

export const metadata = {
  title: "Computer Basics — The Real Paradigm",
  description:
    "Beginner computer lessons in simple English: hardware, software, files and folders, mouse and keyboard, shortcuts, Windows, internet, email and safety.",
};

export default function BasicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Basics"
        title="Start here, friend — from zero."
        text="Ten short lessons in simple English: what a computer is, its parts, files and folders, keyboard and mouse, Windows, internet and safety. Learn one lesson, practise it, then take the next."
      />

      <section className="block">
        <h2>Ten lessons, <span className="gradient">step by step</span></h2>
        <div className="grid">
          {basicsLessons.map((lesson) => (
            <article className="card reveal" key={lesson.step} id={`basics-${slugify(lesson.title)}`}>
              <div className="step-num">{lesson.step}</div>
              <div className="card-icon" aria-hidden="true">{lesson.icon}</div>
              <h3>{lesson.title}</h3>
              <p>{lesson.text}</p>
              <ul className="check-list">
                {lesson.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>Computer words to <span className="gradient">know</span></h2>
        <dl className="glossary">
          {basicsGlossary.map(([word, meaning]) => (
            <div key={word} id={`word-${slugify(word)}`}>
              <dt>{word}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel reveal">
        <h2>After basics, go further</h2>
        <p>
          When these lessons feel easy, learn the commands that control the computer,
          then cybertechnology that protects it. The Cyber AI App can answer your questions
          at every step.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/commands">⌨ Computer Commands</Link>
          <Link className="btn btn-ghost" href="/ai">Cybertechnology</Link>
          <Link className="btn btn-ghost" href="/assistant">Ask the Cyber AI App</Link>
        </div>
      </section>
    </>
  );
}
