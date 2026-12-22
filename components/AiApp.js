"use client";

import { useMemo, useRef, useState } from "react";
import { cyberTopics, aiTopics, futureTopics } from "@/lib/content";
import CommandsLibrary from "@/components/CommandsLibrary";
import Link from "next/link";

/* ---------- Local knowledge base (no external API key needed) ---------- */
const knowledge = [
  { keys: ["what is cybertechnology", "cybertechnology", "what is cybersecurity", "cybersecurity"], answer: "Cybertechnology is the world of connected phones, computers and networks. Cybersecurity is protecting that world: keeping accounts, money, messages and information private, correct and available. It is defensive, honest work — a shield for people and organisations." },
  { keys: ["bruteforce", "brute force", "brute-force", "cs50 brute"], answer: "Brute force, as shown in CS50, is an attack that tries every possible password combination until one works — like trying every key on a lock. Short simple passwords fall fast; long passphrases with mixed characters take astronomically longer. Defence: long different passwords, 2FA, account lockout/rate limiting, and never reuse passwords. We study brute force only to defend accounts, never to break into others." },
  { keys: ["cs50", "david malan", "david j. malan", "harvard"], answer: "CS50 is Harvard's introduction to computer science taught by David J. Malan: Scratch, C, arrays, algorithms, memory, data structures, Python, SQL, web development and cybersecurity. Open Technology and choose 'CS50 with David J. Malan' for the path in this app." },
  { keys: ["password", "strong password"], answer: "Use a long phrase you can remember, different for every account — for example three or four words joined together. Never reuse your email or mobile-money password anywhere else, never share it, and turn on 2FA (two-factor authentication) for a second layer of protection." },
  { keys: ["2fa", "two-factor", "two factor", "authenticator"], answer: "2FA means proving who you are in two ways: your password plus a code, fingerprint or approval on your phone. Even if a thief steals your password, they still cannot enter. Turn it on first for email, banking and mobile money." },
  { keys: ["phishing", "scam", "fake message", "fake website"], answer: "Phishing is a fake message, call or website pretending to be a bank, company or friend. Warning signs: urgency ('act now!'), strange sender, spelling mistakes, and asking for codes or PINs. Slow down, do not tap the link, and contact the real organisation on a number you already know. Never share a one-time code — no real company needs it." },
  { keys: ["mobile money", "money safety", "pin"], answer: "Protect mobile money like cash: keep your PIN secret from everyone, lock your phone, turn on transaction alerts, and beware calls claiming you won a prize or sent money by mistake. If a request feels urgent or strange, stop and verify through the official number or office before sending anything." },
  { keys: ["malware", "virus", "ransomware", "spyware"], answer: "Malware is harmful software: viruses spread, spyware secretly watches, and ransomware locks files demanding payment. Defence: keep everything updated, download only from official app stores, be careful with attachments and links, use built-in protection, and keep backups safely separate so you can recover." },
  { keys: ["network", "wi-fi", "wifi", "router", "internet work", "ip address"], answer: "A network connects devices so they can share information. Your router is the gate between your home and the internet, and each device gets an IP address like a house number. Protect it with a strong Wi-Fi password, updated router software, and by knowing which devices are connected." },
  { keys: ["firewall", "antivirus"], answer: "A firewall is a guard controlling what traffic may enter or leave a network, blocking suspicious connections. Antivirus watches files and behaviour for harmful software. Together with updates and careful habits, they form layers of defence — no single tool is enough alone." },
  { keys: ["encryption", "encrypted", "privacy"], answer: "Encryption scrambles information so only the right person can read it — like a locked box only your key opens. It protects messages, banking and photos as they travel. Look for the padlock and 'https' on websites, and use apps with end-to-end encryption for private conversations." },
  { keys: ["vpn"], answer: "A VPN creates an encrypted tunnel for your internet traffic, useful on public Wi-Fi. It hides your activity from the local network, but it does not make you invisible or protect you from scams — you still need strong passwords, 2FA and careful habits. Choose a trustworthy provider." },
  { keys: ["backup", "back up"], answer: "A backup is a safe extra copy of your photos and files. Keep at least one copy separate from your phone or computer — cloud storage or an external drive. If theft, damage or ransomware strikes, your memories and business records survive." },
  { keys: ["update", "updates", "patch"], answer: "Updates are not just new features — they close security holes that criminals already know about. Turn on automatic updates for your phone, apps, browser and router. An updated device is a much harder target." },
  { keys: ["hacked", "account stolen", "someone entered", "compromised"], answer: "Act fast and calmly: 1) From a safe device, change the password and turn on 2FA. 2) Sign out other sessions in account settings. 3) Check recovery email/phone and remove unknown ones. 4) Warn contacts if scam messages were sent. 5) For money accounts, contact the provider or bank immediately on their official number." },
  { keys: ["ethical hacking", "hacker", "penetration"], answer: "Ethical security testing means authorised professionals check a system for weaknesses with clear written permission, then report them so they can be fixed. Without permission, entering systems or accounts is a crime that harms people. The honourable path is defence: learn, get certified, and protect." },
  { keys: ["career", "job", "work in cyber", "become"], answer: "Cyber careers are growing: IT support, network technician, security analyst, auditor, and digital-safety trainer. Start with computer basics and digital safety, then networks, then defensive security and certificates step by step. The Learn tab shows the full path." },
  { keys: ["ai in cybersecurity", "ai security", "ai defend", "ai help"], answer: "AI helps defenders by watching huge amounts of network activity, flagging unusual logins, filtering phishing messages and sorting thousands of alerts so humans focus on real dangers. Criminals misuse AI for fake voices and messages too — so always verify before sending money or codes." },
  { keys: ["what is ai", "artificial intelligence"], answer: "Artificial intelligence is software that learns patterns from data. In cybertechnology it is a tool: it helps detect attacks and scams quickly, but human judgment, honesty and verification remain in charge." },
  { keys: ["cloud", "google drive", "online storage"], answer: "Cloud storage keeps files on internet servers so you can reach them anywhere. Protect it with a strong different password, 2FA, careful sharing settings — share with named people, not 'anyone with the link' for private files — and keep a second backup of what matters most." },
  { keys: ["social engineering", "manipulation", "trick"], answer: "Social engineering attacks the person, not the computer: flattery, fear, urgency or fake authority to make you reveal codes or send money. The defence is a pause and verification through a known number or face-to-face. Real organisations do not rush you into secrecy." },
  { keys: ["future", "coming", "quantum", "passkey"], answer: "Future cybertechnology includes passwordless passkeys, AI defenders that react in seconds, securing smart devices, safe 5G and satellite links, and quantum-safe encryption. Open the Future Cyber tab to explore each one." },
  { keys: ["learn", "study", "start", "begin"], answer: "Start small and steady: computer and internet basics, digital safety, networks, systems and web, defensive security, then AI in security and careers. Practise only on your own devices. The Learn tab shows the path one step at a time." },
  { keys: ["prompt", "ask ai", "better question"], answer: "A good prompt is clear and specific. Say who you are, what you want, and how you want it. Try the Prompt Builder tab — it builds a strong prompt, for example for a digital-safety lesson, step by step." },
  { keys: ["kali", "kali linux"], answer: "Kali Linux is a Linux system for authorised security testing and learning in a lab. Defenders use tools like Nmap (know your own network), Wireshark (see your own traffic) and Lynis (audit your own system) — only on your own devices, your own network, or with clear written permission. Never break in, steal, spy or attack. Open the Commands tab for Kali commands with safety notes." },
  { keys: ["command", "commands", "terminal", "cmd", "powershell", "linux command"], answer: "Open the Commands tab in this app, or the Commands page at the top. There are 160 commands — Windows CMD, PowerShell, Linux, Kali Linux, networking, Git, npm and VS Code — each in simple English with a Copy button and safety note. Start with Safe commands like dir, ls, pwd and ping: looking cannot break anything." },
  { keys: ["install git", "git for windows", "git-scm", "git is not recognized"], answer: "Install Git only from git-scm.com/download/win. Installer choices: VS Code editor, branch main, PATH 'Git from the command line', bundled OpenSSH, Git Credential Manager. Reopen VS Code, then copy git --version. Full lesson: Offline Study -> GitHub & Web Deployment -> Install Git for Windows." },
  { keys: ["deploy", "deployment", "netlify", "put my website online", "website live", "auto-deploy", "environment variable"], answer: "Deployment order: test locally (npm.cmd install, npm.cmd run dev, localhost:3000, npm.cmd run build), git commit, push to GitHub, Netlify Add new site -> Import an existing project -> GitHub, build command npm run build, add Supabase environment variables if needed, deploy, then verify the live link yourself on phone and computer. Every push to main auto-deploys. Full lessons: Offline Study -> GitHub & Web Deployment." },
  { keys: ["token", "secret key", "service-role", "private key"], answer: "Never paste a password, token or private/secret key in chat or screenshots. A token shown in a screenshot is finished: delete it on GitHub and do not use it again. Connect with Git Credential Manager browser sign-in instead. Only the .pub public key goes to GitHub; Supabase secret/service-role key is never shared." },
  { keys: ["git", "github", "push", "commit", "repository", "clone"], answer: "Git saves snapshots (commits) on your PC; GitHub stores them online; Netlify publishes the live site. Setup once: git config --global user.name and user.email, sign in to GitHub with Google. First push: .gitignore protects .env, git init, git add ., git commit -m \"first website\", create EMPTY GitHub repository, git remote add origin, git push -u origin main. Daily: git status, git add ., git commit, git push. Full lessons: Offline Study -> GitHub & Web Deployment." },
  { keys: ["npm", "node", "localhost", "run dev"], answer: "Node.js runs JavaScript on your computer; npm installs packages. On Windows PowerShell use npm.cmd: npm.cmd install, then npm.cmd run dev, then open http://localhost:3000. Press Ctrl + C to stop. More in the Commands tab under Node & npm." },
  { keys: ["vs code", "vscode", "shortcut"], answer: "Useful VS Code shortcuts: Ctrl + ` opens the terminal, Ctrl + P opens a file by name, Ctrl + S saves, Ctrl + F finds, Ctrl + / comments lines. The full list is in the Commands tab under VS Code." },
  { keys: ["ping", "ip address command", "network command"], answer: "Networking commands: ping checks if a computer answers, ipconfig (Windows) or ip a (Linux) shows your IP address, nslookup/dig ask DNS, curl fetches a web page. All of them, with examples, are in the Commands tab under Networking." },
  { keys: ["computer basics", "what is a computer", "hardware", "cpu", "ram", "motherboard", "keyboard", "mouse", "file", "folder", "operating system", "windows basics"], answer: "Start with the Computer Basics tab at the top: what a computer is, CPU/RAM/storage, files and folders, internet and email, keyboard and mouse, Windows basics and safety — step by step in simple English. A computer takes input, processes it, stores it, and shows output." },
  { keys: ["machine learning", "ml model", "supervised", "unsupervised", "reinforcement", "neural network", "deep learning", "training data", "python ml", "scikit", "tensorflow", "pytorch", "pandas", "numpy"], answer: "Machine learning is teaching computers to learn patterns from examples instead of hand-written rules. Supervised learning uses labelled examples (spam or good), unsupervised finds groups and anomalies, reinforcement learns by reward. Open the Machine Learning page at the top: ten lessons, ML in cybersecurity, and copyable Python examples with NumPy, Pandas, scikit-learn, TensorFlow and PyTorch." },
  { keys: ["programming", "python", "javascript", "learn to code", "coding", "html", "css", "react", "next.js", "web development", "mobile app", "android", "database", "sql", "supabase", "cloud", "data science", "robot", "iot", "blockchain", "crypto", "game development", "augmented reality", "virtual reality", "quantum", "space tech", "green tech", "roadmap", "technology"], answer: "Open the Technology Library page at the top: 53 topics — programming (Python, JavaScript), web (HTML/CSS/React/Next.js), mobile apps, databases/SQL/Supabase, cloud, data science, robotics, IoT, blockchain, games, AR/VR, quantum, space and green tech — each with a first step, plus roadmaps (CS50, cyber, web, GitHub & deployment, AI/ML, mobile, data). Cybertechnology remains our biggest focus: whatever you build, protect it." },
  { keys: ["hello", "hi", "hey"], answer: "Hello, friend. I am the Paradigm Assistant — a practice AI inside this app, mostly about cybertechnology. Ask me about cybersecurity, passwords, phishing, networks, digital safety, or cyber careers." },
  { keys: ["who are you", "your name"], answer: "I am the Paradigm Assistant, a small practice AI built into The Real Paradigm app. I answer from knowledge stored inside the app itself — no internet or API key needed. I teach defensive, ethical cybertechnology, so always check important facts." },
];

