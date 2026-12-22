import Link from "next/link";
import { TopicCard } from "@/components/SiteChrome";
import GlobalSearch from "@/components/GlobalSearch";
import { cyberTopics, aiTopics, futureTopics } from "@/lib/content";

function OrbitArt() {
  return (
    <div className="orbit-wrap" aria-hidden="true">
      <svg className="orbit" viewBox="0 0 400 400" role="img">
        <defs>
          <radialGradient id="coreGrad" cx="35%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#8ff3ff" />
            <stop offset="55%" stopColor="#38e1ff" />
            <stop offset="100%" stopColor="#8b7cff" />
          </radialGradient>
        </defs>
        <g className="spin">
          <circle className="ring" cx="200" cy="200" r="165" />
          <circle className="node" cx="365" cy="200" r="9" />
          <circle className="node2" cx="118" cy="343" r="7" />
        </g>
        <g className="spin-rev">
          <circle className="ring" cx="200" cy="200" r="118" />
          <circle className="node3" cx="200" cy="82" r="8" />
          <circle className="node" cx="102" cy="268" r="6" />
        </g>
        <circle className="ring" cx="200" cy="200" r="72" />
        <circle className="core pulse" cx="200" cy="200" r="46" />
        <text x="200" y="214" textAnchor="middle" fontSize="34" fontWeight="900" fill="#06101f">🛡</text>
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero reveal">
        <div>
          <p className="eyebrow">🐧 The Real Paradigm • Linux Profile</p>
          <h1>Understanding <span className="gradient">Cybertechnology</span>, step by step.</h1>
          <p className="motto">“Let people believe that the Great Paradigm has come.”</p>
          <div className="linux-terminal" aria-label="Linux profile of Garang">
            <p><span className="term-user">garang@paradigm</span>:<span className="term-path">~</span>$ whoami</p>
            <p className="term-out">Garang Gong Guet Garang — Founder, The Real Paradigm</p>
            <p><span className="term-user">garang@paradigm</span>:<span className="term-path">~</span>$ ./learn --linux --cyber --offline</p>
            <p className="term-out">🐧 Linux • Kali • Networking • AI Defence • Offline Study</p>
          </div>
          <p className="hero-text">
            Our money, messages, photos and work now live on connected phones and computers.
            Cybertechnology is how those networks work — and cybersecurity is how we protect
            them. This app explains digital safety, networks and cyber careers in simple,
            honest language, with AI as a tool for defence.
          </p>
          <GlobalSearch variant="hero" />
          <div className="cta-row">
            <Link className="btn btn-primary" href="/assistant">Open the Cyber AI App</Link>
            <Link className="btn btn-ghost" href="/basics">🖥 Computer Basics</Link>
            <Link className="btn btn-ghost" href="/commands">⌨ Computer Commands</Link>
            <Link className="btn btn-ghost" href="/study">📚 Offline Self Learning</Link>
            <Link className="btn btn-ghost" href="/learn">Start Learning</Link>
            <a className="btn btn-ghost" href="https://muse.ai" target="_blank" rel="noreferrer">💬 Ask Muse</a>
          </div>
        </div>
        <OrbitArt />
      </section>

      <section className="block">
        <p className="eyebrow">Begin here</p>
        <h2>Three doors into <span className="gradient">the cyber world</span></h2>
        <div className="grid three">
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">🛡</div>
            <h3>Cybertechnology</h3>
            <p>Cybersecurity, passwords, phishing, networks, firewalls, encryption and digital safety for daily life.</p>
            <Link className="more" href="/ai">Open Cybertechnology →</Link>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">🛰</div>
            <h3>Future Cyber</h3>
            <p>Quantum-safe security, passwordless sign-in, smart-device safety, secure 5G and AI defenders.</p>
            <Link className="more" href="/future">Open Future Cyber →</Link>
          </article>
          <article className="card reveal">
            <div className="card-icon" aria-hidden="true">✦</div>
            <h3>Learn &amp; Careers</h3>
            <p>A clear path from computer basics and digital safety to networks, defensive security and cyber careers.</p>
            <Link className="more" href="/learn">Open Learn →</Link>
          </article>
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Protect yourself</p>
        <h2>Cyber safety is <span className="gradient">for everyone</span></h2>
        <p className="lead">From mobile money on your phone to a business office, the same strong habits protect everyone.</p>
        <div className="grid three">
          {cyberTopics.slice(0, 6).map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">AI as a shield</p>
        <h2>How AI helps <span className="gradient">defend us</span></h2>
        <div className="grid three">
          {aiTopics.slice(0, 3).map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Looking ahead</p>
        <h2>Future cyber tech that can <span className="gradient">serve communities</span></h2>
        <div className="grid three">
          {futureTopics.slice(0, 3).map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Commands library</p>
        <h2>Windows, Linux, <span className="gradient">Kali &amp; more</span></h2>
        <p className="lead">
          Search 160 computer commands — Windows CMD, PowerShell, Linux basics, Kali Linux,
          networking, Git &amp; GitHub, Node/npm, VS Code and Python/ML — each in simple English with a
          copy button and a safety note.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/commands">Open Commands</Link>
          <Link className="btn btn-ghost" href="/basics">Start with Computer Basics</Link>
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Machine Learning</p>
        <h2>How machines <span className="gradient">learn</span></h2>
        <p className="lead">
          AI vs ML vs deep learning, supervised and unsupervised learning, neural networks,
          ML in cybersecurity, and Python examples you can copy — in simple English.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/machine-learning">Open Machine Learning</Link>
          <Link className="btn btn-ghost" href="/basics">Computer Basics first</Link>
        </div>
      </section>

      <section className="block">
        <p className="eyebrow">Technology library</p>
        <h2>Anything touching <span className="gradient">technology</span></h2>
        <p className="lead">
          Programming, web and mobile apps, databases, cloud, data science, robotics, IoT,
          blockchain, games, AR/VR, quantum, space and green tech — with roadmaps to follow.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/technology">Open Technology Library</Link>
        </div>
      </section>

      <section className="panel reveal">
        <h2>Our principle</h2>
        <p>
          Cybertechnology must protect people, not harm them. The real paradigm is honest,
          defensive skill: guarding families, businesses and communities online with wisdom —
          never breaking into systems or stealing. Knowledge is a shield.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/about">About this project</Link>
        </div>
      </section>
    </>
  );
}
