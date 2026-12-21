import type { CaseStudy } from "./types";

export const flowspace: CaseStudy = {
  slug: "flowspace",
  kind: "Concept",
  headline: "One task model, four ways to see it: a project workspace where views never drift apart.",
  summary:
    "A self-initiated SaaS concept that treats boards, lists, calendars and timelines as lenses on a single data model. Anyone can launch a fictional studio in one click and see every change reflected in progress and reporting.",
  meta: {
    role: "Product Designer & Frontend Engineer",
    team: "Solo, self-initiated",
    platform: "Responsive web, light and dark themes",
    focus: ["Product strategy", "Information architecture", "Interaction design", "Design tokens", "Frontend build", "Test automation"],
  },
  tools: ["Next.js", "React", "TypeScript", "Zustand", "Zod", "dnd-kit", "Vitest", "Playwright"],
  stats: [
    { value: "4", label: "Synchronized views: Kanban, list, calendar, timeline" },
    { value: "1", label: "Shared task model behind every view and report" },
    { value: "0", label: "Sign-ups needed to try the full demo" },
    { value: "2", label: "Themes, light and dark, across desktop and mobile" },
  ],
  problem: {
    statement:
      "Teams look at the same work in different shapes, but most tools make each shape a separate place to maintain. The views drift, the reports lie, and nobody trusts the board.",
    points: [
      "A manager wants a calendar and timeline; a designer wants a Kanban board; an engineer wants a list. Each person updates a different view, so the truth fragments.",
      "Evaluating a project tool usually means creating an account and an empty workspace before seeing any value, which is a high bar for a first visit.",
      "Dense work tools often trade away keyboard access and mobile usability for feature count.",
    ],
  },
  goals: [
    "Make every view an interchangeable lens on one task model, so a change anywhere appears everywhere.",
    "Let a first-time visitor reach a realistic, populated workspace in a single click.",
    "Give power users speed: keyboard status changes and a global command palette.",
    "Derive progress, workload and deadline reporting from the same data, so numbers always agree with the board.",
  ],
  users: [
    {
      name: "Maya",
      role: "Studio project lead",
      goal: "See which projects are at risk and who is overloaded without opening four tools.",
      pains: ["Overdue work hidden in individual lists", "Workload imbalance found too late", "Status reports assembled by hand"],
    },
    {
      name: "Alex",
      role: "Designer on several projects",
      goal: "Know what is due today and move work forward with minimal clicks.",
      pains: ["Context switching between projects", "Too many places to update one task", "Mouse-only drag interactions"],
    },
    {
      name: "The evaluator",
      role: "Hiring manager or prospective user",
      goal: "Judge the product quality in under a minute, without commitment.",
      pains: ["Sign-up walls", "Empty states that show nothing of the product's value"],
    },
  ],
  usersNote: "Proto-personas built from assumptions about common project-tool audiences. They framed design decisions; they are not the result of user interviews.",
  constraints: [
    "Frontend-only demo: no backend, so persistence has to be local, versioned and resettable.",
    "Every interaction needs a keyboard path, including drag-and-drop reordering and status changes.",
    "The demo must feel real without real users, so it ships with a believable seeded studio and projects.",
    "Must hold up from 320px phones to wide desktops with the same data model.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "Pick one idea worth proving",
      body: "Rather than cloning a full project suite, I narrowed the concept to a single promise: views that cannot disagree. Everything else exists to make that promise tangible.",
      outputs: ["Problem statement", "Concept scope", "Success measures"],
    },
    {
      phase: "02 Define",
      title: "Model the work before drawing it",
      body: "I defined the core objects (workspace, project, task, subtask, comment, member) and the single task shape that boards, lists, calendars and timelines would all read from. Navigation follows the objects: Overview, My Work, Inbox, Projects, Calendar, Team, Analytics, Settings.",
      outputs: ["Object model", "Navigation map", "Status and priority vocabulary"],
    },
    {
      phase: "03 Design",
      title: "A calm, scannable visual language",
      body: "Status lives in columns and colour, priority in compact tags (Urgent, High, Medium, Low), and each card carries just enough to decide: ID, title, category, due date and assignee initials. Light and dark themes share one token set.",
      outputs: ["Task card anatomy", "Priority and status system", "Light and dark tokens"],
    },
    {
      phase: "04 Build",
      title: "One store, many selectors",
      body: "Views are projections of a typed store. Reordering, status changes, subtasks and comments all write to the same task record, and analytics read from it, which is what makes the synchronization real instead of staged.",
      outputs: ["Typed store with schemas", "Drag and keyboard interactions", "Command palette", "CSV export"],
    },
    {
      phase: "05 Verify",
      title: "Automated checks on the promises that matter",
      body: "Unit tests cover the data logic; browser tests exercise the main flows end to end. Versioned storage and a demo reset were added after thinking through what happens when the data shape changes.",
      outputs: ["Vitest suite", "Playwright flows", "Reset and versioning behaviour"],
    },
  ],
  decisions: [
    {
      title: "One task model behind every view",
      context: "Most tools let each view carry its own quirks, which is how they drift apart.",
      decision: "Board, list, calendar and timeline all render from the same task records. There is no per-view copy of any field.",
      rationale: "It makes the product's central claim provable: move a card on the board and the calendar, timeline and progress figures change with it.",
      tradeoff: "Views cannot hold view-specific data without extending the shared schema, which keeps the model honest but takes discipline.",
    },
    {
      title: "Launch a fictional studio, skip the sign-up",
      context: "The first screen of a work tool is usually an empty state or an account form.",
      decision: "A single 'Launch demo' action opens a seeded studio, Northstar Studio, with projects such as Atlas Commerce, Orbit Mobile and Nova Design System.",
      rationale: "A populated workspace shows the value of the product immediately, and removes the commitment barrier for anyone evaluating it.",
      tradeoff: "No real collaboration or accounts, which is stated openly in the FAQ so the demo never over-promises.",
    },
    {
      title: "Drag and drop, with a keyboard-equivalent for every move",
      context: "Drag-and-drop is the signature Kanban interaction and also the most common accessibility gap.",
      decision: "Task ordering supports drag, and status can also be changed from the keyboard.",
      rationale: "Anything a pointer can do should be possible without one, and keyboard paths are also faster for power users.",
      tradeoff: "More states to design and test than a pointer-only board.",
    },
    {
      title: "A global command palette",
      context: "As projects and views multiply, navigating by clicking through menus becomes the bottleneck.",
      decision: "One shortcut opens a palette for jumping to projects and acting on work.",
      rationale: "It scales with the amount of data and gives experienced users a fast path while keeping the interface uncluttered for newcomers.",
      tradeoff: "Discoverability depends on a visible hint, so it has to be surfaced in the UI.",
    },
    {
      title: "Versioned storage with a visible reset",
      context: "A demo that stores state in the browser can break when its data shape changes, leaving returning visitors with a corrupted workspace.",
      decision: "Persisted data is versioned, and Workspace Settings includes a demo reset.",
      rationale: "Returning visitors never land on a broken state, and anyone can get back to a clean workspace in one action.",
      tradeoff: "A migration or reset path to maintain whenever the schema changes.",
    },
  ],
  flow: {
    title: "First-use journey and where it could fail",
    intro: "The demo is designed around one path: understand the idea, launch the workspace, make a change, and see it propagate.",
    steps: [
      { label: "Land", detail: "Hero states the promise: less chaos, more clarity.", risk: "Visitor cannot tell what is different", response: "Embedded dashboard mockup and view preview show the product before any click" },
      { label: "Launch demo", detail: "One button opens a populated workspace.", risk: "Sign-up friction", response: "No account; fictional studio with real-looking data" },
      { label: "Make a change", detail: "Move a task, change status, add a subtask.", risk: "Interaction is unclear or pointer-only", response: "Drag plus keyboard status change; command palette for fast actions" },
      { label: "See it propagate", detail: "Switch views and open Analytics.", risk: "Views feel disconnected", response: "Single data model; progress and workload update from the same records" },
      { label: "Take it with you", detail: "Export a CSV of current workspace data.", risk: "Export does not match what is on screen", response: "Export is generated from the live workspace state" },
    ],
  },
  edgeCases: [
    { scenario: "A returning visitor opens the demo after the data shape has changed", handling: "Storage is versioned, and Workspace Settings offers a demo reset to restore a clean studio." },
    { scenario: "A user cannot or prefers not to drag", handling: "Status changes are available from the keyboard; the same actions can also be triggered from the command palette." },
    { scenario: "The same task is visible in several views at once", handling: "All views read one record, so an edit is reflected everywhere without refresh or reconciliation." },
    { scenario: "Reports need to match what the team sees", handling: "Progress, deadlines and workload are computed from live task data, and CSV export uses the current workspace." },
    { scenario: "Small screens and either theme", handling: "Mobile navigation, responsive layouts and a shared token set for light and dark." },
  ],
  system: {
    title: "A small, consistent UI vocabulary",
    body: "Because the same task appears in several places, its anatomy had to be identical everywhere.",
    items: [
      "Task card: ID, title, priority tag, category tag, due date, assignee initials",
      "Priority scale: Urgent, High, Medium, Low, each with a distinct colour and label",
      "Status columns: To do, In progress, In review, Completed",
      "Project progress: count of done tasks, percentage and an on-track label",
      "Shared light and dark token set for surfaces, text and accents",
    ],
  },
  handoff: [
    "Typed task, project and member schemas that act as the contract between design and code.",
    "Selectors derive every view and report from the store, so design changes never require data changes.",
    "Interaction states (hover, focus, dragging, empty) specified alongside the components.",
    "A skip-to-content link, semantic landmarks and focus-visible styles across the app shell.",
  ],
  validation: {
    body: "Quality checks were automated so the core promise cannot regress silently.",
    items: [
      "Vitest unit tests for the data and selector logic",
      "Playwright end-to-end tests for the main workspace flows",
      "Manual checks of light and dark themes and mobile navigation",
    ],
  },
  measurement: {
    note: "This is a portfolio concept with no live traffic. These are the metrics I would instrument and the experiments I would run if it shipped.",
    metrics: [
      { name: "Demo activation", definition: "Share of landing visitors who launch the demo." },
      { name: "Time to first meaningful action", definition: "Seconds from launching the demo to moving or editing a task." },
      { name: "Multi-view adoption", definition: "Share of sessions that switch to a second view, evidence that the shared model is understood." },
      { name: "Keyboard completion rate", definition: "Share of status changes made without dragging." },
    ],
    experiments: [
      { hypothesis: "'Launch demo' reads as lower commitment than 'Explore the demo'.", change: "A/B test the primary hero CTA label.", metric: "Demo activation" },
      { hypothesis: "Opening on Board makes the synchronization story clearer than opening on Overview.", change: "A/B test the default landing view after launch.", metric: "Multi-view adoption" },
      { hypothesis: "A visible command palette hint increases use.", change: "Show a persistent shortcut hint in the header versus no hint.", metric: "Palette opens per session" },
    ],
  },
  outcomes: [
    "Delivered a complete, no-sign-up demo where four views, progress and reporting all stay in sync from a single data model.",
    "Shipped keyboard-accessible status changes, subtasks, comments, a command palette and CSV export based on live workspace data.",
    "Added light and dark themes, mobile navigation and versioned browser storage with a demo reset.",
    "Backed the build with unit and end-to-end test suites.",
  ],
  reflection: {
    learned: [
      "Deciding the data model first made every design question easier: if a view needed something the model lacked, the model changed once, not four times.",
      "A believable seeded dataset does more for a demo than any amount of marketing copy.",
      "Designing the keyboard path at the same time as the pointer path is far cheaper than retrofitting it.",
    ],
    next: [
      "Real-time collaboration and presence on the shared model.",
      "Saved filters and custom views as named lenses.",
      "Instrumentation to run the experiments above against real usage.",
    ],
  },
  gallery: [
    { src: "/projects/flowspace-workspace.webp", alt: "FLOWSPACE workspace dashboard with project progress, upcoming tasks and activity", caption: "Workspace dashboard: progress, upcoming work and activity from one data model" },
    { src: "/projects/flowspace.webp", alt: "FLOWSPACE workspace overview presented in desktop and mobile layouts", caption: "The same workspace on desktop and mobile" },
  ],
};
