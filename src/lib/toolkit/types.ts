import type { Tool } from "../tools";

// A block of the guide under a tool. Text may hold links written as
// [words](/path), which become internal links on the page.
export type Section = { h: string; p?: string[]; list?: string[] };

export type ToolEntry = Tool & {
  // One or two sentences under the title
  intro: string;
  steps: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  // Slugs of the tools to suggest next
  related: string[];
};
