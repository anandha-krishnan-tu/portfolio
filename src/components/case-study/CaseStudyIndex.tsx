"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Tags } from "../ui/Reveal";

export type IndexItem = {
  slug: string;
  title: string;
  subtitle: string;
  kind: string;
  headline: string;
  role: string;
  platform: string;
  coverSrc: string;
  coverAlt: string;
  stats: { value: string; label: string }[];
  tools: string[];
};

export function CaseStudyIndex({ items }: { items: IndexItem[] }) {
  const kinds = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.kind)))], [items]);
  const [kind, setKind] = useState("All");
  const visible = items.filter((i) => kind === "All" || i.kind === kind);

  return (
    <>
      <div className="cs-filters" role="group" aria-label="Filter case studies by type">
        {kinds.map((k) => (
          <button key={k} type="button" className={k === kind ? "active" : ""} aria-pressed={k === kind} onClick={() => setKind(k)}>
            {k}
            <small>{k === "All" ? items.length : items.filter((i) => i.kind === k).length}</small>
          </button>
        ))}
      </div>

      <div className="cs-list">
        {visible.map((item) => {
          const n = items.findIndex((i) => i.slug === item.slug) + 1;
          const href = `/case-studies/${item.slug}`;
          return (
            <article key={item.slug} className={`cs-card project-${item.slug}`} aria-labelledby={`cs-card-${item.slug}`}>
              <Link href={href} className="cs-card-media" tabIndex={-1} aria-hidden="true">
                <Image src={item.coverSrc} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" />
              </Link>
              <div className="cs-card-body">
                <div className="cs-card-top">
                  <span className="cs-num">{String(n).padStart(2, "0")}</span>
                  <span className="cs-kind">{item.kind}</span>
                </div>
                <h2 id={`cs-card-${item.slug}`} className="cs-card-title">
                  <Link href={href}>{item.title}</Link>
                </h2>
                <p className="project-subtitle">{item.subtitle}</p>
                <p className="cs-card-headline">{item.headline}</p>
                <dl className="cs-mini-meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{item.role}</dd>
                  </div>
                  <div>
                    <dt>Platform</dt>
                    <dd>{item.platform}</dd>
                  </div>
                </dl>
                <ul className="cs-card-stats">
                  {item.stats.slice(0, 3).map((s) => (
                    <li key={s.label}>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ul>
                <Tags items={item.tools.slice(0, 5)} />
                <Link className="project-link interactive-project cs-card-cta" href={href} aria-label={`Read the ${item.title} case study`}>
                  Read case study <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
