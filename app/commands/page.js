import Link from "next/link";
import { PageHero, TopicCard } from "@/components/SiteChrome";
import CommandsLibrary from "@/components/CommandsLibrary";
import { commands, kaliTools } from "@/lib/commands";
import { slugify } from "@/lib/slug";
import { Suspense } from "react";

export const metadata = {
  title: "Computer Commands — The Real Paradigm",
  description:
    "A searchable library of Windows, PowerShell, Linux, Kali Linux, networking, Git, npm and VS Code commands in simple English, with copy buttons and safety notes.",
};

export default function CommandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Commands library"
        title="Every computer command, in simple words."
        text={`${commands.length} commands for Windows CMD, PowerShell, Linux, Kali Linux, networking, Git & GitHub, Node/npm and VS Code. Search, read what it does, tap Copy, and paste it into your terminal.`}
      />

      <section className="panel reveal" aria-label="Safety and permission rule">
        <h2>🛡 The permission rule</h2>
        <p>
          Commands are power, and power needs honour. Use security tools like Kali Linux
          <strong> only on your own devices, your own network, a learning lab, or with clear
          written permission</strong>. Never break into accounts or systems, never steal, spy,
          or attack. Defenders protect people — that is the real paradigm.
        </p>
        <p>
          Read the safety note on every command. <strong>Safe</strong> commands only look.
          <strong> Careful</strong> commands change or delete. <strong>Admin</strong> commands
          need administrator power. <strong>Lab only</strong> commands belong in your own lab.
        </p>
      </section>

      <section className="block">
        <p className="eyebrow">Search &amp; copy</p>
        <h2>Find your <span className="gradient">command</span></h2>
        <Suspense fallback={null}><CommandsLibrary /></Suspense>
      </section>

      <section className="block">
        <p className="eyebrow">Kali Linux, the defensive way</p>
        <h2>Tools for <span className="gradient">authorised learning</span></h2>
        <p className="lead">
          Kali Linux is a Linux system for authorised security testing and study. Professionals
          use it to find weaknesses in systems they are hired and permitted to test, then report
          them so they can be fixed. Learn it in your own virtual lab.
        </p>
        <div className="grid three">
          {kaliTools.map((tool) => (
            <TopicCard key={tool.title} {...tool} id={`kali-${slugify(tool.title)}`} />
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <h2>How to practise safely</h2>
        <ul className="check-list">
          <li><strong>Start with Safe commands</strong> — dir, ls, pwd, ping, git status. Looking cannot break anything.</li>
          <li><strong>Read before you run</strong> — use help, Get-Help or man to understand a command first.</li>
          <li><strong>Practise in a lab</strong> — your own computer or a VirtualBox virtual machine.</li>
          <li><strong>Never copy commands from strangers</strong> without understanding them — a pasted command can delete or steal.</li>
          <li><strong>Ask the assistant</strong> — open the Cyber AI App and ask “what does this command do?”</li>
        </ul>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/assistant">Ask the Cyber AI App</Link>
          <Link className="btn btn-ghost" href="/learn">Open Learn</Link>
        </div>
      </section>
    </>
  );
}
