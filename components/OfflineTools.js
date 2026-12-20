"use client";

import { useEffect, useState } from "react";

// Registers the service worker (production only, so dev stays fresh)
// and shows a small online/offline pill. Everything in this app is
// local content, so after the first load it works without internet.
export function OfflineIndicator() {
  const [online, setOnline] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);

    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => setReady(true))
        .catch(() => setReady(false));
    }
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return (
    <div className={`offline-pill ${online ? "is-online" : "is-offline"}`} role="status">
      {online
        ? ready
          ? "● Online · offline learning ready"
          : "● Online"
        : "● Offline · learning continues — everything is on this device"}
    </div>
  );
}

const ROUTES = [
  "/", "/assistant", "/ai", "/basics", "/commands", "/machine-learning",
  "/technology", "/future", "/learn", "/study", "/about", "/offline.html",
];

// Button: download every page into the offline cache while online,
// and offer "Install app" when the browser allows it.
export function PrepareOffline() {
  const [status, setStatus] = useState("");
  const [installEvent, setInstallEvent] = useState(null);

  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallEvent(e); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function prepare() {
    if (!navigator.onLine) {
      setStatus("You are offline now. If you prepared before, everything already works. Connect once to prepare.");
      return;
    }
    setStatus("Preparing… downloading all pages to this device.");
    let ok = 0;
    for (const route of ROUTES) {
      try {
        const res = await fetch(route, { credentials: "same-origin" });
        if (res.ok) ok += 1;
      } catch { /* counted below */ }
    }
    // Make sure the service worker controls the page so its cache is used offline.
    if ("serviceWorker" in navigator) {
      try { await navigator.serviceWorker.ready; } catch { /* ignore */ }
    }
    setStatus(
      ok === ROUTES.length
        ? `✓ Ready for offline. All ${ok} pages are saved on this device. Turn off internet and keep learning.`
        : `Saved ${ok} of ${ROUTES.length} pages. Visit the missing pages once while online, then press again.`
    );
  }

  async function install() {
    if (!installEvent) return;
    installEvent.prompt();
    const choice = await installEvent.userChoice.catch(() => null);
    if (choice?.outcome === "accepted") setStatus("✓ Installed. Open The Real Paradigm from your home screen — it works offline.");
    setInstallEvent(null);
  }

  return (
    <div className="prepare-offline">
      <div className="cta-row">
        <button type="button" className="btn btn-primary" onClick={prepare}>
          ⬇ Prepare for offline learning
        </button>
        {installEvent ? (
          <button type="button" className="btn btn-ghost" onClick={install}>
            📱 Install app on this device
          </button>
        ) : null}
      </div>
      <p className="app-note">
        Press prepare once while online. After that, lessons, commands, flashcards,
        quiz and the assistant all work with no internet. On a phone you can also use
        the browser menu → “Add to Home screen”.
      </p>
      {status ? <p className="offline-status" role="status">{status}</p> : null}
    </div>
  );
}