const suggestions = [
  "What is cybertechnology?",
  "How do I make a strong password?",
  "How do I spot phishing?",
  "How do I protect mobile money?",
  "What is a firewall?",
  "How do I start a cyber career?",
  "Show me computer commands",
  "What is Kali Linux?",
  "Teach me computer basics",
  "What is machine learning?",
  "Show me technology roadmaps",
  "How do I deploy my website?",
  "How do I install Git?",
];

function answerFor(question) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const item of knowledge) {
    let score = 0;
    for (const key of item.keys) {
      if (q.includes(key)) score += key.length;
    }
    if (score > bestScore) { bestScore = score; best = item; }
  }
  if (best) return best.answer;
  return "That is a good question. In this practice app I know most about cybertechnology: cybersecurity, passwords and 2FA, phishing and scams, mobile-money safety, networks and Wi-Fi, firewalls, encryption, malware defence, backups, AI in security, and cyber careers. Try asking about one of those — or open the Commands tab for 160 computer commands and the Computer Basics page for beginner lessons.";
}

/* ---------- Chat ---------- */
function Chat() {
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello, friend. Ask me anything about cybertechnology — cybersecurity, digital safety, networks and cyber careers. I work right inside this app — no internet needed." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef(null);

  function send(text) {
    const question = (text ?? input).trim();
    if (!question || thinking) return;
    setMessages((m) => [...m, { from: "you", text: question }]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { from: "ai", text: answerFor(question) }]);
      setThinking(false);
      window.setTimeout(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }), 50);
    }, 650);
  }

  return (
    <div>
      <div className="chat-box" ref={listRef} aria-live="polite">
        {messages.map((msg, i) => (
          <div key={i} className={msg.from === "you" ? "bubble you" : "bubble ai"}>
            <span className="bubble-name">{msg.from === "you" ? "You" : "◆ Paradigm Assistant"}</span>
            <p>{msg.text}</p>
          </div>
        ))}
        {thinking ? <div className="bubble ai"><span className="bubble-name">◆ Paradigm Assistant</span><p className="typing">Thinking<span>.</span><span>.</span><span>.</span></p></div> : null}
      </div>
      <div className="chip-row">
        {suggestions.map((s) => (
          <button key={s} type="button" className="chip" onClick={() => send(s)}>{s}</button>
        ))}
      </div>
      <form
        className="chat-form"
        onSubmit={(e) => { e.preventDefault(); send(); }}
      >
        <label className="sr-only" htmlFor="chat-input">Ask the Paradigm Assistant</label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about passwords, phishing, networks…"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">Ask</button>
      </form>
      <p className="app-note">Practice assistant: answers come from knowledge inside this app, offline and free. Always check important facts.</p>
      <div className="cta-row">
        <a className="btn btn-primary" href="https://muse.ai" target="_blank" rel="noreferrer">💬 Ask Muse — real AI, free to open</a>
      </div>
      <p className="app-note">Want a deeper answer than this offline assistant? Tap Ask Muse and ask Muse directly. Needs internet.</p>
    </div>
  );
}

