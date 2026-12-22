"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { techTopics, techCategories } from "@/lib/technology";

export default function TechnologyExplorer() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  // Arriving from the global search bar: /technology?q=Python
  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setQuery(q);
  }, [searchParams]);
  const [category, setCategory] = useState("All");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return techTopics.filter(
      (t) =>
        (category === "All" || t.category === category) &&
        (!q || (t.title + " " + t.text + " " + t.category).toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    <div>
      <div className="explorer-controls">
        <label className="sr-only" htmlFor="tech-search">Search technology topics</label>
        <input
          id="tech-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search technology… e.g. Python, React, robot, cloud, game"
          autoComplete="off"
        />
        <div className="chip-row" role="group" aria-label="Filter technology by category">
          {techCategories.map((c) => (
            <button
              key={c}
              type="button"
              className={category === c ? "chip active" : "chip"}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="app-note" aria-live="polite">
        Showing {shown.length} of {techTopics.length} technology topics
        {category !== "All" ? ` in ${category}` : ""}.
      </p>
      {shown.length === 0 ? (
        <p className="app-note">No topic matches “{query}”. Try “Python”, “web”, “cloud” or “career”.</p>
      ) : (
        <div className="grid three">
          {shown.map((t) => (
            <article className="card" key={t.category + t.title}>
              <div className="card-icon" aria-hidden="true">{t.icon}</div>
              <p className="card-tag">{t.category}</p>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <p style={{ marginTop: "0.7rem" }}><strong>First step:</strong> {t.firstStep}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
