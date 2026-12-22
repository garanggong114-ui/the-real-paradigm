"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  studyPaths, allLessons, totalLessons, dailyLesson,
  flashcards, flashcardDecks, lessonNotes, allNotes,
} from "@/lib/study";
import { PrepareOffline } from "@/components/OfflineTools";

const KEY = "paradigm-study-v1";

function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { completed: [], days: [], lastLesson: null, knownCards: [], ...JSON.parse(raw) };
  } catch { /* fresh start */ }
  return { completed: [], days: [], lastLesson: null, knownCards: [] };
}
function streakOf(days) {
  if (!days.length) return 0;
  const set = new Set(days);
  let streak = 0;
  const d = new Date();
  if (!set.has(todayKey(d))) d.setDate(d.getDate() - 1); // streak survives until end of today
  while (set.has(todayKey(d))) { streak += 1; d.setDate(d.getDate() - 1); }
  return streak;
}
function download(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function StudyApp() {
  const searchParams = useSearchParams();
  const [state, setState] = useState(null); // null until localStorage read (avoids hydration mismatch)
  const [openPath, setOpenPath] = useState("basics");
  const [openLesson, setOpenLesson] = useState(null);
  const [shownAnswers, setShownAnswers] = useState({});
  const [deck, setDeck] = useState("All");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  useEffect(() => { setState(loadState()); }, []);
  // Arriving from the global search bar: /study?lesson=<id> or /study?path=<id>
  useEffect(() => {
    const lessonId = searchParams.get("lesson");
    const pathId = searchParams.get("path");
    if (lessonId) {
      const lesson = allLessons.find((l) => l.id === lessonId);
      if (lesson) {
        setOpenPath(lesson.pathId);
        setOpenLesson(lesson.id);
        setTimeout(() => {
          document.getElementById(`lesson-${lesson.id}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
        return;
      }
    }
    if (pathId && studyPaths.some((p) => p.id === pathId)) {
      setOpenPath(pathId);
      setOpenLesson(null);
      setTimeout(() => {
        document.getElementById("study-paths")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 350);
    }
  }, [searchParams]);
  useEffect(() => {
    if (state) try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full/blocked */ }
  }, [state]);

  const completed = state?.completed || [];
  const doneSet = useMemo(() => new Set(completed), [completed]);
  const percent = totalLessons ? Math.round((completed.length / totalLessons) * 100) : 0;
  const streak = state ? streakOf(state.days) : 0;
  const daily = useMemo(() => dailyLesson(completed), [completed]);
  const continueLesson = useMemo(() => {
    if (state?.lastLesson) {
      const l = allLessons.find((x) => x.id === state.lastLesson && !doneSet.has(x.id));
      if (l) return l;
    }
    return allLessons.find((l) => !doneSet.has(l.id)) || null;
  }, [state, doneSet]);

  const cards = useMemo(() => {
    const base = deck === "All" ? flashcards : flashcards.filter((c) => c.deck === deck);
    if (!shuffled) return base;
    return [...base].sort((a, b) => (a.front.length * 31 + a.front.charCodeAt(0)) % 97 - (b.front.length * 31 + b.front.charCodeAt(0)) % 97);
  }, [deck, shuffled]);
  const cardPos = cards.length ? ((cardIdx % cards.length) + cards.length) % cards.length : 0;
  const card = cards.length ? cards[cardPos] : null;

  function touchToday(s) {
    const t = todayKey();
    return s.days.includes(t) ? s.days : [...s.days, t];
  }
  function toggleLesson(id) {
    setState((s) => {
      const has = s.completed.includes(id);
      return {
        ...s,
        completed: has ? s.completed.filter((x) => x !== id) : [...s.completed, id],
        days: has ? s.days : touchToday(s),
        lastLesson: id,
      };
    });
  }
  function openLessonAndRemember(pathId, lessonId) {
    setOpenPath(pathId);
    setOpenLesson(openLesson === lessonId ? null : lessonId);
    setState((s) => (s ? { ...s, lastLesson: lessonId } : s));
  }
  function jumpTo(lesson) {
    if (!lesson) return;
    setOpenPath(lesson.pathId);
    setOpenLesson(lesson.id);
    setState((s) => (s ? { ...s, lastLesson: lesson.id } : s));
    document.getElementById("study-paths")?.scrollIntoView({ behavior: "smooth" });
  }
  function markCard(known) {
    if (!card) return;
    const key = `${card.deck}:${card.front}`;
    setState((s) => ({
      ...s,
      knownCards: known
        ? [...new Set([...(s.knownCards || []), key])]
        : (s.knownCards || []).filter((k) => k !== key),
      days: touchToday(s),
    }));
    setFlipped(false);
    setCardIdx((i) => i + 1);
  }

  if (!state) return <p className="app-note">Loading your study progress from this device…</p>;

  return (
    <div className="study-app">
      {/* Dashboard */}
      <section className="panel reveal study-dashboard">
        <h2>📚 Your offline study dashboard</h2>
        <div className="study-stats">
          <div><strong>{completed.length}/{totalLessons}</strong><span>lessons done</span></div>
          <div><strong>{percent}%</strong><span>whole journey</span></div>
          <div><strong>🔥 {streak}</strong><span>day streak</span></div>
          <div><strong>{flashcards.length}</strong><span>flashcards</span></div>
        </div>
        <div className="progress-track" aria-label={`Progress ${percent} percent`}>
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="study-today">
          <p><strong>☀ Lesson of the day:</strong> {daily.pathTitle} — {daily.title} ({daily.minutes} min)
            {doneSet.has(daily.id) ? " ✓ done" : ""}</p>
          <div className="cta-row">
            <button type="button" className="btn btn-primary" onClick={() => jumpTo(daily)}>Study today's lesson</button>
            {continueLesson ? (
              <button type="button" className="btn btn-ghost" onClick={() => jumpTo(continueLesson)}>
                ▶ Continue: {continueLesson.title}
              </button>
            ) : <span className="btn btn-ghost">🏆 All lessons complete — review with flashcards!</span>}
          </div>
        </div>
        <PrepareOffline />
        <div className="cta-row">
          <button type="button" className="btn btn-ghost" onClick={() => download("the-real-paradigm-study-notes.txt", allNotes(completed))}>
            ⬇ Download all my notes (.txt)
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => download("the-real-paradigm-study-notes.md", allNotes(completed))}>
            ⬇ Notes as .md
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
            🖨 Print lesson sheets
          </button>
        </div>
        <p className="app-note">Progress, streak and flashcards are saved on this device only (localStorage). No account, no internet, no cost.</p>
      </section>

      {/* Paths + lessons */}
      <section className="block" id="study-paths">
        <h2>Five paths, <span className="gradient">one step at a time</span></h2>
        <p className="lead">Computer Basics → Commands → Cybertechnology → Machine Learning → All Technology. Open a path, study a lesson, do the practice, check yourself, mark complete.</p>
        <div className="chip-row" role="tablist" aria-label="Study paths">
          {studyPaths.map((p) => {
            const done = p.lessons.filter((l) => doneSet.has(l.id)).length;
            return (
              <button key={p.id} type="button" role="tab" aria-selected={openPath === p.id}
                className={`chip ${openPath === p.id ? "active" : ""}`}
                onClick={() => { setOpenPath(p.id); setOpenLesson(null); }}>
                {p.icon} {p.title} · {done}/{p.lessons.length}
              </button>
            );
          })}
        </div>

        {studyPaths.filter((p) => p.id === openPath).map((path) => {
          const done = path.lessons.filter((l) => doneSet.has(l.id)).length;
          const pct = Math.round((done / path.lessons.length) * 100);
          return (
            <div key={path.id} className="study-path">
              <p className="lead">{path.desc}</p>
              <div className="progress-track" aria-label={`${path.title} progress ${pct} percent`}>
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <p className="app-note">{done} of {path.lessons.length} lessons complete ({pct}%). Full page: <Link href={path.href}>{path.title} →</Link></p>
              <ol className="lesson-list">
                {path.lessons.map((lesson, i) => {
                  const isDone = doneSet.has(lesson.id);
                  const isOpen = openLesson === lesson.id;
                  return (
                    <li key={lesson.id} id={`lesson-${lesson.id}`} className={`lesson ${isDone ? "done" : ""}`}>
                      <button type="button" className="lesson-head" aria-expanded={isOpen}
                        onClick={() => openLessonAndRemember(path.id, lesson.id)}>
                        <span className="lesson-num">{isDone ? "✓" : i + 1}</span>
                        <span className="lesson-title">{lesson.title}</span>
                        <span className="lesson-min">{lesson.minutes} min {isOpen ? "▲" : "▼"}</span>
                      </button>
                      {isOpen ? (
                        <article className="lesson-body printable-sheet">
                          <h3>{path.icon} {path.title} — {lesson.title}</h3>
                          <p><strong>🎯 Objective:</strong> {lesson.objective}</p>
                          <h4>📖 Learn</h4>
                          <ul className="check-list">
                            {lesson.explain.map((e, j) => <li key={j}>{e}</li>)}
                          </ul>
                          <p><strong>💡 Example:</strong> {lesson.example}</p>
                          <p><strong>🛠 Practice (own device / lab only):</strong> {lesson.practice}</p>
                          <h4>✅ Check yourself</h4>
                          {lesson.checks.map((c, j) => {
                            const key = `${lesson.id}-${j}`;
                            return (
                              <div key={key} className="check-q">
                                <p>{j + 1}. {c.q}</p>
                                {shownAnswers[key]
                                  ? <p className="check-a">Answer: {c.a}</p>
                                  : <button type="button" className="chip" onClick={() => setShownAnswers((s) => ({ ...s, [key]: true }))}>Show answer</button>}
                              </div>
                            );
                          })}
                          <div className="cta-row no-print">
                            <button type="button" className={`btn ${isDone ? "btn-ghost" : "btn-primary"}`} onClick={() => toggleLesson(lesson.id)}>
                              {isDone ? "↩ Mark not complete" : "✓ Mark lesson complete"}
                            </button>
                            <button type="button" className="btn btn-ghost"
                              onClick={() => download(`${lesson.id}-notes.txt`, lessonNotes(path, lesson, isDone))}>
                              ⬇ Lesson notes (.txt)
                            </button>
                            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>🖨 Print this sheet</button>
                          </div>
                        </article>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </section>

      {/* Flashcards */}
      <section className="panel reveal" id="flashcards">
        <h2>🃏 Flashcards — remember by repeating</h2>
        <p>Commands and word meanings. Read the front, say the answer aloud, tap to flip. Works fully offline.</p>
        <div className="chip-row">
          {flashcardDecks.map((d) => (
            <button key={d} type="button" className={`chip ${deck === d ? "active" : ""}`}
              onClick={() => { setDeck(d); setCardIdx(0); setFlipped(false); }}>{d}</button>
          ))}
          <button type="button" className={`chip ${shuffled ? "active" : ""}`} onClick={() => { setShuffled(!shuffled); setCardIdx(0); setFlipped(false); }}>
            🔀 Shuffle
          </button>
        </div>
        {card ? (
          <>
            <button type="button" className="flashcard" onClick={() => setFlipped(!flipped)} aria-label="Flashcard, tap to flip">
              <span className="flashcard-deck">{card.deck} · {cardPos + 1}/{cards.length}</span>
              <span className="flashcard-text">{flipped ? card.back : card.front}</span>
              <span className="flashcard-hint">{flipped ? "Tap to see the front" : "Say your answer, then tap to flip"}</span>
            </button>
            <div className="cta-row">
              <button type="button" className="btn btn-ghost" onClick={() => { setFlipped(false); setCardIdx((i) => i - 1); }}>← Previous</button>
              <button type="button" className="btn btn-ghost" onClick={() => markCard(false)}>↻ Still learning</button>
              <button type="button" className="btn btn-primary" onClick={() => markCard(true)}>✓ I know this</button>
              <button type="button" className="btn btn-ghost" onClick={() => { setFlipped(false); setCardIdx((i) => i + 1); }}>Next →</button>
            </div>
            <p className="app-note">Known cards saved on this device: {(state.knownCards || []).length}. Review a little every day to keep your streak 🔥</p>
          </>
        ) : <p>No cards in this deck.</p>}
      </section>

      <section className="panel reveal">
        <h2>🌙 How to learn offline, every day</h2>
        <ul className="check-list">
          <li><strong>Once, while online:</strong> open the app and press “Prepare for offline learning” above. Add it to your home screen.</li>
          <li><strong>Every day:</strong> open the app (no internet needed), study the lesson of the day, do the practice on your own device.</li>
          <li><strong>Remember:</strong> 10 flashcards daily. Mark lessons complete — watch progress and streak grow.</li>
          <li><strong>On paper:</strong> print lesson sheets or download notes (.txt) for times without power or phone.</li>
          <li><strong>Weekly:</strong> take the quiz in the Cyber AI App and ask the assistant anything — both work offline.</li>
        </ul>
      </section>
    </div>
  );
}
