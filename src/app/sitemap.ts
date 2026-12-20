import type { MetadataRoute } from "next";
import { alternativesTo } from "@/lib/alternatives";
import { posts } from "@/lib/blog";
import {
  launchPlatforms,
  platformAlternativesHref,
  platformVsHref,
} from "@/lib/launchPlatforms";
import { categoryHref } from "@/lib/categories";
import { compareHref, comparePairs } from "@/lib/compare";
import { productCategories, type Product } from "@/lib/data";
import { dayStart } from "@/lib/days";
import { platformHref, platformPages } from "@/lib/platformPages";
import { getAllProducts } from "@/lib/products";
import { alternativesIndexable, compareIndexable } from "@/lib/quality";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";
import { toolCategories, tools, TOOLS_UPDATED } from "@/lib/tools";

// Reads the database (Cloudflare D1), which only exists while serving a
// request; the data itself is cached (see src/lib/products.ts)
export const dynamic = "force-dynamic";

type Freq = "daily" | "weekly" | "monthly" | "yearly";
type Entry = {
  path: string;
  priority: number;
  changeFrequency: Freq;
  // When the page's content last changed
  lastModified: Date;
};

const fixed = (iso: string) => new Date(`${iso}T00:00:00Z`);

// When a launch's page last changed: the day it went live, or its last edit
function changed(p: Product) {
  const live = dayStart(p.day).getTime();
  const edited = p.updatedAt ? Date.parse(p.updatedAt) : 0;
  return Math.min(
    Date.now(),
    Math.max(live, Number.isNaN(edited) ? 0 : edited),
  );
}

