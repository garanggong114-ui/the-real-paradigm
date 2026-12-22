"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { commands, commandCategories } from "@/lib/commands";

function safetyClass(safety) {
  if (safety.startsWith("Safe")) return "safety safe";
  if (safety.startsWith("Lab")) return "safety lab";
  if (safety.startsWith("Admin") || safety.startsWith("Important")) return "safety admin";
  return "safety careful";
}

export default function CommandsLibrary() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  // Arriving from the global search bar: /commands?q=git+push
  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setQuery(q);
  }, [searchParams]);
  const [category, setCategory] = useState("All");
  const [copied, setCopied] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commands.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        (!q ||
          (item.command + " " + item.example + " " + item.does + " " + item.category)
            .toLowerCase()
            .includes(q))
    );
  }, [query, category]);

  async function copy(item) {
    try {
      await navigator.clipboard.writeText(item.example);
      setCopied(item.category + item.command);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  }

  return (
    <div>
      <div className="explorer-controls">
        <label className="sr-only" htmlFor="commands-search">Search commands</label>
        <input
          id="commands-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands… e.g. copy file, ping, git push, kali, npm"
          autoComplete="off"
        />
        <div className="chip-row" role="group" aria-label="Filter commands by category">
          {commandCategories.map((c) => (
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
        Showing {shown.length} of {commands.length} commands
        {category !== "All" ? ` in ${category}` : ""}. Tap Copy, then paste into your terminal.
      </p>

      {shown.length === 0 ? (
        <p className="app-note">No command matches “{query}”. Try another word, like “copy”, “network” or “git”.</p>
      ) : (
        <div className="commands-grid">
          {shown.map((item) => {
            const id = item.category + item.command;
            return (
              <article className="command-card" key={id}>
                <div className="command-head">
                  <code className="command-name">{item.command}</code>
                  <span className="card-tag">{item.category}</span>
                </div>
                <p>{item.does}</p>
                <div className="command-example">
                  <code>{item.example}</code>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copy(item)}
                    aria-label={`Copy example for ${item.command}`}
                  >
                    {copied === id ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <p className={safetyClass(item.safety)}>⚠ {item.safety}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
