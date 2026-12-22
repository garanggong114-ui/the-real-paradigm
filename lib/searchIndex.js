// Global search index — built only from content inside the app.
// No internet, no external API: search works fully offline.
import { basicsLessons, basicsGlossary } from "./basics";
import { commands, kaliTools } from "./commands";
import { cyberTopics, aiTopics, futureTopics, learningSteps, glossary as cyberGlossary } from "./content";
import { deploymentGlossary } from "./deployment";
import { mlLessons, mlExamples, mlGlossary } from "./machineLearning";
import { studyPaths, flashcards } from "./study";
import { techTopics, roadmaps } from "./technology";

import { slugify } from "./slug";
export { slugify };

const pages = [
  ["Home", "/", "The Real Paradigm home — Linux profile, cybertechnology, offline study. Founder Garang Gong Guet Garang."],
  ["Cyber AI App", "/assistant", "Ask AI from built-in lessons, prompt builder, explorer, quiz and commands. Works offline."],
  ["Cybertechnology", "/ai", "Cybersecurity, passwords, phishing, networks, firewalls, encryption, attacks and securing accounts."],
  ["Computer Basics", "/basics", "What a computer is, hardware, software, files, keyboard, Windows, internet and safety."],
  ["Commands", "/commands", "Windows, PowerShell, Linux, Kali Linux, networking, Git, npm, VS Code and Python commands with copy buttons."],
  ["Machine Learning", "/machine-learning", "How machines learn: supervised, unsupervised, neural networks, ML in cybersecurity, Python."],
  ["Technology", "/technology", "Programming, web, mobile, databases, cloud, robotics, CS50, GitHub and web deployment, roadmaps."],
  ["Future Cyber", "/future", "Quantum-safe security, passwordless sign-in, smart devices, 5G, satellites and AI defenders."],
  ["Learn", "/learn", "Your cybertechnology path step by step, safe practice projects and cyber words."],
  ["Offline Study", "/study", "Structured lessons, practice, check-yourself questions, flashcards, progress and streak — offline."],
  ["About", "/about", "About The Real Paradigm and founder Garang Gong Guet Garang of Bor, South Sudan."],
];

function entry(type, icon, title, text, href, extra = "") {
  return { type, icon, title, text, href, haystack: `${title} ${type} ${text} ${extra}`.toLowerCase() };
}

export const searchIndex = [
  ...pages.map(([title, href, text]) => entry("Page", "📄", title, text, href)),

  // Study paths + every lesson (incl. GitHub & Web Deployment)
  ...studyPaths.flatMap((path) => [
    entry("Study path", path.icon, path.title, path.desc, `/study?path=${path.id}`),
    ...path.lessons.map((lesson) =>
      entry(
        "Lesson", path.icon, lesson.title,
        `${path.title} · ${lesson.minutes} min — ${lesson.objective}`,
        `/study?lesson=${lesson.id}`,
        `${path.title} ${lesson.explain.join(" ")} ${lesson.example} ${lesson.practice}`
      )
    ),
  ]),

  // Technology topics + roadmaps
  ...techTopics.map((t) =>
    entry("Technology", t.icon, t.title, `${t.category} — ${t.text} First step: ${t.firstStep}`,
      `/technology?q=${encodeURIComponent(t.title)}`, t.category)
  ),
  ...roadmaps.map((r) =>
    entry("Roadmap", r.icon, r.title, r.steps.join(" → "), `/technology#roadmap-${slugify(r.title)}`)
  ),

  // Every command
  ...commands.map((c) =>
    entry("Command", "⌨", c.command, `${c.category} — ${c.does} Example: ${c.example}`,
      `/commands?q=${encodeURIComponent(c.command)}`, `${c.category} ${c.example} ${c.safety}`)
  ),
  ...kaliTools.map((t) =>
    entry("Kali tool", t.icon, t.title, t.text, `/commands#kali-${slugify(t.title)}`)
  ),

  // Page lessons / topics with anchors
  ...basicsLessons.map((l) =>
    entry("Computer Basics", l.icon, l.title, l.text, `/basics#basics-${slugify(l.title)}`, l.points.join(" "))
  ),
  ...mlLessons.map((l) =>
    entry("Machine Learning", l.icon, l.title, l.text, `/machine-learning#ml-${slugify(l.title)}`, l.points.join(" "))
  ),
  ...mlExamples.map((t) =>
    entry("ML example", t.icon, t.title, t.text, `/machine-learning#ml-example-${slugify(t.title)}`)
  ),
  ...[...cyberTopics, ...aiTopics].map((t) =>
    entry("Cybertechnology", t.icon, t.title, t.text, `/ai#${slugify(t.title)}`)
  ),
  ...futureTopics.map((t) =>
    entry("Future Cyber", t.icon, t.title, t.text, `/future#${slugify(t.title)}`)
  ),
  ...learningSteps.map((s) =>
    entry("Learn step", "🪜", s.title, s.text, `/learn#learn-${slugify(s.title)}`)
  ),

  // Glossary words (also the word flashcards)
  ...basicsGlossary.map(([w, m]) => entry("Word", "📖", w, m, `/basics#word-${slugify(w)}`, "flashcard computer words")),
  ...cyberGlossary.map(([w, m]) => entry("Word", "📖", w, m, `/learn#word-${slugify(w)}`, "flashcard cyber words")),
  ...mlGlossary.map(([w, m]) => entry("Word", "📖", w, m, `/machine-learning#word-${slugify(w)}`, "flashcard ML words")),
  ...deploymentGlossary.map(([w, m]) => entry("Word", "📖", w, m, `/study?path=deployment`, "flashcard deployment words github netlify")),

  // Flashcards entry point
  entry("Flashcards", "🃏", `Flashcards (${flashcards.length} cards)`,
    "Commands and word meanings. Read the front, say the answer, tap to flip. Works offline.",
    "/study#flashcards", flashcards.map((c) => c.front).join(" ")),
];

export function searchApp(query, limit = 12) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/).filter(Boolean);
  const scored = [];
  for (const item of searchIndex) {
    const title = item.title.toLowerCase();
    let score = 0;
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 60;
    else if (title.includes(q)) score += 40;
    let allWords = true;
    for (const w of words) {
      if (title.includes(w)) score += 12;
      else if (item.haystack.includes(w)) score += 3;
      else { allWords = false; break; }
    }
    if (!allWords && score < 40) continue;
    if (item.type === "Lesson") score += 4;
    if (item.type === "Command" && title.includes(q)) score += 6;
    scored.push({ item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, limit)
    .map(({ item }) => item);
}
