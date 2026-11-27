import { branding } from "./branding";
import { calculators } from "./calculators";
import { copy } from "./copy";
import { developer } from "./developer";
import { seo } from "./seo";
import type { ToolEntry } from "./types";

// The 67 tools that share one page template (src/app/tools/[slug])
export const toolkit: ToolEntry[] = [
  ...calculators,
  ...seo,
  ...copy,
  ...branding,
  ...developer,
];

export const getToolEntry = (slug: string) =>
  toolkit.find((t) => t.slug === slug) ?? null;

export type { ToolEntry, Section } from "./types";
