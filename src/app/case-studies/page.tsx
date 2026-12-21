import type { Metadata } from "next";
import { CaseStudyIndex, type IndexItem } from "@/components/case-study/CaseStudyIndex";
import { caseStudies, getProject } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Case studies — Anandhakrishnan T U",
  description:
    "Product design and frontend case studies: problem framing, process, key decisions, edge cases, measurement and outcomes across web and mobile products.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case studies — Anandhakrishnan T U",
    description: "End-to-end product design and engineering case studies, from problem to shipped product.",
    type: "website",
  },
};

const principles = [
  { title: "Problem first", body: "Every case study starts with who is struggling and what success looks like, before any pixels." },
  { title: "Systems, not screens", body: "Foundations, components and states are designed once and reused, so products stay consistent as they grow." },
  { title: "Edge cases included", body: "Empty, error, keyboard, assistive-technology and small-screen states are designed up front, not patched on." },
  { title: "Measured, not guessed", body: "Funnels, hypotheses and tests are written down, and claims are backed by automated checks and real scores." },
  { title: "Built with engineers", body: "I design and ship the code too, so technical constraints shape decisions early and handoff has no gap." },
];

export default function CaseStudiesPage() {
  const items: IndexItem[] = caseStudies.flatMap((c) => {
    const p = getProject(c.slug);
    if (!p) return [];
    return [
      {
        slug: c.slug,
        title: p.title,
        subtitle: p.subtitle || p.note || "",
        kind: c.kind,
        headline: c.headline,
        role: c.meta.role,
        platform: c.meta.platform,
        coverSrc: p.cover.src,
        coverAlt: p.cover.alt,
        stats: c.stats,
        tools: c.tools,
      },
    ];
  });

  return (
    <div className="cs-index">
      <header className="cs-index-hero shell">
        <p className="cs-eyebrow">
          <span className="cs-kind">/ Case studies</span>
        </p>
        <h1>
          From problem to <em>shipped product.</em>
        </h1>
        <p className="cs-index-intro">
          {caseStudies.length} projects, each told end to end: the problem, who it&apos;s for, the constraints, my process, the decisions and trade-offs, edge cases, how it was
          verified and what I&apos;d do next.
        </p>
        <ul className="cs-principles">
          {principles.map((p, i) => (
            <li key={p.title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2>{p.title}</h2>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </header>

      <section className="shell cs-index-list" aria-label="All case studies">
        <CaseStudyIndex items={items} />
      </section>
    </div>
  );
}