// The newest change among some launches (a page listing them changed then)
function newest(list: Product[], fallback = CONTENT_UPDATED) {
  const t = Math.max(0, ...list.map(changed));
  return t ? new Date(t) : fixed(fallback);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sample (demo) launches aren't real products, so search engines skip them
  const all = (await getAllProducts()).filter((p) => !p.sample);
  const latest = newest(all);
  const site = fixed(CONTENT_UPDATED);
  const toolsDate = fixed(TOOLS_UPDATED);
  const daily = "daily" as const;
  const weekly = "weekly" as const;
  const monthly = "monthly" as const;
  const yearly = "yearly" as const;

  // Each maker's page changes with their newest launch
  const makers = new Map<string, Product[]>();
  for (const p of all)
    if (p.maker.handle)
      makers.set(p.maker.handle, [...(makers.get(p.maker.handle) ?? []), p]);

  const pages: Entry[] = [
    { path: "", priority: 1, changeFrequency: daily, lastModified: latest },
    {
      path: "/products",
      priority: 0.9,
      changeFrequency: daily,
      lastModified: latest,
    },
    {
      path: "/hall-of-fame",
      priority: 0.8,
      changeFrequency: daily,
      lastModified: latest,
    },
    {
      path: "/categories",
      priority: 0.8,
      changeFrequency: weekly,
      lastModified: latest,
    },
    ...productCategories.map((c) => ({
      path: categoryHref(c.name),
      priority: 0.8,
      changeFrequency: daily,
      lastModified: newest(all.filter((p) => p.tags.includes(c.name))),
    })),
    {
      path: "/platforms",
      priority: 0.7,
      changeFrequency: weekly,
      lastModified: latest,
    },
    ...platformPages.map((pl) => ({
      path: platformHref(pl),
      priority: 0.7,
      changeFrequency: daily,
      lastModified: newest(all.filter((p) => p.app.platform === pl.id)),
    })),
    {
      path: "/products/mac",
      priority: 0.8,
      changeFrequency: daily,
      lastModified: newest(all.filter((p) => p.app.platform === "mac")),
    },
    {
      path: "/deals",
      priority: 0.8,
      changeFrequency: daily,
      lastModified: newest(all.filter((p) => p.deal)),
    },
    {
      path: "/alternatives",
      priority: 0.7,
      changeFrequency: weekly,
      lastModified: latest,
    },
    // Launch platforms: "<platform> alternatives" and "IndieShip vs <platform>"
    ...launchPlatforms.flatMap((p) => [
      {
        path: platformAlternativesHref(p.slug),
        priority: 0.8,
        changeFrequency: monthly,
        lastModified: fixed(p.checked),
      },
      {
        path: platformVsHref(p.slug),
        priority: 0.7,
        changeFrequency: monthly,
        lastModified: fixed(p.checked),
      },
    ]),
    ...(launchPlatforms.length
      ? [
          {
            path: "/vs",
            priority: 0.6,
            changeFrequency: monthly,
            lastModified: fixed(
              launchPlatforms.map((p) => p.checked).sort().at(-1)!,
            ),
          },
        ]
      : []),
    // Alternatives pages change when the product or one of its alternatives does
    ...all
      .filter((p) => alternativesIndexable(p, all))
      .map((p) => ({
        path: `/alternatives/${p.slug}`,
        priority: 0.6,
        changeFrequency: weekly,
        lastModified: newest([p, ...alternativesTo(p, all)]),
      })),
    {
      path: "/compare",
      priority: 0.6,
      changeFrequency: weekly,
      lastModified: latest,
    },
    ...comparePairs(all)
      .filter(([a, b]) => compareIndexable(a, b, all))
      .map(([a, b]) => ({
        path: compareHref(a.slug, b.slug),
        priority: 0.5,
        changeFrequency: weekly,
        lastModified: newest([a, b]),
      })),
    {
      path: "/blog",
      priority: 0.7,
      changeFrequency: weekly,
      lastModified: fixed(
        posts
          .map((p) => p.date)
          .sort()
          .at(-1) ?? CONTENT_UPDATED,
      ),
    },
    ...posts.map((p) => ({
      path: `/blog/${p.slug}`,
      priority: 0.6,
      changeFrequency: monthly,
      lastModified: fixed(p.date),
    })),
    {
      path: "/tools",
      priority: 0.8,
      changeFrequency: monthly,
      lastModified: toolsDate,
    },
    ...tools
      .filter((t) => t.slug !== "launch-badge")
      .map((t) => ({
        path: `/tools/${t.slug}`,
        priority: 0.8,
        changeFrequency: monthly,
        lastModified: toolsDate,
      })),
    ...toolCategories.map((c) => ({
      path: `/tools/category/${c.id}`,
      priority: 0.7,
      changeFrequency: monthly,
      lastModified: toolsDate,
    })),
    {
      path: "/pricing",
      priority: 0.8,
      changeFrequency: monthly,
      lastModified: site,
    },
    {
      path: "/directory-submission",
      priority: 0.8,
      changeFrequency: monthly,
      lastModified: site,
    },
    {
      path: "/submit",
      priority: 0.8,
      changeFrequency: monthly,
      lastModified: site,
    },
    {
      path: "/developers",
      priority: 0.5,
      changeFrequency: monthly,
      lastModified: site,
    },
    {
      path: "/badges",
      priority: 0.5,
      changeFrequency: monthly,
      lastModified: site,
    },
    {
      path: "/about",
      priority: 0.5,
      changeFrequency: yearly,
      lastModified: site,
    },
    {
      path: "/contact",
      priority: 0.4,
      changeFrequency: yearly,
      lastModified: site,
    },
    {
      path: "/terms",
      priority: 0.2,
      changeFrequency: yearly,
      lastModified: site,
    },
    {
      path: "/privacy",
      priority: 0.2,
      changeFrequency: yearly,
      lastModified: site,
    },
    // Each launch: the day it went live, or its last edit
    ...all.map((p) => ({
      path: `/products/${p.slug}`,
      priority: 0.7,
      changeFrequency: weekly,
      lastModified: new Date(changed(p)),
    })),
    ...[...makers].map(([handle, list]) => ({
      path: `/makers/${handle}`,
      priority: 0.5,
      changeFrequency: weekly,
      lastModified: newest(list),
    })),
  ];

  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: p.lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