/* ---------- Prompt Builder ---------- */
function PromptBuilder() {
  const [goal, setGoal] = useState("Teach digital safety simply");
  const [topic, setTopic] = useState("how to spot phishing and protect mobile money");
  const [audience, setAudience] = useState("a beginner");
  const [style, setStyle] = useState("simple words, step by step");
  const [copied, setCopied] = useState(false);

  const prompt = `I am learning cybertechnology and digital safety. Please ${goal.toLowerCase()} about ${topic || "my topic"}, written for ${audience}. Use ${style}. Give one real-life example, and end with one question to test my understanding.`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="tool-grid">
      <div className="tool-fields">
        <label>
          What do you want AI to do?
          <select value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option>Teach digital safety simply</option>
            <option>Explain a cybertechnology topic simply</option>
            <option>Make a cybersecurity checklist</option>
            <option>Plan my cyber career path</option>
            <option>Write a short lesson</option>
            <option>Give me business ideas</option>
            <option>Help me plan a project</option>
            <option>Correct and improve my writing</option>
            <option>Teach me step by step</option>
          </select>
        </label>
        <label>
          About what topic?
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. strong passwords and 2FA for my family" />
        </label>
        <label>
          For whom?
          <select value={audience} onChange={(e) => setAudience(e.target.value)}>
            <option>a beginner</option>
            <option>a student</option>
            <option>a business owner</option>
            <option>a farmer</option>
            <option>a mobile-money user</option>
            <option>a teacher</option>
            <option>my community</option>
          </select>
        </label>
        <label>
          In what style?
          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            <option>simple words, step by step</option>
            <option>short and direct points</option>
            <option>a friendly story</option>
            <option>detailed and professional</option>
          </select>
        </label>
      </div>
      <div>
        <p className="eyebrow">Your strong prompt</p>
        <div className="prompt-out">{prompt}</div>
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? "Copied ✓" : "Copy prompt"}
        </button>
        <p className="app-note">Paste this prompt into any AI assistant. Clear prompts get clear answers.</p>
      </div>
    </div>
  );
}

