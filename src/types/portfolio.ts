import type React from "react";

export const NAV_ITEMS = ["Home", "About", "Projects", "Contacts"] as const;
export type NavItem = (typeof NAV_ITEMS)[number];

export type AboutTabKey = "story" | "principles" | "education";

export type ProjectCategoryKey = "all" | "webapp" | "system" | "interactive";

export type ProjectCategory = Exclude<ProjectCategoryKey, "all">;

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectItem = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  badge: string;
  categories: ProjectCategory[];
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  impactHeadline: string;
  metrics: ProjectMetric[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  featured?: boolean;
};

export type CraftPillar = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  tag: string;
};

export type AboutTab = {
  key: AboutTabKey;
  label: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: Array<{ label: string; value: string }>;
};
