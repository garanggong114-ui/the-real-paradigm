"use client";

import { useState } from "react";
import { mlSnippets } from "@/lib/machineLearning";

export default function MlSnippets() {
  const [copied, setCopied] = useState("");
  async function copy(snippet) {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(snippet.title);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  }
  return (
    <div className="commands-grid">
      {mlSnippets.map((snippet) => (
        <article className="command-card" key={snippet.title}>
          <div className="command-head">
            <code className="command-name">{snippet.title}</code>
            <span className="card-tag">Python</span>
          </div>
          <div className="command-example">
            <code style={{ whiteSpace: "pre-wrap" }}>{snippet.code}</code>
            <button type="button" className="copy-btn" onClick={() => copy(snippet)} aria-label={`Copy snippet: ${snippet.title}`}>
              {copied === snippet.title ? "Copied ✓" : "Copy"}
            </button>
          </div>
          <p>{snippet.note}</p>
        </article>
      ))}
    </div>
  );
}
