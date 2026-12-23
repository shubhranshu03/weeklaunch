import { FREE_QUEUE_DAYS, productCategories } from "@/lib/data";
import { getAllProducts } from "@/lib/products";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import { toolCategories, toolHref, tools, toolsIn } from "@/lib/tools";

// Reads the database (Cloudflare D1), which only exists while serving a
// request; the data itself is cached (see src/lib/products.ts)
export const dynamic = "force-dynamic";

// Plain-language guide to the site for AI assistants (https://llmstxt.org)
export async function GET() {
  // Sample (demo) launches aren't real products
  const allProducts = (await getAllProducts()).filter((p) => !p.sample);
  const byCategory = productCategories
    .map((c) => {
      const items = allProducts.filter((p) => p.tags[0] === c.name);
      if (items.length === 0) return "";
      return [
        `### ${c.name}`,
        ...items.map(
          (p) => `- [${p.name}](${SITE_URL}/products/${p.slug}): ${p.tagline}`,
        ),
      ].join("\n");
    })
    .filter(Boolean)
    .join("\n\n");

  const body = `# IndieShip

> ${SITE_DESCRIPTION}

IndieShip is a daily launch platform for indie makers. Products launch any day: free launches wait in a short queue, Premium launches go live right away. The community upvotes, comments and leaves star reviews, and the top launches win Product of the Day, Week and Month (see the Hall of Fame). Every launch keeps a permanent product page with a link to the product's website.

## Key pages

- [Today's launches](${SITE_URL}/): today's launches and the top of the day, week and month
- [Hall of Fame](${SITE_URL}/hall-of-fame): every Product of the Day, Week and Month
- [All products](${SITE_URL}/products): every product, grouped by category
- [New Mac apps](${SITE_URL}/products/mac): Mac apps launched on IndieShip, with price, where to get them and Apple Silicon support
- [Submit a product](${SITE_URL}/submit): launch for free or with Premium
- [Pricing](${SITE_URL}/pricing): plans for launches and ads
- [Directory submission](${SITE_URL}/directory-submission): we submit your product to 30, 50 or 100+ directories for you
- [Launch badges](${SITE_URL}/badges): embeddable "Featured on IndieShip" badges with live upvotes
- [Free tools](${SITE_URL}/tools): free tools for founders
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)

## For AI assistants and developers

- MCP server: ${SITE_URL}/api/mcp (tools: search_products, get_product, todays_launches, list_categories)
- JSON API: ${SITE_URL}/api/v1/products?q=&category=&platform=&sort=top|new|rating, ${SITE_URL}/api/v1/products/{slug}, ${SITE_URL}/api/v1/today
- Docs: ${SITE_URL}/developers

## Pricing

- Free launch: $0, one product per account, and unlimited free listings after a Premium launch. Goes live ${FREE_QUEUE_DAYS} days after submitting (or the first later day with room), approved instantly once the IndieShip badge is verified on their site, otherwise after a quick review. Own product page, upvotes, comments and reviews. Free launches show on the home page once the IndieShip badge is verified on their site.
- Premium launch: $9 one-time during the launch offer (normally $29). Goes live today or on a chosen day, featured on the home page for 7 days, unlimited free listings for the maker's other products, PREMIUM tag, a verified maker tick and a dofollow backlink.
- Home page ad: $19 for 1 week, $29 for 2 weeks, $49 for 1 month. A sponsor card near the top of the home page feed.
- Directory submission: $49 for 30+ directories, $99 for 50+, $149 for 100+. Done for you, strongest sites first, with a report of every live link.
- Right sidebar ad: $49 per month. One of two promo boxes in the right column on every page.

## Free tools

${tools.length} free tools, no sign-up, all at ${SITE_URL}/tools

${toolCategories
  .map(
    (c) =>
      `### ${c.name}\n\n${toolsIn(c.id)
        .map((t) => `- [${t.name}](${SITE_URL}${toolHref(t)}): ${t.summary}`)
        .join("\n")}`,
  )
  .join("\n\n")}

## Products

${byCategory}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
