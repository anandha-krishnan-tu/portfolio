import { projects } from "@/data/content";
import { afterhours } from "./afterhours";
import { codemure } from "./codemure";
import { flowspace } from "./flowspace";
import { forma } from "./forma";
import { healthcare } from "./healthcare";
import { ntrl } from "./ntrl";
import { volt } from "./volt";
import type { CaseStudy } from "./types";

export type { CaseStudy, CaseKind } from "./types";

/** Display order on the case studies page. Real, shipped work first, then concepts. */
export const caseStudies: CaseStudy[] = [ntrl, healthcare, flowspace, afterhours, volt, forma, codemure];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((p) => p.id === slug);
}

/** Case study joined with its project card data (cover, title, live link). */
export function getCaseWithProject(slug: string) {
  const study = getCaseStudy(slug);
  const project = getProject(slug);
  if (!study || !project) return undefined;
  return { study, project };
}

export function getAdjacent(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return {
    prev: i > 0 ? caseStudies[i - 1] : caseStudies[caseStudies.length - 1],
    next: i < caseStudies.length - 1 ? caseStudies[i + 1] : caseStudies[0],
  };
}
