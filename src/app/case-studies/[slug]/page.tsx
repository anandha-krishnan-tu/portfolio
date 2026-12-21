import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { caseStudies, getAdjacent, getCaseWithProject } from "@/data/case-studies";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const found = getCaseWithProject(slug);
  if (!found) return {};
  const { study, project } = found;
  const title = `${project.title} case study — Anandhakrishnan T U`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: { title, description: study.summary, type: "article", images: [{ url: project.cover.src, alt: project.cover.alt }] },
    twitter: { card: "summary_large_image", title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const found = getCaseWithProject(slug);
  if (!found) notFound();
  const { study, project } = found;
  const { prev, next } = getAdjacent(slug);
  const pager = (c: typeof prev) => ({ slug: c.slug, title: getCaseWithProject(c.slug)?.project.title ?? c.slug, headline: c.headline });

  return (
    <CaseStudyView
      study={study}
      project={{
        id: project.id,
        title: project.title,
        subtitle: project.subtitle,
        note: project.note,
        href: project.href,
        coverSrc: project.cover.src,
        coverAlt: project.cover.alt,
        coverLabel: project.cover.label,
      }}
      prev={pager(prev)}
      next={pager(next)}
    />
  );
}