/* ---------- Explorer ---------- */
function Explorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const all = useMemo(
    () => [
      ...cyberTopics.map((t) => ({ ...t, group: "Cybertechnology" })),
      ...aiTopics.map((t) => ({ ...t, group: "AI in Security" })),
      ...futureTopics.map((t) => ({ ...t, group: "Future Cyber" })),
      { icon: "⌨", title: "Computer Commands Library", text: "160 Windows, PowerShell, Linux, Kali, networking, Git, npm and VS Code commands with copy buttons. Open the Commands tab above or the Commands page.", group: "Cybertechnology" },
      { icon: "🌍", title: "Technology Library", text: "Anything touching technology: programming, web, mobile, cloud, robotics, IoT, blockchain, games, quantum, space, green tech and roadmaps. Open the Technology page at the top.", group: "Future Cyber" },
      { icon: "🤖", title: "Machine Learning", text: "How machines learn from examples: supervised, unsupervised, neural networks, ML in cybersecurity, Python libraries. Open the Machine Learning page at the top.", group: "AI in Security" },
      { icon: "🖥", title: "Computer Basics", text: "What a computer is, hardware, files and folders, internet, keyboard, Windows and safety for beginners. Open the Computer Basics page at the top.", group: "Cybertechnology" },
    ],
    []
  );
  const shown = all.filter(
    (t) =>
      (filter === "All" || t.group === filter) &&
      (t.title + " " + t.text).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="explorer-controls">
        <label className="sr-only" htmlFor="explorer-search">Search topics</label>
        <input
          id="explorer-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics… e.g. password, phishing, network"
        />
        <div className="chip-row" role="group" aria-label="Filter topics">
          {["All", "Cybertechnology", "AI in Security", "Future Cyber"].map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? "chip active" : "chip"}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="app-note">No topic matches “{query}”. Try another word.</p>
      ) : (
        <div className="grid three">
          {shown.map((t) => (
            <article className="card" key={t.group + t.title}>
              <div className="card-icon" aria-hidden="true">{t.icon}</div>
              <p className="card-tag">{t.group}{t.horizon ? ` · ${t.horizon}` : ""}</p>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Quiz ---------- */
const quiz = [
  { q: "What is the strongest password habit?", options: ["Same password everywhere", "Long, different passwords + 2FA", "Your birth date"], answer: 1, why: "Different long passwords with 2FA stop one theft opening every account." },
  { q: "A caller says they are from your mobile-money company and asks for your one-time code. What do you do?", options: ["Give the code quickly", "Never share it — hang up and verify on the official number", "Share only half the code"], answer: 1, why: "No real company needs your code or PIN. That call is a scam." },
  { q: "What is phishing?", options: ["A fishing game", "Fake messages or sites that steal money, passwords or codes", "A type of Wi-Fi"], answer: 1, why: "Phishing tricks the person — slow down and check the sender." },
  { q: "Why keep backups separate from your phone or computer?", options: ["To fill storage", "So theft, damage or ransomware cannot destroy everything", "Backups are not needed"], answer: 1, why: "A separate backup lets you recover photos and records after an attack." },
  { q: "What makes security testing ethical?", options: ["Doing it secretly", "Clear written permission, then reporting weaknesses to fix them", "Selling the data found"], answer: 1, why: "Authorised, defensive testing protects people. Without permission it is a crime." },
  { q: "Which command lists files in Linux?", options: ["ls", "ping", "git push"], answer: 0, why: "ls lists files. On Windows CMD it is dir. See the Commands tab for 160 commands." },
  { q: "What does RAM do in a computer?", options: ["Stores files forever", "Holds work temporarily while the computer is on", "Connects to the internet"], answer: 1, why: "RAM is short-term memory. Storage (SSD/HDD) keeps files when power is off. See Computer Basics." },
  { q: "What is machine learning?", options: ["Writing every rule by hand", "Computers learning patterns from examples", "A type of keyboard"], answer: 1, why: "ML learns from data: examples in, patterns learned, predictions out. See Machine Learning." },
  { q: "Which ML type uses labelled examples with correct answers?", options: ["Supervised learning", "Unsupervised learning", "No learning"], answer: 0, why: "Supervised learning trains on labelled examples, like spam vs good emails." },
  { q: "Which language is best to start machine learning?", options: ["Python", "HTML", "CSS"], answer: 0, why: "Python with NumPy, Pandas and scikit-learn is the main ML language. HTML/CSS build web pages." },
];

function Quiz() {
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const score = quiz.reduce((sum, item, i) => sum + (picked[i] === item.answer ? 1 : 0), 0);

  return (
    <div>
      {quiz.map((item, i) => (
        <fieldset className="quiz-q" key={item.q}>
          <legend>{i + 1}. {item.q}</legend>
          <div className="quiz-options">
            {item.options.map((option, j) => {
              const isPicked = picked[i] === j;
              const revealed = picked[i] !== undefined;
              const cls = revealed
                ? j === item.answer
                  ? "quiz-opt correct"
                  : isPicked
                    ? "quiz-opt wrong"
                    : "quiz-opt"
                : "quiz-opt";
              return (
                <button
                  key={option}
                  type="button"
                  className={cls}
                  aria-pressed={isPicked}
                  onClick={() => setPicked((p) => ({ ...p, [i]: j }))}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {picked[i] !== undefined ? (
            <p className="quiz-why">{picked[i] === item.answer ? "✓ Correct. " : "Not quite. "}{item.why}</p>
          ) : null}
        </fieldset>
      ))}
      <div className="panel quiz-score" aria-live="polite">
        <h3>Your score: {score} / {quiz.length}</h3>
        <p>
          {answered < quiz.length
            ? `Answer all ${quiz.length} questions to finish.`
            : score === quiz.length
              ? "Perfect, friend — you understand cyber safety."
              : score >= 3
                ? "Good work. Review the explanations and try again."
                : "Good start. Visit Cybertechnology and Learn, then try again."}
        </p>
        <button type="button" className="btn btn-ghost" onClick={() => setPicked({})}>Try again</button>
      </div>
    </div>
  );
}

/* ---------- App shell ---------- */
const tools = [
  ["chat", "💬 Ask AI"],
  ["prompt", "✍ Prompt Builder"],
  ["explore", "🔭 Explorer"],
  ["commands", "⌨ Commands"],
  ["quiz", "🏆 Quiz"],
];

export default function AiApp() {
  const [tool, setTool] = useState("chat");
  return (
    <section className="app-shell reveal" aria-label="The Real Paradigm cyber AI app">
      <div className="app-tabs" role="tablist" aria-label="Cyber AI app tools">
        {tools.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tool === id}
            className={tool === id ? "app-tab active" : "app-tab"}
            onClick={() => setTool(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="app-body">
        {tool === "chat" ? <Chat /> : null}
        {tool === "prompt" ? <PromptBuilder /> : null}
        {tool === "explore" ? <Explorer /> : null}
        {tool === "commands" ? (<div><p className="app-note">160 commands with copy buttons and safety notes. Full page: <Link href="/commands">Commands</Link> · Beginner lessons: <Link href="/basics">Computer Basics</Link></p><CommandsLibrary /></div>) : null}
        {tool === "quiz" ? <Quiz /> : null}
      </div>
    </section>
  );
}
