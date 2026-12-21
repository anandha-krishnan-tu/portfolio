import type { CaseStudy } from "./types";

// ADD (only what your NDA allows): anonymised numbers such as time saved per task, number of workflows
// improved, adoption, or the specific feature the client recognised. Keep client names and data out.

export const healthcare: CaseStudy = {
  slug: "healthcare",
  kind: "Client work",
  headline: "Modernizing a 15-year-old enterprise healthcare platform for the people who depend on it every day.",
  summary:
    "At UST I worked as a frontend designer and developer on the modernization of a long-lived enterprise healthcare metadata platform for a confidential US client, improving its interface and workflows.",
  meta: {
    role: "Frontend Designer & Developer",
    team: "Cross-functional agile team at UST",
    platform: "Enterprise web application",
    focus: ["Enterprise UX", "Workflow design", "Frontend development", "Design collaboration", "Agile delivery"],
  },
  tools: ["React", "TypeScript", "Figma", "Bitbucket", "Azure DevOps"],
  stats: [
    { value: "15 yrs", label: "Age of the platform being modernized" },
    { value: "Client", label: "Recognition for features that reduced effort and improved workflows" },
    { value: "Agile", label: "Delivery through Azure DevOps boards and Bitbucket" },
  ],
  problem: {
    statement:
      "A platform that has been in daily use for fifteen years carries a lot of accumulated knowledge, and a lot of accumulated friction. Modernizing it means improving the experience without breaking the habits and trust of experts who rely on it.",
    points: [
      "Enterprise metadata workflows are dense, repetitive and high-stakes, so small inefficiencies multiply across many users and sessions.",
      "Users are specialists with established muscle memory; change has to feel like relief, not disruption.",
      "The interface and the underlying workflows both needed attention, not just a visual refresh.",
    ],
  },
  goals: [
    "Modernize the interface supporting the platform's metadata workflows.",
    "Reduce effort in the tasks people repeat most.",
    "Improve workflows through features that make the work faster and clearer.",
    "Deliver steadily inside an agile team, in a form the client could adopt.",
  ],
  constraints: [
    "Confidential client and data: no screenshots or identifying details can be shared publicly.",
    "A mature product with existing users, so changes had to respect established workflows.",
    "Delivery inside an enterprise toolchain: Azure DevOps for work tracking and Bitbucket for code.",
    "Designer and developer responsibilities held by the same person.",
  ],
  process: [
    {
      phase: "01 Understand",
      title: "Learn the workflows before touching the interface",
      body: "Working inside a team with product and engineering partners, I focused first on understanding how the platform's metadata workflows are actually performed and where effort accumulates.",
      outputs: ["Workflow understanding", "Pain points to address"],
    },
    {
      phase: "02 Design",
      title: "Design in Figma, close to the code",
      body: "I designed interface improvements in Figma and kept them close to what could be built in React, so proposals were realistic and could be discussed with engineers and product partners early.",
      outputs: ["Figma designs for modernized interfaces and workflow improvements"],
    },
    {
      phase: "03 Build",
      title: "Implement in React and TypeScript",
      body: "The same person who designed each improvement built it, which kept design intent intact and surfaced technical constraints early.",
      outputs: ["React and TypeScript implementation", "Reviewed code in Bitbucket"],
    },
    {
      phase: "04 Deliver",
      title: "Ship through the team's agile process",
      body: "Work was planned, tracked and delivered through Azure DevOps, in collaboration with product and engineering counterparts.",
      outputs: ["Incremental releases", "Client-facing feature improvements"],
    },
  ],
  decisions: [
    {
      title: "Improve workflows, not just visuals",
      context: "A modern look on top of the same slow tasks wouldn't help the people using it.",
      decision: "Prioritize features and interface changes that reduce the effort of repeated metadata tasks.",
      rationale: "Effort saved is felt every day by expert users, which is what earns trust in a modernization.",
      tradeoff: "Less visible 'redesign' impact, more durable value.",
    },
    {
      title: "Design and build in one loop",
      context: "Enterprise teams often lose design intent between design, review and implementation.",
      decision: "Design the change in Figma and implement it myself in React and TypeScript.",
      rationale: "It shortens feedback loops and keeps proposals grounded in what the codebase can support.",
      tradeoff: "Requires disciplined self-review, supported by code review and the team's process.",
    },
  ],
  handoff: [
    "Figma used for design, with implementation in React and TypeScript.",
    "Source control and code review in Bitbucket; planning and tracking in Azure DevOps.",
    "Close collaboration with product management and engineering counterparts as part of an agile team.",
  ],
  outcomes: [
    "Modernized the interface supporting the platform's metadata workflows.",
    "Earned client recognition for introducing features that reduced effort and improved workflows.",
  ],
  reflection: {
    learned: [
      "In enterprise software, saving a few seconds on a task repeated thousands of times is worth more than any amount of visual polish.",
      "Modernizing something old is mostly about respecting what already works.",
      "Being both designer and developer makes it much easier to propose changes that actually ship.",
    ],
    next: [
      "Measure task time and error rates before and after each workflow change.",
      "Build a documented component library to keep new work consistent as the platform evolves.",
    ],
  },
  gallery: [
    { src: "/projects/healthcare.webp", alt: "Conceptual healthcare dashboard with abstract charts and data tables on an indigo and teal background", caption: "Concept illustration only. No confidential client screens are shown." },
  ],
  confidentialityNote:
    "This work was done for a confidential US healthcare client. The images, names and numbers on this page are deliberately general. I'm happy to talk through the details in an interview within what my agreement allows.",
};
