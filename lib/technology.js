// Technology library — broad tech, cybertechnology remains the biggest focus.
// Each topic: category, icon, title, simple explanation, first step to learn it.
const rows = [
  ["Programming", "🐍", "Python", "Simple, readable language for AI, data, automation and web backends. The best first language for machine learning.", "Install Python, print Hello, learn variables and loops."],
  ["Programming", "🟨", "JavaScript", "The language of the web browser — makes pages interactive. Also runs servers with Node.js.", "Learn variables, functions and DOM basics in the browser console."],
  ["Programming", "☕", "Java & C#", "Strong typed languages for Android, business software and games (Unity uses C#).", "Pick one, learn classes and objects with small console programs."],
  ["Programming", "⚙️", "C & C++", "Fast, low-level languages for operating systems, games and embedded devices. More control, more responsibility.", "Learn pointers and memory carefully with small programs."],
  ["Programming", "🦀", "Go & Rust", "Modern languages for fast, safe servers and systems. Rust prevents many memory bugs.", "Build a small command-line tool."],
  ["Programming", "🧩", "Algorithms & data structures", "Step-by-step problem solving: sorting, searching, lists, trees. The thinking skill behind all programming.", "Practise one small problem daily."],
  ["CS50 with David J. Malan", "🎓", "CS50 Introduction", "Harvard CS50, taught by David J. Malan, introduces computer science step by step: computational thinking, problem solving, and how computers represent information. We follow that spirit in simple English.", "Start with Scratch thinking: inputs, outputs, step-by-step instructions."],
  ["CS50 with David J. Malan", "🧱", "CS50: Scratch & C", "CS50 begins with Scratch blocks, then the C language: variables, conditionals, loops, functions, arrays and strings — the building blocks under all programming.", "Write a C program that prints your name and counts to 10."],
  ["CS50 with David J. Malan", "🔍", "CS50: Algorithms", "Searching and sorting, and measuring how fast solutions grow: linear vs binary search, bubble/selection/merge sort, Big O notation.", "Compare searching a phone book one-by-one vs half-by-half."],
  ["CS50 with David J. Malan", "🧠", "CS50: Memory & Data Structures", "Pointers, memory allocation, linked lists, hash tables, trees and tries — how programs store and find data efficiently and safely.", "Draw a linked list on paper, then code one in C."],
  ["CS50 with David J. Malan", "🐍", "CS50: Python, SQL & Web", "CS50 moves to Python for speed of writing, SQL for databases, and HTML/CSS/JavaScript/Flask for web apps — then cybersecurity and ethics.", "Rebuild a C program in Python; query a small SQL table."],
  ["CS50 with David J. Malan", "🛡", "CS50: Cybersecurity", "Passwords and hashing, encryption, phishing, and how attacks exploit weak systems — the defensive mindset behind our Securing Accounts lessons.", "Turn on 2FA and check your password strength habits."],
  ["Web Development", "🧱", "HTML", "The structure of web pages: headings, paragraphs, links, images, forms.", "Build a page about yourself with headings and a photo."],
  ["Web Development", "🎨", "CSS", "The design of web pages: colours, layout, spacing, phone-friendly responsive design.", "Style your HTML page; learn flexbox and grid."],
  ["Web Development", "⚛️", "React", "JavaScript library for building user interfaces from components — Garang's AirMeet and this app use it.", "Make a counter and a list component."],
  ["Web Development", "▲", "Next.js", "React framework with pages, routing and fast builds. Deploys beautifully to Netlify.", "Create an app, add pages, run npm run dev."],
  ["Web Development", "🟢", "Node.js & APIs", "JavaScript on the server. APIs let apps talk to each other and exchange data.", "Build a tiny API that returns JSON."],
  ["Mobile Apps", "📱", "Android (Kotlin)", "Native Android apps with Kotlin and Android Studio. The most-used phone system in South Sudan.", "Build a hello app and run it on your phone."],
  ["Mobile Apps", "🍎", "iOS (Swift)", "Native iPhone apps with Swift and Xcode (needs a Mac).", "Learn Swift basics in Playgrounds."],
  ["Mobile Apps", "🔀", "React Native & Flutter", "One codebase, Android + iOS apps. React Native uses JavaScript; Flutter uses Dart.", "Reuse your React skills in React Native."],
  ["Databases & Cloud", "🗄", "SQL & databases", "Store and query organised data: tables, rows, SELECT, INSERT, UPDATE. Every serious app needs a database.", "Create a table and query it."],
  ["Databases & Cloud", "⚡", "Supabase", "Open-source backend: Postgres database, login, storage and APIs — AirMeet runs on it.", "Create a project, one table, read it from your app."],
  ["Databases & Cloud", "☁️", "Cloud computing", "Renting computers over the internet: servers, storage and databases that scale. AWS, Azure, Google Cloud.", "Deploy a small site and watch it run."],
  ["Databases & Cloud", "🚀", "Netlify & hosting", "Hosting turns your code into a live website. Push to GitHub, Netlify rebuilds automatically — like AirMeet.", "Connect a GitHub repo and deploy."],
  ["Data & AI", "📊", "Data science", "Collect, clean and analyse data to find truth and make decisions. Python, Pandas, charts.", "Analyse a small CSV and chart it."],
  ["Data & AI", "🤖", "Machine learning", "Computers learning patterns from examples. See the Machine Learning page for full lessons.", "Train a spam classifier with scikit-learn."],
  ["Data & AI", "💬", "Large language models", "AI trained on huge text that can chat, summarise and write code. Powerful — always verify important facts.", "Practise clear prompts in the Prompt Builder."],
  ["Robotics & IoT", "🦾", "Robotics", "Machines that sense, decide and move: motors, sensors and code. From factory arms to drones.", "Start with Arduino and one motor."],
  ["Robotics & IoT", "📡", "Internet of Things (IoT)", "Everyday devices connected to the internet: smart meters, sensors, wearables. Security is critical.", "Connect a sensor and read its data safely."],
  ["Robotics & IoT", "🔌", "Arduino & Raspberry Pi", "Small cheap computers for learning electronics and building smart devices.", "Blink an LED, then read a temperature sensor."],
  ["Blockchain", "⛓", "Blockchain", "A shared record book many computers keep together; entries are hard to change. Powers cryptocurrencies.", "Learn hashing and how blocks link."],
  ["Blockchain", "🪙", "Crypto safety", "Digital money with no bank. High risk and many scams — never invest money you cannot lose, never share seed phrases.", "Learn first; treat promises of profit as scams."],
  ["Networking & Systems", "🌐", "Networking", "How computers talk: IP addresses, DNS, routers, Wi-Fi, TCP/IP. The foundation of cybertechnology.", "Use ping, ipconfig and nslookup from Commands."],
  ["Networking & Systems", "🐧", "Linux & operating systems", "Linux runs servers, Kali and Android's core. Windows runs most PCs. Learn both command lines.", "Practise ls, cd, grep in a virtual machine."],
  ["Networking & Systems", "🖥", "Hardware & PCs", "CPU, RAM, storage, motherboard, GPU — see Computer Basics for the full beginner lessons.", "Open Computer Basics lesson 2."],
  ["Software Engineering", "🐙", "Git & GitHub", "Version control: save snapshots of code, collaborate, and deploy. The daily cycle: status, add, commit, push.", "Push a small project to GitHub."],
  ["Software Engineering", "🧪", "Testing & quality", "Checking software works: unit tests, build tests, and honest verification before calling work done.", "Run npm run build before every deploy."],
  ["Software Engineering", "🔁", "DevOps & CI/CD", "Automating build, test and deploy so every push safely reaches users — like GitHub → Netlify.", "Set up auto-deploy for a practice site."],
  ["Games & AR/VR", "🎮", "Game development", "Build games with Unity (C#) or Unreal: graphics, physics, sound and story.", "Make a tiny 2D game that moves a character."],
  ["Games & AR/VR", "🥽", "AR & VR", "Augmented reality adds digital things to the real world; virtual reality replaces it with a headset world.", "Try a phone AR demo and study how tracking works."],
  ["Future Tech", "⚛", "Quantum computing", "Computers using quantum physics for certain hard problems. Also threatens old encryption — quantum-safe security is coming.", "Learn qubits conceptually; follow Future Cyber."],
  ["Future Tech", "🛰", "Space technology", "Satellites for internet, weather, farming and navigation. Starlink-style links can reach remote areas.", "Learn how GPS and satellite internet work."],
  ["Future Tech", "🌱", "Green technology", "Solar power, batteries and efficient devices — technology that protects creation and serves communities off-grid.", "Study solar sizing for a home system."],
  ["Careers", "💼", "Tech careers", "Developer, security analyst, data analyst, network technician, IT support, digital-safety trainer — honest skills, growing demand.", "Pick one path on the Learn page and start step 1."],
  ["Careers", "🗺", "Learning roadmaps", "A roadmap orders skills so you never feel lost: basics → commands → one language → projects → portfolio → job.", "Follow the roadmaps below, one step weekly."],
];

