/**
 * Every project, in ring order. Copy follows the house rules in content.ts:
 * every number traces back to the CV, no invented metrics.
 * `illustration` marks images drawn for the site rather than captured.
 */

export const CATEGORIES = ["Client", "Internship", "Hackathon", "Personal", "Company"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Project = {
  slug: string;
  name: string;
  /** What it is in a few words. Page title and image alt text. */
  tagline: string;
  kind: string;
  category: Category;
  role: string;
  year: string;
  award?: string;
  stack?: string[];
  image: string;
  illustration?: boolean;
  /** App icon, shown large beside the title. */
  icon?: string;
  /** Phone screenshots, shown big under the cover. */
  gallery?: { src: string; alt: string }[];
  story: string[];
  points?: string[];
  links?: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "sunny",
    name: "Sunny Side Up",
    tagline: "Rooftop solar calculator for Mauritius",
    kind: "Hackathon build, web app",
    category: "Hackathon",
    role: "Code owner: database, API and the first map",
    year: "2026",
    award: "Winner, Island Innovation Challenge 2026",
    stack: ["Oracle Autonomous Database", "PL/SQL", "Oracle Spatial", "ORDS", "APEX", "OCI Generative AI", "Leaflet"],
    image: "/work/sunny.jpg",
    icon: "/work/sunny/icon.png",
    story: [
      "Pick a house on a satellite map of Mauritius and see what solar panels would do for its electricity bill. It won the Island Innovation Challenge, a student hackathon run by Oracle Academy with Middlesex University Mauritius.",
      "Google's Solar API doesn't cover Mauritius, so this works it out inside an Oracle database instead: which building was clicked, how big its roof is, what size of system fits the household, and the battery the grid operator now requires.",
      "A Middlesex team of four entered and pitched it. I worked with them as code owner: I built the database, the API and the first version of the map.",
    ],
    points: [
      "Loaded 75,025 OpenStreetMap building outlines into Oracle Spatial, so one click finds the roof and measures it.",
      "The sizing, tariff bands and savings all live in PL/SQL, with a source recorded for the figures behind them.",
      "Systems are sized to the household's own use, not to the biggest array the roof could hold, so the payback is one a family would actually see.",
      "Questions in plain English become SQL through Select AI, run in a read-only schema that can't see the base tables.",
      "An assistant answers questions about the national solar scheme and cites the page it used.",
    ],
  },
  {
    slug: "travelio",
    name: "Travelio",
    tagline: "Live bus tracker for Mauritius",
    kind: "Hackathon build, mobile app",
    category: "Hackathon",
    role: "Team lead, the whole backend",
    year: "2026",
    award: "Winner, Life Powered by Tech 2026",
    stack: ["Firebase Realtime Database", "Firebase Auth", "Security rules", "Jest", "Flutter"],
    image: "/work/travelio.jpg",
    icon: "/work/travelio/icon.png",
    story: [
      "A live bus tracker for Mauritius, built in 24 hours and the winner of the Life Powered by Tech hackathon. Riders already on a bus share their position anonymously, and anyone waiting at a stop sees when it will arrive. I led the team of five and built the whole backend.",
      "The hard part is trust: anyone can open the app and claim to be a bus. The database rules only accept a position inside Mauritius, at a speed a bus can actually reach, from the rider who owns that slot. Positions older than two minutes are ignored and anyone can clear them, so a dead phone never leaves a ghost bus on the map.",
      "It covers 282 bus lines and the Metro Express. When nobody on a route is sharing, the app falls back to the timetable and says so.",
    ],
    points: [
      "Firebase Realtime Database with anonymous sign-in: sharing a bus needs no name, number or account.",
      "Every write is validated in the rules: coordinates inside Mauritius, speed under 120 km/h, no unknown fields, and crowding reports at most once every 30 seconds.",
      "Only the latest position is stored, never a trip history. Sharing stops at the end of the route or after 90 minutes.",
      "The optional leaderboard lives in a separate Firebase app, so a rider's points can never be linked back to where they went.",
      "The rules are tested against the Firebase emulators with Jest, under a demo project id that never touches the real database.",
    ],
    gallery: [
      { src: "/work/travelio/home.jpg", alt: "Travelio home screen: nearby stops and their next buses" },
      { src: "/work/travelio/stop.jpg", alt: "A stop, with its next bus and a button to report a bus that passed without stopping" },
      { src: "/work/travelio/onbus.jpg", alt: "I'm on the bus: picking the route before sharing" },
      { src: "/work/travelio/map.jpg", alt: "Map with route 2 drawn from Port Louis to Curepipe" },
      { src: "/work/travelio/plan.jpg", alt: "Journey planner" },
      { src: "/work/travelio/places-beach.jpg", alt: "Places: beaches with their nearest stops" },
    ],
  },
  {
    slug: "fraudlens",
    name: "FraudLens AI",
    tagline: "Scam checker for Mauritius",
    kind: "Hackathon build",
    category: "Hackathon",
    role: "Team lead, backend and Chrome extension",
    year: "2026",
    award: "Winner, Finnovate Hackathon 2026",
    image: "/work/fraudlens.jpg",
    story: [
      "A scam checker for messages, links and emails, built for Mauritius in English, French and Kreol Morisien. I led the team of five over 72 hours and owned the backend and the extension.",
      "The decision I'd defend in any interview: the language model never decides the verdict. A deterministic engine with about 70 signal codes owns the score. The model only reads language, and it has to quote words that are actually in the message, or its output is thrown away. When the model is down, the rules still return a full answer.",
      "With the model switched off it scores 73% recall and 100% precision on 84 test messages.",
    ],
    links: [
      { label: "fraudlens.site", href: "https://fraudlens.site" },
      { label: "Chrome extension", href: "https://chromewebstore.google.com/detail/ijoefckhnkajhegfegkifedkahdiebdj" },
    ],
  },
  {
    slug: "techarena",
    name: "Career Survival Agent",
    tagline: "AI agent for Huawei Tech Arena UK 2026",
    kind: "Hackathon build, AI agent",
    category: "Hackathon",
    role: "Team of two, agent skills and tooling",
    year: "2026",
    award: "5th of 10 finalists, Huawei Tech Arena UK 2026",
    stack: ["Python", "JiuwenSwarm", "MCP", "DeepSeek", "Markdown skills"],
    image: "/work/techarena.jpg",
    illustration: true,
    story: [
      "An AI agent that has to survive a simulated 48-month career: stay healthy, get promoted, don't get fired. Rutvi Patel and I entered Huawei Tech Arena UK 2026 as PHP Security and finished 5th of 10 finalists, with the third-highest score in the expert review.",
      "The agent runs on four skills written in plain Markdown, with no scripts. Each turn it reads the state, decides whether to recover, hold or push, acts, and leaves itself a short note so a lost context doesn't lose the plan.",
      "The hard part was knowing whether a change had helped. The same skills could score 57 one run and 72 the next, so every paid run was logged and most of our clever ideas were dropped.",
    ],
    points: [
      "Final score 77.15: 73.35 in the automated stage and 86.00 from the expert reviewers.",
      "Plays through five MCP tools, on a model and framework fixed by the organisers.",
      "Built the tools around it too: a run analyser, a watchdog for paid runs, and a rule-based bot for comparing plans without paying for a model.",
      "The finding that mattered most: a promotion at the first review, in month 6, decided most runs.",
    ],
    links: [{ label: "Read the skills and run data", href: "https://github.com/kshitij406/php-career-survival" }],
  },
  {
    slug: "bluenet",
    name: "BlueNet: Ocean Watch",
    tagline: "Illegal fishing detection for Mauritius",
    kind: "Hackathon build",
    category: "Hackathon",
    role: "Team lead, backend",
    year: "2026",
    award: "Judge's Choice, Build with Gemma",
    image: "/work/bluenet.jpg",
    story: [
      "Mauritius has 2.3 million square kilometres of sea and three patrol boats. BlueNet helps decide where they go.",
      "Plain code flags the patterns that matter in vessel tracking data: ships going dark in protected zones, two vessels meeting at sea, trawling patterns. Then a Gemma agent investigates each flagged vessel with function calling and writes a ranked case file for the coast guard. I led the team of five and built the backend.",
    ],
  },
  {
    slug: "blackreef",
    name: "Black Reef",
    tagline: "Software studio in Mauritius",
    kind: "Company",
    category: "Company",
    role: "CEO and co-founder",
    year: "2026 to now",
    stack: ["Next.js", "TypeScript", "GSAP", "Vercel"],
    image: "/work/blackreef.jpg",
    story: [
      "After FraudLens won Finnovate, the five of us kept going and started a software studio. Black Reef builds websites, mobile apps and custom software for businesses, at a price agreed before any work starts.",
    ],
    points: [
      "Five co-founders, the same team that built FraudLens. The people on a client's first call are the people who build the product.",
      "Fixed-scope written proposals. The client owns the code, designs, domains and accounts from day one.",
      "Built the company site: Next.js 16, statically prerendered, with one public endpoint for the contact form, validated server-side, rate limited and origin-checked, behind strict security headers.",
    ],
    links: [{ label: "teamblackreef.com", href: "https://www.teamblackreef.com" }],
  },
  {
    slug: "selenya",
    name: "Selenya",
    tagline: "Private, open-source period tracker app",
    kind: "Company product, mobile app",
    category: "Company",
    role: "Lead developer",
    year: "2026 to now",
    stack: ["Flutter", "Dart", "Drift", "Riverpod", "AES-256-GCM"],
    image: "/work/selenya.jpg",
    story: [
      "A period and cycle tracker that keeps what you log on your phone. No account, and no server collecting your data.",
      "It began as a fork of Lunara, an open-source app. I rebuilt it in Flutter for Android and iPhone, and checked the new prediction engine against recorded results from the original so that nobody's dates would shift in the move.",
    ],
    points: [
      "Every record is encrypted with AES-256-GCM, with the key protected by the Android Keystore or the iOS Keychain.",
      "Covers cycles, trying to conceive, pregnancy and perimenopause, and makes a summary to share with a doctor.",
      "Open source under AGPL-3.0, the same licence as the project it was forked from.",
      "Predictions are estimates for information only. It isn't a medical device, and it isn't contraception.",
    ],
    gallery: [
      { src: "/work/selenya/summary.jpg", alt: "Selenya summary screen with the cycle ring and a Log period button" },
      { src: "/work/selenya/calendar.jpg", alt: "Month calendar with logged, expected and possibly fertile days" },
      { src: "/work/selenya/cycles.jpg", alt: "Average cycle length and a history of past cycles" },
      { src: "/work/selenya/dark.jpg", alt: "The summary screen in dark mode" },
      { src: "/work/selenya/privacy.jpg", alt: "Privacy settings, including a PIN lock" },
    ],
    links: [{ label: "Read the source", href: "https://github.com/team-blackreef/selenya" }],
  },
  {
    slug: "smarterp",
    name: "SmartERP Attendance",
    tagline: "Next.js and SQL Server module",
    kind: "Internship, Imatic Technologies",
    category: "Internship",
    role: "Software developer intern",
    year: "2026",
    stack: ["Next.js", "MSSQL", "C# / .NET 8", "Node.js", "IIS", "Stimulsoft"],
    image: "/work/smarterp.jpg",
    story: [
      "I built the attendance module for SmartERP, ITL's ERP product, from the schema up. Next.js on the front, MSSQL stored procedures underneath, deployed under IIS. It's in user acceptance testing now, and ships to ITL's customer companies after that.",
      "The bug I'm proudest of finding: the import ran clean, no errors, no warnings, and about one punch in six was quietly missing. Two doors recording the same employee in the same minute looked identical to the unique index, so it kept one and threw the other away. The fix was one column.",
    ],
    points: [
      "Multi-company from the session down: every login carries a company ID, every route passes it to the procedures, so one deployment serves several companies.",
      "An 8-table schema with one read and one write procedure per table. JSON in, JSON out, errors to an audit table.",
      "Attendance processing runs each employee in their own transaction. A full month, 49 people and 13,487 punches, processes in about 1.5 seconds with no failures.",
      "Signed HttpOnly sessions with a sliding 30-minute timeout, one live session per user, per-IP rate limiting and a nonce-based CSP.",
      "Built the same 9-endpoint API twice, in .NET 8 and in Node.js, so the team could decide on leaving ASP.NET MVC with numbers instead of opinions.",
      "Built the dashboard: daily KPIs, a filterable roster with CSV export, an exceptions panel and a weekly calendar, with unit and integration tests against SQL Server.",
    ],
  },
  {
    slug: "foi",
    name: "FOI Request Tracker",
    tagline: "Freedom of Information app in FastAPI",
    kind: "Personal project",
    category: "Personal",
    role: "Solo, every line by hand",
    year: "2026",
    stack: ["Python", "FastAPI", "SQLite", "Pydantic", "Jinja2", "pytest"],
    image: "/work/foi.jpg",
    story: [
      "UK public bodies have 20 working days to answer a Freedom of Information request. This logs each one, works out the legal deadline and flags the ones running late.",
      "The deadline is the interesting part. A bank holiday in any part of the UK counts, so St Andrew's Day moves a due date in Kent. The date is worked out once and stored, because a legal deadline shouldn't move when the code changes.",
    ],
    points: [
      "Raw SQL, no ORM. SQL stays in one file and HTTP in another.",
      "A status change and its audit entry are saved in one transaction, so the history can't disagree with the request.",
      "Moves that aren't allowed return a 409 with the ones that are.",
      "36 tests, including requests that arrive on a weekend.",
    ],
    links: [{ label: "Read the Python code", href: "https://github.com/kshitij406/foi_request_tracker" }],
  },
  {
    slug: "sultan",
    name: "Sultan Mauritius",
    tagline: "Bilingual online shop in Mauritius",
    kind: "Client work",
    category: "Client",
    role: "Built and launched",
    year: "2026",
    stack: ["Next.js", "Prisma", "Sanity"],
    image: "/work/sultan.jpg",
    story: [
      "A bilingual online shop for a Mauritian drinks brand, built and launched for a paying client.",
      "Sanity sits behind it, so the client edits their own products without calling me.",
    ],
    links: [{ label: "sultanmauritius.com", href: "https://sultanmauritius.com" }],
  },
  {
    slug: "job-apply-kit",
    name: "job-apply-kit",
    tagline: "Claude Code plugin for placement applications",
    kind: "Personal project, open source",
    category: "Personal",
    role: "Solo",
    year: "2026",
    stack: ["Python", "Claude Code", "Playwright"],
    image: "/work/job-apply-kit.jpg",
    illustration: true,
    story: [
      "A Claude Code plugin for students looking for a placement, an internship or a first job. It finds roles, tailors a CV using only facts you've given it, helps with the forms and keeps track of every application.",
      "You choose how much it may do. It starts on research only, where it reads and writes and you apply yourself.",
    ],
    points: [
      "Three tiers: research, assist and autopilot. The tier is a hard ceiling, whatever the other settings say.",
      "On the middle tier it fills in the form, then stops at the review page. You press submit.",
      "It never takes an assessment, a coding test or a video interview for you.",
      "Your details stay in a folder on your own machine, apart from the plugin.",
    ],
    links: [{ label: "Install it from GitHub", href: "https://github.com/kshitij406/job-apply-kit" }],
  },
  {
    slug: "tcp",
    name: "TCP chat server",
    tagline: "Concurrency in Go",
    kind: "Personal project",
    category: "Personal",
    role: "Solo",
    year: "2026",
    stack: ["Go"],
    image: "/work/tcp.jpg",
    illustration: true,
    story: [
      "Raw TCP in Go, one goroutine per client, mutex-guarded shared state, and a clean shutdown across every connection.",
      "I wanted to understand concurrency rather than trust the runtime with it. It deadlocked, raced on a map and misused a WaitGroup, and I fixed each one by tracing it through the synchronisation model instead of adding sleeps until it stopped.",
    ],
    links: [{ label: "Read the Go code", href: "https://github.com/kshitij406/TCP" }],
  },
  {
    slug: "country",
    name: "Country Materials",
    tagline: "Corporate website in Tanzania",
    kind: "Client work",
    category: "Client",
    role: "Built and launched",
    year: "2026",
    stack: ["Next.js", "Sanity"],
    image: "/work/country.jpg",
    story: [
      "Corporate site for a Tanzanian construction materials and recycling company.",
      "It includes an endpoint that keeps the product catalogue in step with the company's ERP, and the legal compliance pages.",
    ],
    links: [{ label: "countrymaterial.com", href: "https://countrymaterial.com" }],
  },
  {
    slug: "fleet",
    name: "Fleet Manager",
    tagline: "Fleet management app in React Native and C#",
    kind: "Internship, CubeStone Consulting",
    category: "Internship",
    role: "Software developer intern",
    year: "2026",
    stack: ["C#", "Dapper", "SAP HANA", "React Native", "Expo"],
    image: "/work/fleet.jpg",
    illustration: true,
    story: [
      "My first codebase with somebody else's money on it. A fleet management system: I worked on the existing C# API, around 40 endpoints with Dapper against SAP HANA, then built the React Native app on top.",
    ],
    points: [
      "Assets, drivers, fuel logs, service schedules, work orders, reports.",
      "Bearer-token login plus a per-employee permission table that decides which tabs and report cards each person sees.",
      "Expo app with dashboard analytics, preventative maintenance scheduling and PDF export.",
    ],
    links: [
      { label: "App code", href: "https://github.com/kshitij406/FleetManagementApp" },
      { label: "API code", href: "https://github.com/kshitij406/FleetManagementApi" },
    ],
  },
  {
    slug: "platformer",
    name: "Platformer",
    tagline: "2D browser game made in Godot",
    kind: "Personal project, game",
    category: "Personal",
    role: "Solo",
    year: "2026",
    stack: ["Godot 4", "WebAssembly"],
    image: "/work/platformer.jpg",
    story: [
      "A small 2D platformer I made in Godot. Coins, enemies, a knight, and a few ways to fall to your death.",
      "Player controller, an enemy, coins, killzones and a game manager tying the run together, exported to WebAssembly so it needs no install. It runs right here in the browser.",
    ],
  },
];

export const project = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
