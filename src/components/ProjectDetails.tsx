"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import type { Project } from "@/data/content";
import { Tags } from "./ui/Reveal";

type Details = Omit<Project, "cover" | "featured" | "href">;

export function ProjectDetails({ project }: { project: Details }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogId = `project-dialog-${project.id}`;

  function openDetails() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  return (
    <>
      <button
        ref={triggerRef}
        className="project-details-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-label={`Project details for ${project.title}`}
        onClick={openDetails}
      >
        Project details <Plus aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="project-dialog"
        aria-labelledby={`${dialogId}-title`}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header className="project-dialog-header">
          <div>
            <h2 id={`${dialogId}-title`}>{project.title}</h2>
            {(project.subtitle || project.note) && (
              <p className="project-subtitle">{project.subtitle || project.note}</p>
            )}
          </div>
          <button
            type="button"
            className="project-dialog-close"
            aria-label="Close project details"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <div className="project-detail-body">
          <p>{project.description}</p>
          <section>
            <h3>Highlights</h3>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}><Check aria-hidden="true" />{highlight}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Technologies</h3>
            <Tags items={project.tech} />
          </section>
          {project.screenshot && (
            <a className="project-screenshot" href={project.screenshot.src} target="_blank" rel="noreferrer">
              <span className="project-screenshot-image">
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  fill
                  sizes="(min-width: 800px) 670px, 90vw"
                />
              </span>
              <span className="project-screenshot-caption">
                {project.screenshot.caption} <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
