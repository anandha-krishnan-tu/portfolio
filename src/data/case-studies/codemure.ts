import type { CaseStudy } from "./types";

// ADD (optional): enquiries received, tool usage, or launch dates once you have real figures.

export const codemure: CaseStudy = {
  slug: "codemure",
  kind: "Studio",
  headline: "A studio website with two jobs: explore the tools, or start a project.",
  summary:
    "I founded Codemure, a digital product and development studio, and designed and launched its website to present services, share developer tools such as TypeForge, and give prospective clients a direct way to start a project.",
  meta: {
    role: "Founder, Full Stack Developer & UI/UX Designer",
    team: "Founder-led",
    platform: "Responsive website",
    focus: ["Positioning", "Information architecture", "Brand mark", "Homepage design", "Frontend build"],
  },
  tools: ["Next.js", "React", "TypeScript", "Figma", "Git"],
  stats: [
    { value: "2", label: "Primary actions on the homepage: explore tools, start a project" },
    { value: "1", label: "Home for tools, starting with TypeForge (JSON to TypeScript types)" },
    { value: "Sep 2026", label: "Studio founded and website launched" },
  ],
  problem: {
    statement:
      "A new studio has no portfolio of clients to lean on. The website has to explain what it does, prove capability quickly, and make the next step obvious.",
    points: [
      "Visitors arrive with different intents: some want to evaluate the studio, some want a free tool, some want to hire.",
      "A services site that tries to say everything usually leads to no action at all.",
      "Credibility has to be earned through useful, working things, not just claims.",
    ],
  },
  goals: [
    "Communicate what the studio builds (web, mobile and AI products) in seconds.",
    "Reduce the homepage to the two actions that matter most.",
    "Use practical tools as proof of craft and a reason to visit.",
    "Make starting a project low-friction.",
  ],
  constraints: [
    "A founder-led build: design, development and content all owned by one person.",
    "A brand-new identity with no existing assets, so the mark and palette had to be created from scratch.",
    "Needs to serve both business clients and students with different expectations.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "Choose the two actions",
      body: "I listed everything the site could do and cut it to the two outcomes that matter: explore the tools and start a project. The rest supports those paths.",
      outputs: ["Positioning statement", "Primary and secondary actions"],
    },
    {
      phase: "02 Design",
      title: "A blue and violet studio mark and a focused homepage",
      body: "The homepage leads with a clear statement of what the studio builds and two prominent actions, with services and process supporting underneath.",
      outputs: ["Studio mark and palette", "Homepage layout", "Services and process sections"],
    },
    {
      phase: "03 Build",
      title: "Next.js, with room to grow",
      body: "Built with Next.js, React and TypeScript so tools like TypeForge can live alongside the marketing pages as the studio adds more.",
      outputs: ["Studio website", "Tools home with TypeForge", "Project enquiry path"],
    },
  ],
  decisions: [
    {
      title: "Two calls to action, not five",
      context: "Visitors arrive with different intents, and every extra option lowers the chance of any single one being taken.",
      decision: "The homepage is designed around 'Explore tools' and 'Start a project'.",
      rationale: "It matches the two intents that matter commercially: building credibility through tools and generating enquiries.",
      tradeoff: "Secondary content (such as student programs) sits deeper in the site.",
    },
    {
      title: "Ship real tools, not just a services page",
      context: "A new studio has no case studies of its own to point to.",
      decision: "Create a home for practical developer tools, beginning with TypeForge, which converts JSON into TypeScript types.",
      rationale: "A working tool demonstrates engineering quality better than a paragraph claiming it, and it gives people a reason to return.",
      tradeoff: "Tools need ongoing maintenance and a place in the information architecture.",
    },
  ],
  handoff: [
    "Designed in Figma and implemented directly in Next.js.",
    "Version-controlled in Git, structured so new tools can be added as separate routes.",
  ],
  outcomes: [
    "Designed and launched the Codemure studio website around its services, development process and project enquiries.",
    "Created a home for tools such as TypeForge.",
    "Established a clear homepage with two primary actions: exploring tools and starting a project.",
  ],
  reflection: {
    learned: [
      "For a new brand, saying less is a design strategy: the hardest part was deciding what to leave off the homepage.",
      "Useful tools do double duty as marketing and as proof of craft.",
    ],
    next: [
      "Instrument both primary actions to learn which converts better.",
      "Add case studies for client work as engagements complete.",
      "Expand the tools library based on what developers actually use.",
    ],
  },
  gallery: [
    { src: "/projects/codemure.webp", alt: "Codemure homepage with its blue and violet studio mark and links to explore tools or start a project", caption: "Homepage with the two primary actions" },
  ],
};
