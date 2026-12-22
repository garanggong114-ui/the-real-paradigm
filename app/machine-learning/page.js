import Link from "next/link";
import { PageHero, TopicCard } from "@/components/SiteChrome";
import MlSnippets from "@/components/MlSnippets";
import { mlLessons, mlExamples, mlGlossary } from "@/lib/machineLearning";
import { slugify } from "@/lib/slug";

export const metadata = {
  title: "Machine Learning — The Real Paradigm",
  description:
    "Machine learning in simple English: AI vs ML vs deep learning, supervised and unsupervised learning, neural networks, ML in cybersecurity, Python libraries and copyable examples.",
};

export default function MachineLearningPage() {
  return (
    <>
      <PageHero
        eyebrow="Machine Learning"
        title="How machines learn from examples."
        text="Machine learning is how computers find patterns in data — powering spam filters, translation, and cyber defence. Ten short lessons in simple English, with Python examples you can copy and try."
      />

      <section className="block">
        <h2>Ten lessons, <span className="gradient">step by step</span></h2>
        <div className="grid">
          {mlLessons.map((lesson) => (
            <article className="card reveal" key={lesson.step} id={`ml-${slugify(lesson.title)}`}>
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
        <p className="eyebrow">Real examples</p>
        <h2>ML at work, <span className="gradient">especially in defence</span></h2>
        <div className="grid three">
          {mlExamples.map((example) => (
            <TopicCard key={example.title} {...example} id={`ml-example-${slugify(example.title)}`} />
          ))}
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Copy &amp; try</p>
        <h2>Python <span className="gradient">examples</span></h2>
        <p className="lead">
          Install Python, then copy these snippets. Start with the libraries, train your first
          phishing-spotting model, and test it honestly.
        </p>
        <MlSnippets />
      </section>

      <section className="block">
        <h2>ML words to <span className="gradient">know</span></h2>
        <dl className="glossary">
          {mlGlossary.map(([word, meaning]) => (
            <div key={word} id={`word-${slugify(word)}`}>
              <dt>{word}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel reveal">
        <h2>Honest ML, honest defence</h2>
        <p>
          A model is only as true as its data. Use data you have permission for, test on
          examples the model never saw, and keep a human in charge of important decisions —
          especially money, health and security. That is the real paradigm.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/commands">⌨ Python &amp; ML Commands</Link>
          <Link className="btn btn-ghost" href="/ai">Cybertechnology</Link>
          <Link className="btn btn-ghost" href="/assistant">Ask the Cyber AI App</Link>
        </div>
      </section>
    </>
  );
}
