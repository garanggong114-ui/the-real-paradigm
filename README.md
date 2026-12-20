# The Real Paradigm — Cybertechnology & AI Defence

A practice AI app for learning, mostly about **cybertechnology** — cybersecurity, digital safety, networks, cyber careers, and AI as a defensive tool. Built with **React + Next.js + Tailwind CSS**.
Pages: Home, Cyber AI App (chat assistant, prompt builder, explorer, commands, quiz), Cybertechnology, Computer Basics (10 beginner lessons), Commands (155 searchable commands: Windows, PowerShell, Linux, Kali, networking, Git, npm, VS Code, Python/ML), Machine Learning (10 lessons + Python snippets), Technology (39 topics + 5 roadmaps), Future Cyber, Learn, About.

Follow these steps on your Windows computer. Copy each command exactly.

---

## Step 1 — Unzip the codes

1. Download `the-real-paradigm.zip`.
2. Right-click the zip file → **Extract All…** → **Extract**.
3. You will get a folder called `the-real-paradigm`.

## Step 2 — Open the folder in VS Code

1. Open **Visual Studio Code**.
2. Click **File → Open Folder…**
3. Choose the inner **`the-real-paradigm`** folder (the one containing `package.json`).
4. Open the terminal: **Terminal → New Terminal** (or press `Ctrl` + `` ` ``).

Check you are in the right folder. The terminal should end with:

```text
the-real-paradigm>
```

## Step 3 — Install the packages

Copy and press Enter. Wait until it finishes:

```powershell
npm.cmd install
```

> Why `npm.cmd`? On Windows PowerShell, plain `npm` can be blocked
> ("running scripts is disabled"). `npm.cmd` always works.

## Step 4 — Run the website on your computer

```powershell
npm.cmd run dev
```

Then open Chrome and go to:

```text
http://localhost:3000
```

You should see **The Real Paradigm** home page. Click the tabs:
Home, Cyber AI App, Cybertechnology, Future Cyber, Learn, About.

To stop the website, click the terminal and press `Ctrl` + `C`.

## Step 5 — Test the build (before pushing)

```powershell
npm.cmd run build
```

If it finishes without red errors, the website is ready for the internet.

## Step 6 — Save the code with Git

First time only — tell Git your name and email (use your own):

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Then, inside the `the-real-paradigm` folder:

```powershell
git init
git branch -M main
git add .
git commit -m "First version of The Real Paradigm"
```

`git add .` prepares all files. `git commit` saves a version in history.
The `.gitignore` file already excludes `node_modules` and `.next`, so they
are not committed. That is correct — they are rebuilt by `npm.cmd install`.

## Step 7 — Create a GitHub repository and push

1. Go to **github.com** and sign in.
2. Click **+** (top right) → **New repository**.
3. Repository name: `the-real-paradigm`
4. Choose **Public** or **Private**. Do **not** tick "Add a README file"
   (your project already has files).
5. Click **Create repository**.
6. GitHub will show commands. Copy the two lines under
   **"…or push an existing repository from the command line"**.
   They look like this (with your username):

```powershell
git remote add origin https://github.com/YOUR-USERNAME/the-real-paradigm.git
git push -u origin main
```

7. A sign-in window may open in your browser — sign in to GitHub there.
   Never paste a password or token into chat or a screenshot.

Refresh the GitHub page: your code is now online.

### Every later update

After changing any file:

```powershell
git add .
git commit -m "Describe what you changed"
git push
```

## Step 8 — Put it on the internet with Netlify

1. Go to **netlify.com** and sign in (you can sign in with GitHub).
2. Click **Add new site → Import an existing project**.
3. Choose **GitHub**, then choose the `the-real-paradigm` repository.
4. Build command: `npm run build` (Netlify usually fills this in itself
   because it detects Next.js).
5. Click **Deploy**. Wait for the deploy to finish.
6. Netlify gives you a live address like
   `https://the-real-paradigm.netlify.app` — open it and check every tab.

From now on, **every `git push` to GitHub makes Netlify rebuild and
republish the website automatically.** That is the full circle:

```text
Your PC (VS Code) → git commit → git push → GitHub → Netlify → Internet
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm` is blocked / scripts disabled | Use `npm.cmd` instead of `npm`. |
| `npm.cmd` not recognised | Install Node.js LTS from nodejs.org, then close and reopen VS Code. |
| Wrong folder errors | Open the inner `the-real-paradigm` folder that contains `package.json`. |
| Port 3000 already in use | Stop the other dev server with `Ctrl` + `C`, or run `npm.cmd run dev -- -p 3001` and open `http://localhost:3001`. |
| Push asks for password | Sign in through the browser window Git opens. Never share tokens in chat or screenshots. |
| Netlify build fails | Open the deploy log on Netlify, read the first red error, fix it locally, commit and push again. |

## Project structure

```text
the-real-paradigm/
  app/
    layout.js      ← header, footer and page frame
    page.js        ← Home
    globals.css    ← all design styles
    ai/page.js     ← Cybertechnology
    future/page.js ← Future Cyber
    learn/page.js  ← Learn
    about/page.js  ← About
  components/
    SiteChrome.js  ← header tabs, footer, cards
  lib/
    content.js     ← topics, learning steps, glossary (edit text here)
  package.json     ← project name and commands
  README.md        ← this guide
```

To change words on the site, edit `lib/content.js` or the page files,
save, and watch `http://localhost:3000` update by itself.
