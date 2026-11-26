"use server";

import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { getCurrentUser } from "../auth";
import { productCategories } from "../data";

// The AI launch assistant: from what the maker typed (and their link), Claude
// writes taglines, a description and ready-to-post launch messages.

const LaunchCopy = z.object({
  taglines: z
    .array(z.string())
    .describe("Three different taglines, each under 60 characters"),
  description: z
    .string()
    .describe(
      "A product description of 300 to 600 characters: the problem, how the product solves it, who it is for",
    ),
  posts: z.object({
    x: z.string().describe("A launch post for X, under 260 characters"),
    linkedin: z
      .string()
      .describe("A launch post for LinkedIn, 2 to 4 short paragraphs"),
    reddit: z
      .string()
      .describe(
        "A Reddit post body that shares the story and asks for feedback, not salesy",
      ),
  }),
});
export type LaunchCopy = z.infer<typeof LaunchCopy>;

type Result = { ok: true; copy: LaunchCopy } | { ok: false; error: string };

// A few drafts per account every 10 minutes (per server instance)
const recent = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const used = (recent.get(key) ?? []).filter((t) => now - t < 600_000);
  if (used.length >= 5) return true;
  recent.set(key, [...used, now]);
  if (recent.size > 5000) recent.clear();
  return false;
}

const SYSTEM = `You write launch copy for indie makers launching on IndieShip, a daily launch platform.
Write in plain, specific language: say what the product does and who it is for. No hype words
("revolutionary", "game-changing", "unleash", "supercharge"), no emojis, no hashtags, no made-up
numbers, users, awards or features. Only use facts from the maker's details below. If a detail is
missing, write around it rather than inventing it. Posts mention that the product is launching on
IndieShip and include the product's website link once.`;

export async function draftLaunchCopy(input: {
  name: string;
  website: string;
  tagline: string;
  description: string;
  categories: string[];
}): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Please sign in first." };
  if (!process.env.ANTHROPIC_API_KEY)
    return { ok: false, error: "The AI assistant isn't set up yet." };

  const name = String(input.name ?? "")
    .trim()
    .slice(0, 60);
  const website = String(input.website ?? "")
    .trim()
    .slice(0, 200);
  const tagline = String(input.tagline ?? "")
    .trim()
    .slice(0, 120);
  const description = String(input.description ?? "")
    .trim()
    .slice(0, 2000);
  const categories = (input.categories ?? []).filter((c) =>
    productCategories.some((p) => p.name === c),
  );
  if (!name || (!tagline && description.length < 20))
    return {
      ok: false,
      error: "Add your product name and a few words about it first.",
    };
  if (limited(user.id))
    return {
      ok: false,
      error: "You've drafted a few times already. Try again in a few minutes.",
    };

  // The maker's details are data, kept apart from the instructions
  const details = [
    `Product name: ${name}`,
    website && `Website: ${website}`,
    tagline && `Current tagline: ${tagline}`,
    description && `Current description: ${description}`,
    categories.length && `Categories: ${categories.join(", ")}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: {
        effort: "medium",
        format: betaZodOutputFormat(LaunchCopy),
      },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `Write launch copy for this product.\n\n<product_details>\n${details}\n</product_details>`,
        },
      ],
    });
    if (response.stop_reason === "refusal" || !response.parsed_output)
      return {
        ok: false,
        error:
          "The assistant couldn't write copy for this one. Try rewording your details.",
      };
    const copy = response.parsed_output;
    return {
      ok: true,
      copy: { ...copy, taglines: copy.taglines.slice(0, 3) },
    };
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError)
      return {
        ok: false,
        error: "The assistant is busy. Try again in a minute.",
      };
    if (e instanceof Anthropic.APIError)
      console.error(`Launch assistant API error ${e.status}:`, e.message);
    else console.error("Launch assistant failed", e);
    return {
      ok: false,
      error: "The assistant didn't answer. Please try again.",
    };
  }
}
