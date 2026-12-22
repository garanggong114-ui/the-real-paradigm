// Offline self-learning system — all content lives in the app, no internet needed.
// Lessons are built from the app's own libraries so Study, pages, assistant,
// commands and flashcards always teach the same truth.
import { basicsLessons, basicsGlossary } from "./basics";
import { commands, commandCategories } from "./commands";
import { cyberTopics, aiTopics, glossary as cyberGlossary } from "./content";
import { mlLessons, mlGlossary } from "./machineLearning";
import { techTopics, techCategories } from "./technology";
import { deploymentLessons, deploymentGlossary } from "./deployment";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------- 1. Computer Basics (10 lessons) ----------
const basicsPractice = [
  "On your phone or PC, name one input, one output and where your photos are stored.",
  "Open Settings/About on your device and find RAM and storage size. Write them in your notebook.",
  "List 5 apps you use and the operating system of your phone and PC.",
  "Make a folder called Study, and inside it folders: Notes, Photos, Projects. Move one file into Notes.",
  "Practise: click, double-click, right-click, drag a file, scroll a long page. Type your name 5 times.",
  "Practise Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S, Ctrl+F in any document until your fingers know them.",
  "Open Start, File Explorer and Settings. Pin VS Code or Chrome to the taskbar.",
  "Open two browser tabs, search for one thing, and check the padlock/https on a website.",
  "Turn on 2FA for your email. Check that updates are on. Back up 5 important photos.",
  "Write your learning plan for this week: 3 small goals, one per day. Then start Commands lesson 1.",
];
const basicsChecks = [
  [["What are the 4 jobs of a computer?", "Input, processing, storage, output."], ["Is a phone a computer?", "Yes — it inputs, processes, stores and outputs."]],
  [["Which part is the brain?", "The CPU (processor)."], ["RAM or storage — which keeps files when power is off?", "Storage (SSD/HDD). RAM forgets when power is off."]],
  [["Name 3 operating systems.", "Windows, Linux, Android (also macOS, iOS)."], ["Why install updates?", "They fix problems and close security holes."]],
  [["What does .jpg mean? .zip?", ".jpg is a photo. .zip is packed/compressed files."], ["Why organise folders?", "To find files fast and back up easily."]],
  [["What does double-click do? Right-click?", "Double-click opens. Right-click shows a menu of choices."], ["Which keys are the home row?", "ASDF for the left hand, JKL; for the right hand."]],
  [["Copy, paste, undo, save?", "Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S."], ["How do you switch between open apps?", "Alt + Tab."]],
  [["Where do you shut down properly?", "Start → Power → Shut down."], ["What is File Explorer for?", "Browsing your files and folders."]],
  [["What does the padlock/https mean?", "The connection to the website is encrypted."], ["How do you open a new tab?", "Ctrl + T."]],
  [["What must you never share?", "PINs and one-time codes — with anyone."], ["What is 2FA?", "A second proof besides password, like a code or fingerprint."]],
  [["What is the next path after basics?", "Commands, then cybertechnology — one step at a time."], ["How do you learn well?", "Small practice every day on your own computer."]],
];

const basicsPath = {
  id: "basics", icon: "🖥", title: "Computer Basics",
  desc: "Start here if computers are new. Hardware, software, files, keyboard, Windows, internet and safety.",
  href: "/basics",
  lessons: basicsLessons.map((l, i) => ({
    id: `basics-${l.step}`, title: l.title, minutes: 8,
    objective: `Understand: ${l.title.toLowerCase()} — in simple words, with your own device.`,
    explain: [l.text, ...l.points],
    example: l.points[0],
    practice: basicsPractice[i],
    checks: basicsChecks[i].map(([q, a]) => ({ q, a })),
  })),
};

// ---------- 2. Commands (one lesson per category) ----------
const commandCats = commandCategories.filter((c) => c !== "All");
const commandsPath = {
  id: "commands", icon: "⌨", title: "Computer Commands",
  desc: "Windows, PowerShell, Linux, Kali Linux, networking, Git, npm, VS Code and Python — every command with meaning, example and safety note.",
  href: "/commands",
  lessons: commandCats.map((cat) => {
    const items = commands.filter((c) => c.category === cat);
    const safe = items.filter((c) => c.safety.startsWith("Safe")).slice(0, 3);
    return {
      id: `commands-${slug(cat)}`, title: `${cat} commands`, minutes: 15,
      objective: `Know the ${items.length} ${cat} commands: what each does, an example to copy, and its safety note.`,
      explain: items.map((c) => `${c.command} — ${c.does} Example: ${c.example} (${c.safety})`),
      example: items.slice(0, 3).map((c) => c.example).join("   ·   "),
      practice: cat === "Kali Linux"
        ? "In your own virtual lab only: run ip a and ss -tulpn on your own Kali machine. Never test other people's systems without written permission."
        : `On your own computer, try these Safe commands one by one: ${safe.map((c) => c.example).join(", ")}. Read the result before the next one.`,
      checks: items.slice(0, 2).map((c) => ({ q: `What does "${c.command}" do?`, a: c.does })),
    };
  }),
};