export const techCategories = [
  "All",
  "Programming",
  "CS50 with David J. Malan",
  "Web Development",
  "Mobile Apps",
  "Databases & Cloud",
  "Data & AI",
  "Robotics & IoT",
  "Blockchain",
  "Networking & Systems",
  "Software Engineering",
  "Games & AR/VR",
  "Future Tech",
  "Careers",
];

export const techTopics = rows.map(([category, icon, title, text, firstStep]) => ({
  category, icon, title, text, firstStep,
}));

export const roadmaps = [
  {
    icon: "🎓", title: "CS50 roadmap — as taught by David J. Malan",
    steps: ["Scratch & computational thinking", "C: variables, loops, arrays, strings", "Algorithms & Big O", "Memory, pointers & data structures", "Python & SQL", "Web: HTML, CSS, JavaScript", "Cybersecurity & final project"],
  },
  {
    icon: "🛡", title: "Cybertechnology roadmap (our main path)",
    steps: ["Computer Basics", "Commands: Windows, Linux, networking", "Digital safety & networks", "Kali lab: defensive tools on your own network", "ML in cybersecurity", "Certificates & cyber career"],
  },
  {
    icon: "🌐", title: "Web developer roadmap",
    steps: ["HTML & CSS", "JavaScript", "React", "Next.js", "Supabase database & login", "GitHub → Netlify deploy (like AirMeet)"],
  },
  {
    icon: "🤖", title: "AI / ML roadmap",
    steps: ["Python basics", "NumPy & Pandas", "scikit-learn models", "Neural networks: TensorFlow/PyTorch", "ML project: phishing detector", "Portfolio & career"],
  },
  {
    icon: "📱", title: "Mobile app roadmap",
    steps: ["JavaScript or Kotlin basics", "React Native or Android Studio", "Screens, navigation, storage", "Connect an API/database", "Test on real phones", "Publish & maintain"],
  },
  {
    icon: "📊", title: "Data roadmap",
    steps: ["Spreadsheets & SQL", "Python + Pandas", "Charts & dashboards", "Statistics basics", "Machine learning intro", "Data analyst portfolio"],
  },
];
