import { playbook } from "../data/playbook.ts";
import { skills } from "../data/skills.ts";

export type SearchIndexItem = {
  kind: "skill" | "playbook";
  slug: string;
  pathSlug: string;
  href: string;
  label: string;
  sourceLabel?: string;
  description?: string;
};

/** Served as a static file so pages do not each embed the full index. */
export const buildSearchIndex = (): SearchIndexItem[] => [
  ...skills.map((skill) => ({
    kind: "skill" as const,
    slug: skill.slug,
    pathSlug: skill.pathSlug,
    href: `/skills/${skill.pathSlug}`,
    label: skill.label,
    sourceLabel: skill.sourceLabel,
    description: skill.description,
  })),
  ...playbook.map((entry) => ({
    kind: "playbook" as const,
    slug: entry.slug,
    pathSlug: entry.slug,
    href: `/playbook/${entry.slug}`,
    label: entry.title,
    sourceLabel: "Playbook",
    description: entry.description,
  })),
];
