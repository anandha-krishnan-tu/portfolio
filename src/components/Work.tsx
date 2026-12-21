import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { getCaseStudy } from "@/data/case-studies";
import { ProjectDetails } from "./ProjectDetails";
import { Reveal, SectionLabel } from "./ui/Reveal";

export function Work() {
  return (
    <section id="work" className="section shell work">
      <SectionLabel number="04">SELECTED WORK</SectionLabel>
      <div className="section-heading">
        <Reveal>
          <h2>Turning ideas<br />into real products.</h2>
        </Reveal>
        <p>A selection of client work, studio projects, and interactive concepts.</p>
      </div>

      <div className="project-grid">
        {projects.map(({ cover, featured, href, ...project }) => {
          const hasCase = Boolean(getCaseStudy(project.id));
          const caseHref = `/case-studies/${project.id}`;
          return (
            <article
              key={project.id}
              className={`project-card project-${project.id}${featured ? " project-featured" : ""}`}
              aria-labelledby={`project-title-${project.id}`}
            >
              <div className="project-cover">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  sizes={featured
                    ? "(min-width: 1384px) 708px, (min-width: 1024px) 54vw, 100vw"
                    : "(min-width: 1384px) 644px, (min-width: 768px) 48vw, 100vw"}
                />
                {cover.label && <span className="project-illustration">{cover.label}</span>}
              </div>

              <div className="project-copy">
                <header>
                  <h3 id={`project-title-${project.id}`}>{project.title}</h3>
                  {(project.subtitle || project.note) && (
                    <p className="project-subtitle">{project.subtitle || project.note}</p>
                  )}
                </header>
                <p className="project-description">{project.description}</p>

                <div className="project-actions">
                  <div className="project-button-row">
                    {hasCase && (
                      <Link className="project-link interactive-project" href={caseHref} aria-label={`View case study: ${project.title}`}>
                        View case study <ArrowRight aria-hidden="true" />
                      </Link>
                    )}
                    {href && (
                      <a className={`project-link${hasCase ? " project-link-ghost" : ""} interactive-project`} href={href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`}>
                        Visit project <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <ProjectDetails project={project} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