// ---------- 3. Cybertechnology (9 + AI defence) ----------
const cyberPractice = [
  "Write the 3 goals: private, correct, available. Give one example of each from your life.",
  "Make one long, different password for email and turn on 2FA. Never reuse it elsewhere.",
  "Teach one family member: never share codes, slow down for urgent money messages, verify by calling a known number.",
  "Check your Wi-Fi: strong password? Router updated? Which devices are connected?",
  "Confirm your firewall and antivirus/built-in protection are ON. Run a quick scan.",
  "Check one messaging app: is end-to-end encryption on? Send a test message.",
  "Delete apps you do not use. Confirm backups of photos/documents exist in a second place.",
  "Review cloud sharing: who can see your files? Set recovery email/phone correctly.",
  "Pick one cyber career. Write the first 3 skills it needs and your first learning step.",
];
const cyberPath = {
  id: "cyber", icon: "🛡", title: "Cybertechnology",
  desc: "Our biggest path: cybersecurity, passwords, phishing, networks, firewalls, encryption, malware defence, cloud safety, careers — and AI as a shield.",
  href: "/ai",
  lessons: [
    ...cyberTopics.map((t, i) => ({
      id: `cyber-${slug(t.title)}`, title: t.title, minutes: 10,
      objective: `Understand ${t.title.toLowerCase()} and use it to protect yourself and your family.`,
      explain: [t.text, "Defensive rule: we protect our own devices, accounts and community — lawfully, with permission, never to harm."],
      example: t.text.split(". ")[0] + ".",
      practice: cyberPractice[i],
      checks: [
        { q: `In your own words, what is ${t.title.toLowerCase()}?`, a: t.text },
        { q: "What is the ethical rule of cybertechnology?", a: "Practise only on your own devices/accounts, or with clear written permission. Protect, never harm." },
      ],
    })),
    {
      id: "cyber-ai-defence", title: "AI as a shield (AI in security)", minutes: 10,
      objective: "Know how AI helps defenders — and how criminals misuse AI, so you can verify and stay safe.",
      explain: aiTopics.map((t) => `${t.title}: ${t.text}`),
      example: "A fake voice asks for money urgently → you hang up and call back on the known number. Verification defeats the trick.",
      practice: "Agree a family code word for real emergencies. Practise the call-back rule with one relative.",
      checks: [
        { q: "Name 2 ways AI helps defenders.", a: "Watching for unusual activity, filtering phishing, sorting alerts for humans." },
        { q: "A voice that sounds like family asks for money/code. What do you do?", a: "Stop. Call back on a known number. Never send codes." },
      ],
    },
  ],
};

// ---------- 4. Machine Learning (10 lessons) ----------
const mlPractice = [
  "Give 3 examples of ML in your phone (spam filter, photo search, recommendations).",
  "Draw 3 circles: AI biggest, ML inside, deep learning inside ML. Label one example in each.",
  "List 10 emails: label spam/good. Those labels are supervised learning data.",
  "Group your contacts or photos by similarity without labels — that is clustering thinking.",
  "Think of a game you know: what actions earn reward, what actions lose points?",
  "For a phishing detector, list 5 features (clues) and how you would test it honestly.",
  "Draw input → hidden → output layers. Label where weights live (the connections).",
  "Write how ML could protect a mobile-money user, and one warning about criminal AI.",
  "If Python is installed, run: python --version. Then read the library list again.",
  "Write your ML path with dates: Python → NumPy/Pandas → scikit-learn → first project.",
];
const mlPath = {
  id: "ml", icon: "🤖", title: "Machine Learning",
  desc: "How machines learn from examples: supervised, unsupervised, reinforcement, neural networks, ML in cybersecurity, Python path.",
  href: "/machine-learning",
  lessons: mlLessons.map((l, i) => ({
    id: `ml-${l.step}`, title: l.title, minutes: 10,
    objective: `Understand: ${l.title.toLowerCase()} — simply, with examples.`,
    explain: [l.text, ...l.points],
    example: l.points[0],
    practice: mlPractice[i],
    checks: [
      { q: `Explain "${l.title}" in one sentence.`, a: l.text },
      { q: "Say one key point from this lesson.", a: l.points[1] || l.points[0] },
    ],
  })),
};

