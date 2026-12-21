"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, ShieldCheck } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies/types";
import { Tags } from "../ui/Reveal";

export type ViewProject = {
  id: string;
  title: string;
  subtitle?: string;
  note?: string;
  href?: string;
  coverSrc: string;
  coverAlt: string;
  coverLabel?: string;
};

export type PagerItem = { slug: string; title: string; headline: string };

export function CaseStudyView({ study, project, prev, next }: { study: CaseStudy; project: ViewProject; prev: PagerItem; next: PagerItem }) {
  const toc = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "goals", label: "Goals" },
    study.users && { id: "users", label: "Users" },
    { id: "constraints", label: "Constraints" },
    { id: "process", label: "Process" },
    study.decisions && { id: "decisions", label: "Key decisions" },
    study.flow && { id: "journey", label: "Journey" },
    study.gallery && { id: "screens", label: "Screens" },
    study.edgeCases && { id: "edge-cases", label: "Edge cases" },
    study.system && { id: "system", label: "System" },
    { id: "handoff", label: "Build & handoff" },
    study.measurement && { id: "measurement", label: "Measurement" },
    { id: "outcomes", label: "Outcomes" },
    { id: "reflection", label: "Reflection" },
  ].filter(Boolean) as { id: string; label: string }[];

  const [active, setActive] = useState("overview");
  const bar = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65%" },
    );
    toc.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      obs.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [study.slug]);

  // Keep the active chip visible in the horizontal mobile table of contents.
  useEffect(() => {
    const el = tocRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const rail = tocRef.current;
    if (el && rail && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  const num = (id: string) => String(toc.findIndex((t) => t.id === id) + 1).padStart(2, "0");
  const subtitle = project.subtitle || project.note;

  return (
    <div className={`cs-page project-${study.slug}`}>
      <div className="cs-progress" aria-hidden="true">
        <div ref={bar} />
      </div>

      <header id="overview" className="cs-hero shell">
        <Link href="/case-studies" className="cs-back">
          <ArrowLeft size={15} aria-hidden="true" /> All case studies
        </Link>
        <div className="cs-hero-grid">
          <div>
            <p className="cs-eyebrow">
              <span className="cs-kind">{study.kind}</span>
              {subtitle && <span>{subtitle}</span>}
            </p>
            <h1>{project.title}</h1>
            <p className="cs-headline">{study.headline}</p>
            <p className="cs-summary">{study.summary}</p>
            <div className="cs-hero-actions">
              {project.href && (
                <a className="project-link interactive-project" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`}>
                  {study.kind === "Shipped product" || study.kind === "Studio" ? "Visit live site" : "Try the live demo"} <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              <a className="project-link project-link-ghost" href="#problem">
                Read the story <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <dl className="cs-meta">
            <div>
              <dt>Role</dt>
              <dd>{study.meta.role}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{study.meta.team}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{study.meta.platform}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>
                <Tags items={study.meta.focus} />
              </dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>
                <Tags items={study.tools} />
              </dd>
            </div>
          </dl>
        </div>

        <figure className="cs-cover">
          <div className="cs-cover-frame">
            <Image src={project.coverSrc} alt={project.coverAlt} fill priority sizes="(min-width: 1384px) 1260px, 94vw" />
            {project.coverLabel && <span className="project-illustration">{project.coverLabel}</span>}
          </div>
        </figure>

        {study.confidentialityNote && (
          <aside className="cs-callout" role="note">
            <ShieldCheck aria-hidden="true" />
            <p>{study.confidentialityNote}</p>
          </aside>
        )}

        {study.stats.length > 0 && (
          <ul className="cs-stats">
            {study.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="cs-layout shell">
        <nav ref={tocRef} className="cs-toc" aria-label="On this page">
          <p>On this page</p>
          {toc.map((t) => (
            <a key={t.id} data-id={t.id} href={`#${t.id}`} className={active === t.id ? "active" : ""} aria-current={active === t.id ? "location" : undefined}>
              {t.label}
            </a>
          ))}
        </nav>

        <div className="cs-content">
          <section id="problem" className="cs-section">
            <SectionHead n={num("problem")} label="The problem" />
            <p className="cs-lede">{study.problem.statement}</p>
            <ul className="cs-bullets">
              {study.problem.points.map((p) => (
                <li key={p}>
                  <Check aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </section>

          <section id="goals" className="cs-section">
            <SectionHead n={num("goals")} label="Goals" />
            <ol className="cs-goals">
              {study.goals.map((g, i) => (
                <li key={g}>
                  <span>{i + 1}</span>
                  {g}
                </li>
              ))}
            </ol>
          </section>

          {study.users && (
            <section id="users" className="cs-section">
              <SectionHead n={num("users")} label="Who it&apos;s for" />
              <div className="cs-cards cs-cards-3">
                {study.users.map((u) => (
                  <article key={u.name} className="cs-card-plain">
                    <h3>{u.name}</h3>
                    <p className="cs-role">{u.role}</p>
                    <p>
                      <b>Goal.</b> {u.goal}
                    </p>
                    <ul>
                      {u.pains.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              {study.usersNote && <p className="cs-note">{study.usersNote}</p>}
            </section>
          )}

          <section id="constraints" className="cs-section">
            <SectionHead n={num("constraints")} label="Constraints" />
            <ul className="cs-bullets">
              {study.constraints.map((c) => (
                <li key={c}>
                  <Check aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section id="process" className="cs-section">
            <SectionHead n={num("process")} label="Process" />
            <ol className="cs-process">
              {study.process.map((p) => (
                <li key={p.phase}>
                  <span className="cs-phase">{p.phase}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                    <Tags items={p.outputs} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {study.decisions && (
            <section id="decisions" className="cs-section">
              <SectionHead n={num("decisions")} label="Key design decisions" />
              <div className="cs-decisions">
                {study.decisions.map((d, i) => (
                  <article key={d.title} className="cs-decision">
                    <h3>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {d.title}
                    </h3>
                    <dl>
                      <div>
                        <dt>Context</dt>
                        <dd>{d.context}</dd>
                      </div>
                      <div>
                        <dt>Decision</dt>
                        <dd>{d.decision}</dd>
                      </div>
                      <div>
                        <dt>Why</dt>
                        <dd>{d.rationale}</dd>
                      </div>
                      <div>
                        <dt>Trade-off</dt>
                        <dd>{d.tradeoff}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>
          )}

          {study.flow && (
            <section id="journey" className="cs-section">
              <SectionHead n={num("journey")} label={study.flow.title} />
              <p className="cs-lede cs-lede-sm">{study.flow.intro}</p>
              <ol className="cs-flow">
                <li className="cs-flow-head" aria-hidden="true">
                  <span>Stage</span>
                  <span>Where people hesitate</span>
                  <span>Design response</span>
                </li>
                {study.flow.steps.map((s, i) => (
                  <li key={s.label}>
                    <div className="cs-flow-stage">
                      <span>{i + 1}</span>
                      <div>
                        <strong>{s.label}</strong>
                        <small>{s.detail}</small>
                      </div>
                    </div>
                    <div className="cs-flow-risk">
                      <em>Risk</em>
                      {s.risk}
                    </div>
                    <div className="cs-flow-response">
                      <em>Response</em>
                      {s.response}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {study.gallery && (
            <section id="screens" className="cs-section">
              <SectionHead n={num("screens")} label="Selected screens" />
              <div className="cs-gallery">
                {study.gallery.map((g) => (
                  <figure key={g.src}>
                    <a href={g.src} target="_blank" rel="noreferrer" className="cs-shot" aria-label={`Open full size: ${g.caption}`}>
                      <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1100px) 760px, 94vw" />
                    </a>
                    <figcaption>{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {study.edgeCases && (
            <section id="edge-cases" className="cs-section">
              <SectionHead n={num("edge-cases")} label="Edge cases considered" />
              <div className="cs-cards cs-cards-2">
                {study.edgeCases.map((e) => (
                  <article key={e.scenario} className="cs-card-plain">
                    <h3>{e.scenario}</h3>
                    <p>{e.handling}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {study.system && (
            <section id="system" className="cs-section">
              <SectionHead n={num("system")} label={study.system.title} />
              <p className="cs-lede cs-lede-sm">{study.system.body}</p>
              <ul className="cs-bullets">
                {study.system.items.map((s) => (
                  <li key={s}>
                    <Check aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="handoff" className="cs-section">
            <SectionHead n={num("handoff")} label="Build, handoff & quality" />
            <ul className="cs-bullets">
              {study.handoff.map((h) => (
                <li key={h}>
                  <Check aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            {study.validation && (
              <div className="cs-validation">
                <h3>How it was verified</h3>
                <p>{study.validation.body}</p>
                <Tags items={study.validation.items} />
              </div>
            )}
          </section>

          {study.measurement && (
            <section id="measurement" className="cs-section">
              <SectionHead n={num("measurement")} label="Measuring success" />
              <p className="cs-note cs-note-top">{study.measurement.note}</p>
              <div className="cs-cards cs-cards-2">
                {study.measurement.metrics.map((m) => (
                  <article key={m.name} className="cs-card-plain">
                    <h3>{m.name}</h3>
                    <p>{m.definition}</p>
                  </article>
                ))}
              </div>
              <h3 className="cs-sub">Experiments I would run</h3>
              <div className="cs-table" role="table" aria-label="Planned experiments">
                <div className="cs-row cs-row-head" role="row">
                  <span role="columnheader">Hypothesis</span>
                  <span role="columnheader">Change</span>
                  <span role="columnheader">Primary metric</span>
                </div>
                {study.measurement.experiments.map((x) => (
                  <div className="cs-row" role="row" key={x.hypothesis}>
                    <span role="cell" data-label="Hypothesis">{x.hypothesis}</span>
                    <span role="cell" data-label="Change">{x.change}</span>
                    <span role="cell" data-label="Primary metric">{x.metric}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="outcomes" className="cs-section">
            <SectionHead n={num("outcomes")} label="Outcomes" />
            <ul className="cs-outcomes">
              {study.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>

          <section id="reflection" className="cs-section">
            <SectionHead n={num("reflection")} label="Reflection" />
            <div className="cs-cards cs-cards-2">
              <article className="cs-card-plain">
                <h3>What I learned</h3>
                <ul>
                  {study.reflection.learned.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </article>
              <article className="cs-card-plain">
                <h3>What I&apos;d do next</h3>
                <ul>
                  {study.reflection.next.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        </div>
      </div>

      <section className="cs-closing shell" aria-label="Next steps">
        <div className="cs-cta">
          <div>
            <p className="cs-eyebrow">
              <span className="cs-kind">Let&apos;s talk</span>
            </p>
            <h2>Want the details behind this work?</h2>
            <p>I&apos;m happy to walk through the decisions, the trade-offs and the parts that didn&apos;t go to plan.</p>
          </div>
          <div className="cs-hero-actions">
            <a className="project-link interactive-project" href="mailto:anandhakrishnan.tu.official@gmail.com">
              <Mail aria-hidden="true" /> Get in touch
            </a>
            <a className="project-link project-link-ghost" href="/resume.pdf" target="_blank" rel="noreferrer">
              Download resume <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="cs-pager" aria-label="More case studies">
          <Link href={`/case-studies/${prev.slug}`} className="interactive-project">
            <small>
              <ArrowLeft size={14} aria-hidden="true" /> Previous
            </small>
            <strong>{prev.title}</strong>
            <span>{prev.headline}</span>
          </Link>
          <Link href={`/case-studies/${next.slug}`} className="cs-pager-next interactive-project">
            <small>
              Next <ArrowRight size={14} aria-hidden="true" />
            </small>
            <strong>{next.title}</strong>
            <span>{next.headline}</span>
          </Link>
        </nav>
      </section>
    </div>
  );
}

function SectionHead({ n, label }: { n: string; label: string }) {
  return (
    <div className="cs-section-head">
      <span>{n}</span>
      <h2>{label}</h2>
    </div>
  );
}
