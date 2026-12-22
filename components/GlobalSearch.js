"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchApp, searchIndex } from "@/lib/searchIndex";

const POPULAR = ["git push", "phishing", "Python", "Netlify deploy", "password", "Kali", "CS50", "offline"];

// Prominent search for the whole app. Searches built-in content only,
// so it works offline on small phones too.
export default function GlobalSearch({ variant = "header" }) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);

  const results = useMemo(() => searchApp(query), [query]);
  const showResults = open && query.trim().length > 0;

  useEffect(() => { setActive(0); }, [query]);

  useEffect(() => {
    function onDocClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
    };
  }, []);

  function go(item) {
    if (!item) return;
    setOpen(false);
    setQuery("");
    router.push(item.href);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active] || results[0]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className={`global-search global-search-${variant}`} ref={wrapRef}>
      <label className="sr-only" htmlFor={inputId}>Search the whole app</label>
      <div className="global-search-box">
        <span className="global-search-icon" aria-hidden="true">🔍</span>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search lessons, commands, topics… e.g. git push"
          autoComplete="off"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={showResults}
          aria-controls={listId}
          aria-activedescendant={showResults && results[active] ? `${listId}-${active}` : undefined}
        />
        {query ? (
          <button
            type="button" className="global-search-clear" aria-label="Clear search"
            onClick={() => { setQuery(""); document.getElementById(inputId)?.focus(); }}
          >✕</button>
        ) : null}
      </div>

      {showResults ? (
        <div className="global-search-results" id={listId} role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <p className="global-search-empty">
              No result for “{query}”. Try “git”, “password”, “Python” or “network”.
            </p>
          ) : (
            <>
              <p className="global-search-count" aria-live="polite">
                {results.length} result{results.length === 1 ? "" : "s"} — tap one to open it
              </p>
              {results.map((item, i) => (
                <button
                  key={item.type + item.title + item.href}
                  id={`${listId}-${i}`}
                  type="button"
                  role="option"
                  aria-selected={i === active}
                  className={`global-search-result ${i === active ? "active" : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(item)}
                >
                  <span className="global-search-result-icon" aria-hidden="true">{item.icon}</span>
                  <span className="global-search-result-main">
                    <span className="global-search-result-title">
                      {item.title}
                      <span className="global-search-type">{item.type}</span>
                    </span>
                    <span className="global-search-snippet">{item.text}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </>
          )}
        </div>
      ) : null}

      {variant === "hero" ? (
        <div className="global-search-popular">
          <span>Popular:</span>
          {POPULAR.map((word) => (
            <button key={word} type="button" className="chip"
              onClick={() => { setQuery(word); setOpen(true); document.getElementById(inputId)?.focus(); }}>
              {word}
            </button>
          ))}
          <span className="global-search-total">{searchIndex.length} things to find — works offline</span>
        </div>
      ) : null}
    </div>
  );
}
