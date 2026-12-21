export type CaseKind = "Concept" | "Client work" | "Shipped product" | "Studio";

export type CaseStudy = {
  /** Must match `id` in `projects` (src/data/content.ts). */
  slug: string;
  kind: CaseKind;
  /** Outcome-led headline shown as the page title. */
  headline: string;
  /** Two-sentence summary used on cards and in meta descriptions. */
  summary: string;
  meta: {
    role: string;
    team: string;
    platform: string;
    focus: string[];
  };
  tools: string[];
  /** Only verifiable numbers. Leave empty rather than guessing. */
  stats: { value: string; label: string }[];
  problem: { statement: string; points: string[] };
  goals: string[];
  users?: { name: string; role: string; goal: string; pains: string[] }[];
  usersNote?: string;
  constraints: string[];
  process: { phase: string; title: string; body: string; outputs: string[] }[];
  decisions?: { title: string; context: string; decision: string; rationale: string; tradeoff: string }[];
  flow?: {
    title: string;
    intro: string;
    steps: { label: string; detail: string; risk: string; response: string }[];
  };
  edgeCases?: { scenario: string; handling: string }[];
  system?: { title: string; body: string; items: string[] };
  handoff: string[];
  validation?: { body: string; items: string[] };
  measurement?: {
    note: string;
    metrics: { name: string; definition: string }[];
    experiments: { hypothesis: string; change: string; metric: string }[];
  };
  outcomes: string[];
  reflection: { learned: string[]; next: string[] };
  gallery?: { src: string; alt: string; caption: string }[];
  confidentialityNote?: string;
};