// ---------- 5. Technology (one lesson per category) ----------
const techCats = techCategories.filter((c) => c !== "All");
const techPath = {
  id: "technology", icon: "🌍", title: "All Technology",
  desc: "Anything touching technology: programming, web, mobile, databases, cloud, robotics, IoT, blockchain, quantum, space, green tech, careers.",
  href: "/technology",
  lessons: techCats.map((cat) => {
    const items = techTopics.filter((t) => t.category === cat);
    return {
      id: `tech-${slug(cat)}`, title: cat, minutes: 12,
      objective: `Know the ${items.length} fields in ${cat}: what each is and your first step to learn it.`,
      explain: items.map((t) => `${t.icon} ${t.title}: ${t.text} First step: ${t.firstStep}`),
      example: `${items[0].title} — ${items[0].firstStep}`,
      practice: `Choose one field in ${cat} and do its first step today: ${items[0].firstStep}`,
      checks: items.slice(0, 2).map((t) => ({ q: `What is ${t.title}?`, a: t.text })),
    };
  }),
};

// ---------- 6. GitHub & Web Deployment (combined guide in the app) ----------
const deploymentPath = {
  id: "deployment", icon: "🚀", title: "GitHub & Web Deployment",
  desc: "Install Git, set up GitHub with Google sign-in, connect safely, test codes, push, deploy with Netlify, verify live — Garang's combined guide, step by step, offline.",
  href: "/technology",
  lessons: deploymentLessons,
};

export const studyPaths = [basicsPath, commandsPath, cyberPath, mlPath, techPath, deploymentPath];
export const allLessons = studyPaths.flatMap((p) =>
  p.lessons.map((l) => ({ ...l, pathId: p.id, pathTitle: p.title }))
);
export const totalLessons = allLessons.length;

// Daily lesson: deterministic by local date, prefers first unfinished lesson.
export function dailyLesson(completedIds, date = new Date()) {
  const open = allLessons.filter((l) => !completedIds.includes(l.id));
  const pool = open.length ? open : allLessons;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return pool[day % pool.length];
}

// ---------- Flashcards (commands + glossaries), all local ----------
export const flashcards = [
  ...commands.map((c) => ({
    deck: "Commands", front: `${c.command}  (${c.category})`,
    back: `${c.does}\nExample: ${c.example}\nSafety: ${c.safety}`,
  })),
  ...basicsGlossary.map(([w, m]) => ({ deck: "Computer words", front: w, back: m })),
  ...cyberGlossary.map(([w, m]) => ({ deck: "Cyber words", front: w, back: m })),
  ...mlGlossary.map(([w, m]) => ({ deck: "ML words", front: w, back: m })),
  ...deploymentGlossary.map(([w, m]) => ({ deck: "Deployment words", front: w, back: m })),
];
export const flashcardDecks = ["All", "Commands", "Computer words", "Cyber words", "ML words", "Deployment words"];

// ---------- Notes download text (generated locally, works offline) ----------
export function lessonNotes(path, lesson, done) {
  const lines = [
    `THE REAL PARADIGM — Offline Self Learning`,
    `Path: ${path.title}`,
    `Lesson: ${lesson.title}  (${lesson.minutes} minutes)${done ? "  ✓ COMPLETED" : ""}`,
    ``, `OBJECTIVE`, lesson.objective, ``, `LEARN`,
    ...lesson.explain.map((e) => `- ${e}`),
    ``, `EXAMPLE`, lesson.example, ``, `PRACTICE (your own device / lab only)`, lesson.practice,
    ``, `CHECK YOURSELF`,
    ...lesson.checks.flatMap((c, i) => [`${i + 1}. ${c.q}`, `   Answer: ${c.a}`]),
    ``, `Rule: practise only on your own devices/accounts, or with written permission.`,
  ];
  return lines.join("\n");
}

export function allNotes(completedIds) {
  const head = [
    `THE REAL PARADIGM — My Offline Study Notes`,
    `Progress: ${completedIds.length} of ${totalLessons} lessons completed`,
    `Generated on this device. No internet was needed.`,
    ``,
  ];
  const body = studyPaths.flatMap((p) => [
    ``, `================ ${p.icon} ${p.title} ================`, p.desc, ``,
    ...p.lessons.flatMap((l) => [lessonNotes(p, l, completedIds.includes(l.id)), ``, `----------------------------------------`, ``]),
  ]);
  return [...head, ...body].join("\n");
}
