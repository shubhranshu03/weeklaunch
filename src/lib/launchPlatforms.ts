import type { BlogBlock } from "./blog";

// Other launch platforms (Product Hunt, BetaList, Uneed...). Each one gets two
// pages from the same data:
//   /alternatives/<slug>  "Product Hunt alternatives"
//   /vs/<slug>            "IndieShip vs Product Hunt"
// Keep facts dated and checked on the platform's own pages: update `checked`
// and the facts when a price or rule changes. IndieShip is our own platform:
// every page says so, and gives the other platform its real strengths.

export type LaunchPlatform = {
  slug: string;
  name: string;
  url: string;
  // For the logo (favicon) and display, like "producthunt.com"
  domain: string;
  // One sentence: what the platform is and who it's for
  oneLiner: string;
  // ISO date the facts were last checked on the platform's own pages
  checked: string;
  // At-a-glance rows, shown on both pages: the platform vs IndieShip
  facts: { label: string; platform: string; indieship: string }[];
  alternatives: {
    title: string;
    // Meta description, 140 to 160 characters
    description: string;
    // Short answer shown under the title
    intro: string;
    body: BlogBlock[];
  };
  vs: {
    title: string;
    description: string;
    intro: string;
    // One or two sentences: who should pick which
    verdict: string;
    body: BlogBlock[];
  };
};

export const launchPlatforms: LaunchPlatform[] = [
  {
    slug: "product-hunt",
    name: "Product Hunt",
    url: "https://www.producthunt.com",
    domain: "producthunt.com",
    oneLiner:
      "The biggest daily launch community for tech products: free to launch, with one day to win upvotes and a home page spot picked by its team.",
    checked: "2026-12-20",
    facts: [
      {
        label: "Cost to launch",
        platform: "Free. Launching, commenting and winning Product of the Day cost nothing.",
        indieship: "Free launch, or Premium for $9 one time (listed at $29, code LAUNCH19).",
      },
      {
        label: "Paid extras",
        platform:
          "Ads only, not on your launch day. Self-serve ads from $250, managed campaigns from $10,000.",
        indieship:
          "Premium $9: live today, 7 days featured on the home page, PREMIUM tag. Ads from $19 a week.",
      },
      {
        label: "When you go live",
        platform:
          "12:01 AM Pacific Time on the day you pick, from tomorrow up to 30 days ahead. Your launch day lasts 24 hours.",
        indieship:
          "Free: 7 days after you submit. Premium: today, or any day in the next 30 (00:00 UTC).",
      },
      {
        label: "Review",
        platform:
          "Every launch goes live, but its team hand-picks which ones are featured on the home page.",
        indieship:
          "Free launches whose website opens are approved by an automatic check every 15 minutes. Instant with our badge.",
      },
      {
        label: "Backlink to your site",
        platform:
          "ugc, not dofollow (per HackerNoon, Sept 2026). Product Hunt blocked our own check.",
        indieship:
          "Premium: dofollow. Free: dofollow once our badge is on your site, otherwise nofollow.",
      },
      {
        label: "Ranking",
        platform:
          "Points from upvotes, comments, time since launch and other signals. The formula is not public.",
        indieship:
          "Votes only. At most 10 launches a day, up to 3 of them Premium.",
      },
      {
        label: "Audience",
        platform:
          "By far the largest. It says millions of people visit every day (its own figure).",
        indieship:
          "Much smaller and newer: 118 launches in the last 30 days, per our home page.",
      },
      {
        label: "Best for",
        platform: "A big launch day when you can bring your own community and stay online all day.",
        indieship: "A quick, low-effort launch this week and a cheap, guaranteed dofollow link.",
      },
    ],
    alternatives: {
      title: "Product Hunt Alternatives: 15 Places to Launch in 2026",
      description:
        "15 Product Hunt alternatives compared on price, free wait, link type and audience, with prices checked December 2026, honest pros and cons, and a 4-week plan.",
      intro:
        "The best Product Hunt alternatives for most indie makers are Hacker News (Show HN) for developer tools, Uneed for a free launch with a large indie audience, and IndieShip (our own platform) for a launch this week. Below are 15 options with prices checked in December 2026, plus a simple plan for using several of them.",
      body: [
        {
          type: "callout",
          title: "IndieShip is our own platform",
          text: "You're reading this on IndieShip, a daily launch site we run. It's in this list with its real limits: a much smaller audience than Product Hunt, a newer site, and free launches that need [our badge](/badges) for a dofollow link. Every other fact here comes from each platform's own pages or a named source.",
        },
        {
          type: "h2",
          text: "Why makers look for Product Hunt alternatives",
        },
        {
          type: "p",
          text: "Product Hunt is free and it has the biggest audience of any launch site. Most makers don't leave it. They add other launch sites around it, for a few reasons:",
        },
        {
          type: "list",
          items: [
            "**Not every launch gets featured.** Product Hunt's team picks which launches appear on the home page leaderboard. Its help center says meeting the guidelines doesn't guarantee a spot. A launch that isn't featured is only easy to find through your own link.",
            "**Not every upvote counts the same.** Product Hunt says votes from established, active members earn far more points than votes from brand-new accounts. Friends who sign up just to vote barely move your launch.",
            "**The link won't help your SEO much.** A HackerNoon check in September 2026 found Product Hunt's link to your site uses `ugc`, not a plain dofollow link. A dofollow link is a normal link that can pass ranking value to your site.",
            "**It's a full day of work.** Every launch runs from 12:01 AM to midnight Pacific Time. Product Hunt suggests being around for the first few hours and answering comments all day. That's hard from Europe or Asia.",
            "**You can't come back quickly.** If your last launch was less than two months ago, you must send a relaunch request and wait for the team's decision.",
          ],
        },
        {
          type: "image",
          src: "/images/product-hunt/ph-help-how-it-works.jpg",
          alt: "Product Hunt Help Center article titled How Product Hunt works, from its launch guide",
          width: 1440,
          height: 900,
          caption: "Product Hunt's launch guide, December 2026. It explains featuring and points.",
        },
        {
          type: "h2",
          text: "Quick picks by situation",
        },
        {
          type: "list",
          items: [
            "**You have no audience yet and want a free launch within a week:** IndieShip (ours) goes live 7 days after you submit. Show HN is instant if you built a developer tool.",
            "**You built a developer tool:** Hacker News (Show HN) and DevHunt. Both have developer audiences and free options.",
            "**Your product isn't live yet (waitlist or beta):** BetaList. It's paid only, with a full refund if you're not picked.",
            "**You want a free dofollow link:** LaunchIt or Fazier (both ask for a link back from your site), or IndieShip with our badge.",
            "**You can rally upvotes from your own community:** Uneed. Its free launch needs an upvote score of 20 for a dofollow link.",
            "**You want people who are replacing a tool they use:** AlternativeTo and SaaSHub.",
          ],
        },
        {
          type: "h2",
          text: "15 Product Hunt alternatives compared",
        },
        {
          type: "table",
          head: ["Platform", "Free option", "Paid price", "Free wait", "Link type", "Best for"],
          rows: [
            ["[IndieShip](/submit) (ours)", "Yes", "Premium $9 (listed $29, code LAUNCH19)", "7 days", "Mixed: dofollow with our badge or Premium", "A launch this week"],
            ["[Hacker News (Show HN)](https://news.ycombinator.com/show)", "Yes", "None", "Instant", "Mixed: plain link on posts with about 15+ points", "Developer tools"],
            ["[Uneed](https://www.uneed.best/)", "Yes", "$19.99 fast-track, $39.99 skip the line", "Months (309 days on Dec 21, 2026, per Uneed)", "Mixed: upvote score or paid plan", "Makers who can bring upvotes"],
            ["[DevHunt](https://devhunt.org/)", "Free listing", "$49 launch", "No launch week on the free listing", "Mixed: paid launch is dofollow", "Developer tools"],
            ["[BetaList](https://betalist.com/)", "No", "Shown at the end of the submit form", "Depends on plan", "Redirect through betalist.com (BetaList says it passes value)", "Pre-launch and waitlist products"],
            ["[Fazier](https://fazier.com/)", "Yes, with its badge", "Lite $29, Premium $49 (sale)", "Within 30 days", "Dofollow", "A launch day with reviews"],
            ["[LaunchIt](https://launchit.fast/)", "Yes, with a link back", "Premium $19.99 (sale; $24.99 regular)", "About 2 months", "Dofollow", "A permanent listing if you can wait"],
            ["[TinyLaunch](https://www.tinylaunch.com/)", "Yes", "Premium $39", "Not stated", "Mixed: top 3 or Premium", "Makers who can rally support"],
            ["[Microlaunch](https://microlaunch.net/)", "No free plan on its submit page", "From $39 with a discount code ($49 regular)", "No free plan", "Dofollow", "A paid launch on a site that states DR 65+"],
            ["[OpenHunts](https://openhunts.com/)", "Yes", "Premium $14.90", "About 60 weeks (badge skips it)", "Mixed: top 3 or Premium", "A cheap paid link"],
            ["[LaunchIgniter](https://launchigniter.com/)", "Yes", "Basic $12", "Not fixed", "Dofollow", "The cheapest guaranteed link we found"],
            ["[PeerPush](https://peerpush.com/)", "Yes (queue)", "Standard $45", "Long, not stated", "Dofollow", "A launch without a top 3 race"],
            ["[Indie Hackers](https://www.indiehackers.com/)", "Yes (community posts)", "None", "Instant", "Nofollow (per HackerNoon, Sept 2026)", "Build-in-public stories"],
            ["[AlternativeTo](https://alternativeto.net/)", "Yes", "Paid priority review", "Not stated", "Nofollow (per its FAQ)", "People replacing an app they know"],
            ["[SaaSHub](https://www.saashub.com/)", "Yes", "None for a basic listing", "Not stated", "Mixed", "Being listed next to bigger tools"],
          ],
          note: "Prices checked December 19 to 20, 2026. Sale prices can end at any time. Link types come from our December 19 check of real listings, unless a source is named. DR (Domain Rating) is a 0 to 100 score from the SEO tool Ahrefs; we only quote what a platform states about itself.",
        },
        {
          type: "p",
          text: "Want the full link check, with 25 platforms and how we tested them? See [which launch platforms give dofollow backlinks](/blog/launch-platforms-dofollow-backlinks).",
        },
        {
          type: "h2",
          text: "The best Product Hunt alternatives, one by one",
        },
        {
          type: "h3",
          text: "1. Hacker News (Show HN)",
        },
        {
          type: "p",
          text: "Show HN is a section of Hacker News where people post things they built and others can try. It's free, it's instant, and the audience is mostly developers and technical founders.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/hacker-news-show.jpg",
          alt: "Hacker News Show HN page listing projects with their points and comment counts",
          width: 1440,
          height: 900,
          caption: "Hacker News Show page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free",
            "**Time to go live:** instant, as soon as you post",
            "**Link type:** mixed. In our sample of 27 posts, posts with 13 points or fewer had `nofollow`, and posts with 15 or more had a plain link.",
            "**Rules:** the title starts with Show HN, people must be able to try it, and asking friends to upvote is not allowed (per the Show HN rules page).",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free, with no queue",
            "A large technical audience that gives direct, honest feedback",
            "Posts that do well get a plain link",
            "You can post at any time of day",
          ],
          cons: [
            "Landing pages, sign-up pages and newsletters don't qualify",
            "Most posts get few points and drop off the page quickly",
            "Low-scoring posts get a nofollow link",
          ],
          bestFor: "Developer tools, open source projects and technical products people can try without signing up.",
        },
        {
          type: "h3",
          text: "2. Uneed",
        },
        {
          type: "p",
          text: "Uneed is a daily launch platform with a strong indie maker community. The free launch is real, but the wait is long and the dofollow link depends on your upvote score.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/uneed-home.jpg",
          alt: "Uneed home page with a launch countdown and today's best products",
          width: 1440,
          height: 900,
          caption: "Uneed home page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free (Join the line), $19.99 (Fast-track, about 14 days), $39.99 (Skip the line, pick your date)",
            "**Free wait:** about 10 months (309 days for products added Dec 21, 2026, per Uneed)",
            "**Link type:** free needs an upvote score of 20 for dofollow; Fast-track needs 10; Skip the line is guaranteed",
            "**Audience (its own figures):** 200K monthly visitors and 34,000 newsletter subscribers, per its pricing page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "A real free launch day",
            "Clear, public score rules for the backlink",
            "Large stated audience for an indie launch site",
            "Skip the line guarantees a dofollow link",
          ],
          cons: [
            "Free launches wait about 10 months right now (309 days on Dec 21, 2026)",
            "A free dofollow link needs a score of 20",
            "The guaranteed link costs $39.99",
          ],
          bestFor: "Indie makers with a community who can plan 2 months ahead, or who are happy to pay $39.99.",
        },
        {
          type: "h3",
          text: "3. IndieShip (our own platform)",
        },
        {
          type: "p",
          text: "IndieShip is the site you're on. It runs daily launches with at most 10 products a day, so each one gets seen. Rank comes from votes only, and Premium launches are featured for 7 days without changing their rank.",
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-pricing.jpg",
          alt: "IndieShip pricing page showing the free launch at $0 and the Premium launch at $9, listed at $29",
          width: 1440,
          height: 900,
          caption: "IndieShip pricing page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $9 one time (listed at $29, launch code LAUNCH19). See [pricing](/pricing).",
            "**Time to go live:** free launches go live 7 days after you submit. Premium goes live today or on a day you pick.",
            "**Review:** an automatic check runs every 15 minutes and approves free launches whose website opens.",
            "**Link type:** Premium is dofollow. Free launches are dofollow once [our badge](/badges) is on your site, otherwise nofollow.",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free launch in 7 days, one of the shorter free waits in this list",
            "$9 Premium is one of the cheapest guaranteed dofollow links we found",
            "No top 3 or upvote rule for the dofollow link",
            "At most 10 launches a day, so you're not one of hundreds",
          ],
          cons: [
            "Much smaller audience than Product Hunt: 118 launches in the last 30 days, per our home page",
            "A newer site, with no published DR",
            "Free launches without our badge are nofollow and stay off the home page lists",
            "Free launches wait 7 days; only Premium goes live today",
          ],
          bestFor: "Makers who want a quick, low-effort launch this week and a guaranteed dofollow link for $9. Our [launch guide](/blog/how-to-launch-on-indieship) walks you through it.",
        },
        {
          type: "h3",
          text: "4. DevHunt",
        },
        {
          type: "p",
          text: "DevHunt is a weekly launch site and directory for developer tools. Developers vote with GitHub or Google sign-in, and the week's winners go in its newsletter.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/devhunt-home.jpg",
          alt: "DevHunt home page showing this week's developer tool launches and a voting countdown",
          width: 1440,
          height: 900,
          caption: "DevHunt home page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free listing, or a $49 launch with a week you choose",
            "**Link type:** free listings are nofollow; paid launches get a permanent dofollow link (per its FAQ)",
            "**Audience (its own figures):** 951,544 unique visitors since launch and 55,370 developers; DR 71 (Ahrefs)",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Audience is only developers, so the fit is tight for dev tools",
            "Voters must sign in, which cuts down on fake votes",
            "The $49 launch includes the newsletter and a dofollow link",
          ],
          cons: [
            "Free listings get no launch week and a nofollow link",
            "Not a fit for consumer or non-technical products",
            "Optional super boosts cost $69 to $199 on top",
          ],
          bestFor: "Developer tools, APIs and anything aimed at engineers.",
        },
        {
          type: "h3",
          text: "5. BetaList",
        },
        {
          type: "p",
          text: "BetaList features early-stage startups, including ones that are still in beta or have a waitlist. It's now paid only.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/betalist-home.jpg",
          alt: "BetaList home page showing today's featured startups",
          width: 1440,
          height: 900,
          caption: "BetaList home page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** paid only; plans and prices are shown at the end of the submit form",
            "**Refund:** full and automatic if you're not selected (per its FAQ)",
            "**Link type:** the button goes through a 301 redirect on betalist.com; BetaList says featured listings get a dofollow link this way",
            "**Audience (its own figures):** 500,000+ pageviews a month and a newsletter of 70,000+ subscribers",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Built for products that aren't fully live yet",
            "Full refund if you're not picked",
            "Large stated newsletter",
          ],
          cons: [
            "No free option",
            "Prices only show at the end of the form",
            "Only faster plans are guaranteed a newsletter spot",
          ],
          bestFor: "Pre-launch startups that want early sign-ups for a waitlist or beta.",
        },
        {
          type: "h3",
          text: "6. Fazier",
        },
        {
          type: "p",
          text: "Fazier is a daily launch platform with reviews and a leaderboard. All 6 listings we checked had dofollow links.",
        },
        {
          type: "list",
          items: [
            "**Price:** free with its badge; Lite $29 and Premium $49 (sale prices, $39 and $69 regular)",
            "**Free wait:** reviewed and listed within 30 days",
            "**Link type:** dofollow on every listing we checked; Fazier states DR 86+ for Premium",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Dofollow on all 6 listings we checked",
            "Paid tiers let you publish now or pick a date",
            "Reviews add social proof to your listing",
          ],
          cons: [
            "The free tier needs Fazier's badge or a link on your site",
            "Free launches can wait up to 30 days",
          ],
          bestFor: "Makers fine with a badge who want a strong link without paying.",
        },
        {
          type: "h3",
          text: "7. LaunchIt (launchit.fast)",
        },
        {
          type: "p",
          text: "LaunchIt is a daily launch site with a large directory. Its FAQ says every listing gets a standard dofollow link that stays up, and all 8 listings we opened agreed.",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $19.99 one time (holiday sale; $24.99 regular)",
            "**Free plan catch:** you must link to LaunchIt from your site before approval",
            "**Free wait:** the earliest free slot is about two months away; Premium can launch tomorrow",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Dofollow on all 8 listings we checked",
            "The free listing is permanent, per its pricing page",
            "Cheap Premium with a next-day launch",
          ],
          cons: [
            "The free plan needs a link back from your site",
            "About 2 months wait on the free plan",
          ],
          bestFor: "Makers who can wait 2 months for a free, permanent dofollow listing.",
        },
        {
          type: "h3",
          text: "Also worth a look",
        },
        {
          type: "list",
          items: [
            "**TinyLaunch:** free launches, but only the top 3 get a dofollow link. Premium is $39.",
            "**Microlaunch:** paid launches from $39 with a discount code ($49 regular), and no free plan on its submit page when we checked.",
            "**OpenHunts and LaunchIgniter:** cheap guaranteed links ($14.90 and $12). OpenHunts' free queue is about 60 weeks unless you add its badge.",
            "**PeerPush:** dofollow on all 3 listings we checked. The $45 Standard launch goes live right away.",
            "**Indie Hackers:** not a launch site, but a good place to share how you built your product. The link is nofollow, per HackerNoon.",
            "**AlternativeTo and SaaSHub:** free listings next to the bigger tools you replace. AlternativeTo's FAQ says its links are nofollow.",
          ],
        },
        {
          type: "p",
          text: "If you'd rather not fill in dozens of forms, read [whether directory submissions are worth it](/blog/are-directory-submissions-worth-it) first. It covers the do-it-yourself route and the paid services, including [ours](/directory-submission).",
        },
        {
          type: "h2",
          text: "When Product Hunt is still the right choice",
        },
        {
          type: "p",
          text: "Product Hunt is not one to skip. It's free, and no other launch site comes close to its reach. Its advertising help page says millions of people visit every day, and its managed ads reach daily newsletters with hundreds of thousands of subscribers. Those are its own figures, but no one disputes that it's the biggest.",
        },
        {
          type: "list",
          items: [
            "**It costs nothing.** You can launch and win Product of the Day without paying. Ads aren't even allowed on your launch day.",
            "**You can launch again and again.** Product Hunt invites a new launch for every major update. It says Loom launched there 15 times.",
            "**The badges carry weight.** A Product of the Day badge is social proof that people recognize.",
            "**Investors and press watch it.** Its help center lists investors among its community.",
          ],
        },
        {
          type: "p",
          text: "Pick Product Hunt for your main launch if you already have people who will show up, your product is easy to try, and you can stay online for a full day. Use the alternatives before it to test your message, and after it to keep the momentum going. Our [IndieShip vs Product Hunt](/vs/product-hunt) page compares the two side by side.",
        },
        {
          type: "h2",
          text: "A 4-week plan for stacking launches",
        },
        {
          type: "p",
          text: "You don't have to choose just one site. One launch a week gives each one your full attention. Here's a plan you can copy. The [launch date planner](/tools/launch-date-planner) helps you pick the days.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Before week 1: prepare once, start the slow queues",
              text: "Write your tagline, a short description and 3 to 5 screenshots. Run them through the [launch copy checker](/tools/launch-copy-checker). Then join the long free queues now: Uneed (50+ days) and LaunchIt (about 2 months). Add your listings on AlternativeTo and SaaSHub, which can take a while to approve.",
            },
            {
              title: "Week 1: a small launch to test your message",
              text: "Launch on IndieShip (free in 7 days, or Premium today) and post your build story on Indie Hackers. Watch which line people repeat back to you. Fix your copy and any bugs they find.",
            },
            {
              title: "Week 2: reach the right niche",
              text: "If you built a developer tool, post a Show HN and book a DevHunt week. If your product isn't live yet, apply to BetaList. Otherwise, try Fazier or TinyLaunch.",
            },
            {
              title: "Week 3: your Product Hunt launch",
              text: "Schedule it up to 30 days ahead, so you can tell your community the date. Bring the feedback and early users from weeks 1 and 2. Answer every comment, and ask people to try it, not to upvote.",
            },
            {
              title: "Week 4: follow up",
              text: "Add your launch badges to your site, thank everyone who commented, and email the people who signed up. Check that every listing links to the right page. Our [launch checklist](/tools/launch-checklist) keeps track of the rest.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: "Don't buy upvotes anywhere",
          text: "Product Hunt says paid or fake votes can get your launch removed and your account banned. Show HN rules ban asking friends to upvote. Ask people for feedback instead.",
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "What is the best free alternative to Product Hunt?",
              a: "For developer tools, Hacker News (Show HN): it's free and instant. For other products, Uneed has a large free launch but a 50+ day wait, and IndieShip (our own platform) is free and live in 7 days with a smaller audience.",
            },
            {
              q: "Is Product Hunt still worth it in 2026?",
              a: "Yes, if you can bring your own community and stay online for the day. It's free and has the biggest audience. If you have no audience yet, start with smaller sites first, then launch on Product Hunt with a tested message.",
            },
            {
              q: "Which Product Hunt alternatives are best for developers?",
              a: "Show HN and DevHunt. Show HN is free and reaches a large technical crowd. DevHunt is a weekly launch for dev tools, with a free listing or a $49 launch that includes a dofollow link.",
            },
            {
              q: "Do Product Hunt alternatives give dofollow backlinks?",
              a: "Many do, often for a price or a badge. In our December 2026 check, LaunchIt, Fazier and LaunchIgniter gave dofollow links, and IndieShip gives one with Premium or our badge. Product Hunt's link uses `ugc`, per HackerNoon.",
            },
            {
              q: "Can I launch on Product Hunt and other sites too?",
              a: "Yes. Nothing stops you from launching on several sites, and most makers do. Spread them about a week apart, so you can answer comments on each one.",
            },
            {
              q: "How much does it cost to launch on Product Hunt?",
              a: "Nothing. Product Hunt says launching is free. Ads are optional, start at $250 for self-serve, and can't run on your launch day.",
            },
            {
              q: "Where can I launch a product that isn't live yet?",
              a: "BetaList is built for pre-launch and beta products. It's paid only, with a full refund if you're not picked. Product Hunt and Show HN both want products people can try now.",
            },
          ],
        },
        {
          type: "related",
          title: "Keep planning your launch",
          links: [
            {
              href: "/vs/product-hunt",
              label: "Comparison",
              text: "IndieShip vs Product Hunt: cost, timing and backlinks side by side",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks? We checked 25",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
            {
              href: "/tools/launch-checklist",
              label: "Free tool",
              text: "Launch checklist: everything to prepare before launch day",
            },
          ],
        },
      ],
    },
    vs: {
      title: "IndieShip vs Product Hunt: Cost, Speed and Links",
      description:
        "IndieShip vs Product Hunt compared: launch cost, when you go live, ranking, backlinks and audience. Facts checked December 2026, with pros and cons for both.",
      intro:
        "Product Hunt is free and has a far bigger audience, but you get one day to compete and its link is not dofollow. IndieShip, our own platform, is much smaller, with a free launch in 7 days and a $9 Premium launch that includes a dofollow link.",
      verdict:
        "Pick Product Hunt for your big launch day if you can bring a community and stay online for 24 hours. Pick IndieShip for a quick, low-effort launch and a guaranteed dofollow link, and use both if you can: they don't compete.",
      body: [
        {
          type: "callout",
          title: "We run IndieShip",
          text: "This comparison is written by the IndieShip team, so read it with that in mind. We give Product Hunt its real strengths and IndieShip its real limits. Product Hunt facts come from its own help center, checked December 20, 2026, or from a named source.",
        },
        {
          type: "h2",
          text: "How a launch works on each",
        },
        {
          type: "h3",
          text: "Product Hunt: one big day",
        },
        {
          type: "list",
          items: [
            "You post your own product from a personal account with a verified email. Company accounts can't launch or comment.",
            "You schedule it from tomorrow up to 30 days ahead. It goes live at 12:01 AM Pacific Time and runs until midnight.",
            "Every launch goes live, but Product Hunt's team picks which ones are featured on the home page leaderboard.",
            "Featured launches compete for Product of the Day, then Week and Month.",
            "After the day ends, your launch stays on your permanent product page.",
          ],
        },
        {
          type: "image",
          src: "/images/product-hunt/ph-help-launch-faq.jpg",
          alt: "Product Hunt Help Center launch FAQ saying that submitting a launch and reaching Product of the Day are free",
          width: 1440,
          height: 900,
          caption: "Product Hunt launch FAQ, December 2026",
        },
        {
          type: "h3",
          text: "IndieShip: smaller daily launches",
        },
        {
          type: "list",
          items: [
            "You [submit your product](/submit) with a link, a tagline and images.",
            "A free launch goes live 7 days after you submit. An automatic check every 15 minutes approves it if your website opens.",
            "A Premium launch ($9) goes live as soon as you pay, or on any day in the next 30.",
            "At most 10 products launch each day, and up to 3 of them are Premium.",
            "Launches compete for Product of the Day, Week and Month by votes.",
          ],
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-home.jpg",
          alt: "IndieShip home page with the headline Launch today and a Launch your product button",
          width: 1440,
          height: 900,
          caption: "IndieShip home page, December 2026",
        },
        {
          type: "h2",
          text: "IndieShip vs Product Hunt on cost",
        },
        {
          type: "p",
          text: "**Product Hunt is free.** Its help center says you can launch, comment and win Product of the Day without spending anything. You can't pay to get featured, and paying for upvotes can get your account banned.",
        },
        {
          type: "p",
          text: "Product Hunt does sell ads, but not for launch day. Its help center says ads aren't allowed during a launch, so they can't affect the ranking. Self-serve ads start at $250, priced per 1,000 views at no more than $55. Managed campaigns start at $10,000.",
        },
        {
          type: "p",
          text: "**IndieShip is free too, with a paid option.** Premium costs $9 one time, listed at $29 with the launch code LAUNCH19. It buys a launch today, 7 days featured on the home page, a PREMIUM tag and a permanent dofollow link. Ads cost $19 a week or $49 a month. See [pricing](/pricing).",
        },
        {
          type: "p",
          text: "The real cost of a Product Hunt launch is time. You need a page, a gallery, a first comment and people ready to show up. Product Hunt itself says the best launches start weeks before launch day.",
        },
        {
          type: "h2",
          text: "Timing: when you go live",
        },
        {
          type: "list",
          items: [
            "**Product Hunt:** 12:01 AM Pacific Time on your chosen day. That's 9 AM in central Europe and 1:30 PM in India, so a full launch day runs into the night for many makers.",
            "**IndieShip Premium:** 00:00 UTC on your day, or right away if you pick today.",
            "**IndieShip free:** 7 days after you submit, or the first day after that with room. Sharing your launch card on 3 platforms can move it up.",
            "**Launching again:** Product Hunt asks for a relaunch request if your last launch was under two months ago. IndieShip asks for at least 3 months between launches of the same product.",
          ],
        },
        {
          type: "h2",
          text: "Ranking and upvotes",
        },
        {
          type: "p",
          text: "Product Hunt ranks featured launches by points, not raw upvotes. Points come from upvotes, comments, time since launch and other signals, and the formula is secret. Product Hunt says a vote from an active, long-time member counts for far more than one from a new account.",
        },
        {
          type: "p",
          text: "IndieShip ranks by votes only. Premium launches are featured for 7 days, but that never changes their rank. With at most 10 launches a day, you compete with fewer products. The other side of that: fewer people are voting.",
        },
        {
          type: "h2",
          text: "Backlinks and SEO",
        },
        {
          type: "p",
          text: "A backlink is a link from another site to yours. A dofollow link is a normal link that can pass ranking value. Links marked `nofollow` or `ugc` (user-generated content) ask Google not to count them as a vote, though Google treats these as hints.",
        },
        {
          type: "list",
          items: [
            "**Product Hunt:** its bot check blocked our test. A HackerNoon check in September 2026 found its link to your site uses `ugc`.",
            "**IndieShip Premium:** a permanent dofollow link. We checked a live Premium listing on December 19, 2026, and it had a plain link.",
            "**IndieShip free:** nofollow by default, and dofollow once [our badge](/badges) is on your site.",
          ],
        },
        {
          type: "p",
          text: "Don't judge Product Hunt by its link alone. Bloggers and newsletter writers find new tools there, then link to them from their own sites. Those links can be worth more than any launch site link. Our [dofollow check of 25 platforms](/blog/launch-platforms-dofollow-backlinks) has the full details.",
        },
        {
          type: "h2",
          text: "Audience and traffic",
        },
        {
          type: "p",
          text: "This is where Product Hunt wins clearly. Its advertising help page says millions of people visit every day. Its help center names Loom, Cursor and Clubhouse among the companies that launched there. Those are Product Hunt's own claims; we couldn't check its traffic ourselves.",
        },
        {
          type: "p",
          text: "IndieShip is a small, new site. On December 20, 2026, our home page showed 107 launches and 70 upvotes on them in the last 30 days. Free launches without our badge don't appear in the home page lists; they're on their own page, in categories and in search. Expect a few visitors and some early feedback, not a flood.",
        },
        {
          type: "h2",
          text: "Pros and cons",
        },
        {
          type: "h3",
          text: "Product Hunt",
        },
        {
          type: "proscons",
          pros: [
            "Free to launch and to win Product of the Day",
            "By far the largest launch audience",
            "You can launch again with every major update",
            "Ads aren't allowed on launch day, so money can't buy the ranking",
            "A Product of the Day badge is widely recognized",
          ],
          cons: [
            "Featuring on the home page is an editorial choice, with no guarantee",
            "Votes from new accounts count for little, so your friends may not help much",
            "Its link uses `ugc`, not dofollow (per HackerNoon, Sept 2026)",
            "A 24-hour launch on Pacific Time, which is hard from Europe or Asia",
          ],
          bestFor: "Makers with an existing community and a product people can try right away.",
        },
        {
          type: "h3",
          text: "IndieShip (ours)",
        },
        {
          type: "proscons",
          pros: [
            "Free launch live 7 days after you submit",
            "Premium is $9 for a launch today, 7 days featured and a dofollow link",
            "Approved automatically when your site opens; no curation lottery",
            "At most 10 launches a day",
          ],
          cons: [
            "A much smaller audience than Product Hunt",
            "A newer site, with no published DR",
            "Free launches need our badge for a dofollow link and a home page spot",
            "Free launches wait 7 days; only Premium goes live today",
          ],
          bestFor: "Makers who want a quick launch this week, a cheap guaranteed dofollow link, or a low-stakes test before Product Hunt.",
        },
        {
          type: "h2",
          text: "Who should pick which",
        },
        {
          type: "list",
          items: [
            "**Pick Product Hunt** if you have an email list, a following or a community, and you can give it a full day.",
            "**Pick IndieShip** if you have no audience yet, want to go live this week, or want a dofollow link without a top 3 race.",
            "**Pick both** if you can. Use IndieShip first to test your message, then Product Hunt for the big day.",
            "**Pick neither (yet)** if your product isn't live. Try BetaList, or see our [Product Hunt alternatives](/alternatives/product-hunt) for more options.",
          ],
        },
        {
          type: "h2",
          text: "Why many makers do both",
        },
        {
          type: "p",
          text: "The two sites do different jobs. Product Hunt gives you reach for one day. IndieShip gives you a quick, low-stakes launch and a lasting link. Doing both costs little, and the order is up to you.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Week 1: launch on IndieShip",
              text: "Go live in 7 days for free, or today with Premium. Our [step-by-step guide](/blog/how-to-launch-on-indieship) covers what to prepare.",
            },
            {
              title: "Fix what you learn",
              text: "Check your tagline with the [launch copy checker](/tools/launch-copy-checker), and fix the bugs early users find.",
            },
            {
              title: "Weeks 2 to 4: schedule Product Hunt",
              text: "Pick a day up to 30 days ahead with the [launch date planner](/tools/launch-date-planner). Tell your community the date and bring your first users along.",
            },
          ],
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "Is Product Hunt worth it?",
              a: "Yes, if you can bring people on launch day and your buyers are makers, developers or early adopters. It's free, so the main cost is your time. Without an audience, a smaller launch site first can help you test your message.",
            },
            {
              q: "How much does a Product Hunt launch cost?",
              a: "It's free. Product Hunt says launching and winning Product of the Day cost nothing. Ads are optional, start at $250, and can't run on your launch day.",
            },
            {
              q: "Is IndieShip free?",
              a: "Yes. A free launch goes live 7 days after you submit. Premium costs $9 one time and adds a launch today, 7 days featured and a guaranteed dofollow link.",
            },
            {
              q: "Does Product Hunt give a dofollow backlink?",
              a: "Not as far as we know. Product Hunt blocked our own check, but HackerNoon found in September 2026 that its link to your site uses `ugc`. Launch there for visitors and feedback, not for the link.",
            },
            {
              q: "Can I launch on IndieShip and Product Hunt on the same day?",
              a: "You can, but it splits your attention. Most makers do better a week or more apart, so they can answer comments on each launch.",
            },
            {
              q: "Which is better for a developer tool?",
              a: "Both work, but also look at Show HN and DevHunt, which are built for developers. Our [Product Hunt alternatives](/alternatives/product-hunt) page compares them.",
            },
          ],
        },
        {
          type: "related",
          title: "More launch planning",
          links: [
            {
              href: "/alternatives/product-hunt",
              label: "Alternatives",
              text: "15 Product Hunt alternatives, with prices checked December 2026",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks?",
            },
            {
              href: "/tools/launch-checklist",
              label: "Free tool",
              text: "Launch checklist: everything to prepare",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "betalist",
    name: "BetaList",
    url: "https://betalist.com",
    domain: "betalist.com",
    oneLiner:
      "A paid, hand-reviewed showcase of new tech startups, built for waitlists and betas as well as new live products, that features around 20 startups a day.",
    checked: "2026-12-20",
    facts: [
      {
        label: "Cost to launch",
        platform:
          "Paid only, one time. No free option. Prices show only after you sign in, so we couldn't check them.",
        indieship: "Free launch, or Premium for $9 one time (listed at $29, code LAUNCH19).",
      },
      {
        label: "Paid extras",
        platform:
          "Three plans (Lite, Standard, Premium) that differ in speed and newsletter spot. Boost for featured startups: $99 a week or $199 a month.",
        indieship:
          "Premium $9: live today, 7 days featured on the home page, PREMIUM tag. Ads from $19 a week.",
      },
      {
        label: "When you go live",
        platform:
          "After review. Lite: within about 14 days. Standard: about 3 days. Premium: about 1 day (BetaList's own targets).",
        indieship:
          "Free: 7 days after you submit. Premium: today, or any day in the next 30 (00:00 UTC).",
      },
      {
        label: "Review",
        platform:
          "A person reviews every paid submission. Not picked: full, automatic refund. No refund once featured.",
        indieship:
          "Free launches whose website opens are approved by an automatic check every 15 minutes. Instant with our badge.",
      },
      {
        label: "What it accepts",
        platform:
          "Waitlists, betas and live tech products new to its readers. Needs your own domain and a custom landing page.",
        indieship:
          "Any product whose website opens. Built for launching a product people can use now.",
      },
      {
        label: "Backlink to your site",
        platform:
          "Visit website button has no nofollow, but goes through a 301 redirect on betalist.com (5 listings we checked).",
        indieship:
          "Premium: dofollow. Free: dofollow once our badge is on your site, otherwise nofollow.",
      },
      {
        label: "Ranking",
        platform:
          "No daily vote race. Its team picks who is featured; Trending and newsletter picks depend on popularity.",
        indieship: "Votes only. At most 10 launches a day, up to 3 of them Premium.",
      },
      {
        label: "Audience",
        platform:
          "500,000+ pageviews a month and a 70,000+ newsletter (its own figures; its home page says 88,000+).",
        indieship:
          "Much smaller and newer: 118 launches in the last 30 days, per our home page.",
      },
      {
        label: "Best for",
        platform:
          "Tech startups with a waitlist or beta, a custom landing page and no big press yet.",
        indieship: "A quick, low-effort launch this week and a cheap, guaranteed dofollow link.",
      },
    ],
    alternatives: {
      title: "BetaList Alternatives: 14 Places to Launch in 2026",
      description:
        "14 BetaList alternatives for waitlists, betas and new products, compared on price, wait and link type. Checked December 2026, with pros, cons and a beta plan.",
      intro:
        "The best BetaList alternatives depend on your stage. For a beta people can try, use Show HN (free, instant) and PitchWall (free plan, takes betas). For a quick review, Launching Next has a free queue and a $99 fast option. When your product is live, IndieShip (our own platform) launches it free in 7 days. Below are 14 options checked in December 2026, plus a plan for launching a beta.",
      body: [
        {
          type: "callout",
          title: "IndieShip is our own platform",
          text: "You're reading this on IndieShip, a daily launch site we run. It's in this list with its real limits: a much smaller audience, a newer site, free launches that need [our badge](/badges) for a dofollow link, and launches built for products people can use now, not waitlists. Every other fact here comes from each platform's own pages or a named source.",
        },
        {
          type: "h2",
          text: "Why makers look for BetaList alternatives",
        },
        {
          type: "p",
          text: "BetaList is one of the few sites built for startups that aren't fully live yet. It still works for many founders. But a few things push makers to look around:",
        },
        {
          type: "list",
          items: [
            "**There's no free option anymore.** Its FAQ says every submission is paid, with a one-time fee.",
            "**You can't see the price first.** Plans and prices only appear after you enter your site and sign in. We didn't create an account, so we couldn't check them.",
            "**Paying doesn't guarantee a spot.** A person reviews every paid submission. If you're not picked, you get a full refund, but no specific feedback, per its FAQ.",
            "**The rules are strict.** You need your own domain and a distinct landing page. Hosted builders like Carrd and LaunchRock, free subdomains like vercel.app, and app store links are on its list of common reasons to say no.",
            "**It's for tech startups only.** Blogs, courses, newsletters, online stores and agencies don't fit, per its criteria page.",
            "**You get one or two chances.** Each startup can be featured at most twice: once before launch and once at launch.",
          ],
        },
        {
          type: "image",
          src: "/images/betalist/betalist-criteria.jpg",
          alt: "BetaList submission criteria page listing a pre-launch waitlist, a beta and a little-known live product as good fits",
          width: 1440,
          height: 900,
          caption: "BetaList submission criteria, December 2026",
        },
        {
          type: "h2",
          text: "Quick picks by situation",
        },
        {
          type: "list",
          items: [
            "**You only have a waitlist page:** BetaList is still the clearest fit. For free, post your build story on Indie Hackers or in communities for your niche, and add a SideProjectors listing.",
            "**You have a beta people can try:** Show HN (free, instant) for technical products, and PitchWall, which says beta and alpha products are welcome.",
            "**You want a free listing and can wait:** PitchWall (at least 30 days) or Uneed (about 10 months right now).",
            "**You want a quick decision for a fixed price:** Launching Next reviews free submissions daily, and $99 gets you considered within 1 business day.",
            "**Your product is live and you want to launch this week:** IndieShip (ours) is free in 7 days, or $9 to go live today with a dofollow link.",
            "**You built a developer tool:** Show HN and DevHunt.",
            "**You're ready for your big public launch:** Product Hunt. It's free and has the biggest audience.",
          ],
        },
        {
          type: "h2",
          text: "14 BetaList alternatives compared",
        },
        {
          type: "table",
          head: ["Platform", "Free option", "Paid price", "Free wait", "Link type", "Best for"],
          rows: [
            ["[IndieShip](/submit) (ours)", "Yes", "Premium $9 (listed $29, code LAUNCH19)", "7 days", "Mixed: dofollow with our badge or Premium", "A live product, launched this week"],
            ["[Hacker News (Show HN)](https://news.ycombinator.com/show)", "Yes", "None", "Instant", "Mixed: plain link on posts with about 15+ points", "Betas people can try right now"],
            ["[Indie Hackers](https://www.indiehackers.com/)", "Yes (community posts)", "None", "Instant", "Nofollow (per HackerNoon, Sept 2026)", "Build-in-public stories"],
            ["Reddit communities", "Yes", "None", "Instant", "Not checked (Reddit blocked our check)", "Feedback from a niche audience"],
            ["[PitchWall](https://pitchwall.co/)", "Yes", "Pro $49, Premium $99", "At least 30 days", "Mixed: says dofollow; 3 of 10 listings we checked were", "Betas and early products"],
            ["[Launching Next](https://www.launchingnext.com/)", "Yes", "$99 to be considered within 1 business day", "Reviewed daily, no promise", "Nofollow (3 of 3 we checked)", "One more free listing, little effort"],
            ["[SideProjectors](https://www.sideprojectors.com/)", "Yes (basic listing)", "None seen", "Reviewed", "nofollow ugc (2 of 2 we checked)", "Side projects, even before launch"],
            ["[Uneed](https://www.uneed.best/)", "Yes", "$19.99 fast-track, $39.99 skip the line", "Months (309 days on Dec 21, 2026, per Uneed)", "Mixed: upvote score or paid plan", "Makers who can bring upvotes"],
            ["[Product Hunt](https://www.producthunt.com/)", "Yes", "None (ads only)", "Any day from tomorrow to 30 days ahead", "ugc (per HackerNoon, Sept 2026)", "Your big public launch day"],
            ["[DevHunt](https://devhunt.org/)", "Free listing", "$49 launch", "No launch week on the free listing", "Mixed: paid launch is dofollow", "Developer tools"],
            ["[Fazier](https://fazier.com/)", "Yes, with its badge", "Lite $29, Premium $49 (sale)", "Within 30 days", "Dofollow", "A free dofollow link for a badge"],
            ["[LaunchIt](https://launchit.fast/)", "Yes, with a link back", "Premium $19.99 (sale; $24.99 regular)", "About 2 months", "Dofollow", "A permanent listing if you can wait"],
            ["[Microlaunch](https://microlaunch.net/)", "No free plan on its submit page", "From $39 with a discount code ($49 regular)", "No free plan", "Dofollow", "A paid launch on a site that states DR 65+"],
            ["[AlternativeTo](https://alternativeto.net/)", "Yes", "Paid priority review", "Not stated", "Nofollow (per its FAQ)", "People replacing an app they know"],
          ],
          note: "Prices checked December 19 to 20, 2026. Sale prices can end at any time. Link types come from our December 19 to 20 checks of real listings, unless a source is named. Peerlist Launchpad blocked our check, so it isn't in the table. DR (Domain Rating) is a 0 to 100 score from the SEO tool Ahrefs; we only quote what a platform states about itself.",
        },
        {
          type: "p",
          text: "Want the full link check, with 25 platforms and how we tested them? See [which launch platforms give dofollow backlinks](/blog/launch-platforms-dofollow-backlinks).",
        },
        {
          type: "h2",
          text: "The best BetaList alternatives, one by one",
        },
        {
          type: "h3",
          text: "1. PitchWall",
        },
        {
          type: "p",
          text: "PitchWall, formerly BetaPage, is a discovery site for AI tools, SaaS products and tech startups. Its FAQ says you don't need to be fully launched: beta and alpha products are welcome. But it won't take a landing page with no working demo or product behind it.",
        },
        {
          type: "image",
          src: "/images/betalist/pitchwall-submit.jpg",
          alt: "PitchWall submit page with its stated audience numbers and three plans: Free, Premium at $99 and Pro at $49",
          width: 1440,
          height: 900,
          caption: "PitchWall submit page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, Pro $49 (about a 2-week wait), or Premium $99 (your chosen date, as early as tomorrow)",
            "**Free wait:** at least 30 days, then 1 day on its home page",
            "**Link type:** every plan says dofollow, but only 3 of the 10 listings we checked on December 19 had one",
            "**Audience (its own figures):** 500,000+ monthly visitors and 50,000+ newsletter subscribers, per its submit page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "A free plan with a real day on its home page",
            "Takes beta and alpha products, not only finished ones",
            "Pro at $49 cuts the wait to about 2 weeks",
            "Every submission is reviewed by hand, per its FAQ",
          ],
          cons: [
            "Free listings wait at least 30 days",
            "A waitlist page with no working product doesn't qualify",
            "Most listings we checked were nofollow, despite what the plans say",
            "Its pages disagree on newsletter size: 50,000+ on the submit page, 45K+ in the FAQ",
          ],
          bestFor: "Betas and early products that want a free listing and can wait a month.",
        },
        {
          type: "h3",
          text: "2. Launching Next",
        },
        {
          type: "p",
          text: "Launching Next is a long-running showcase of new startups and side projects. It says it's home to more than 45,000 of them. Submitting is free, and its team reviews submissions every day.",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or a $99 upgrade to be considered for publication within 1 business day",
            "**Review:** you only get an email if your startup is published",
            "**Link type:** nofollow on all 3 listings we checked (December 19)",
            "**Audience (its own figures):** a weekly newsletter it says reaches 5,000+ founders",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free to submit",
            "Submissions are reviewed every day",
            "A clear $99 option if you need a fast answer",
          ],
          cons: [
            "Nofollow links on every listing we checked",
            "Free submissions aren't promised a spot",
            "The $99 buys a faster review, not a sure listing",
          ],
          bestFor: "Founders who want one more free listing for a few minutes of work.",
        },
        {
          type: "h3",
          text: "3. Hacker News (Show HN)",
        },
        {
          type: "p",
          text: "Show HN is a section of Hacker News for things people built and others can try. Its rules are clear for beta makers: sign-up pages and landing pages don't count. If people can try your beta, it's a great place for honest feedback.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/hacker-news-show.jpg",
          alt: "Hacker News Show HN page listing projects with their points and comment counts",
          width: 1440,
          height: 900,
          caption: "Hacker News Show page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free",
            "**Time to go live:** instant, as soon as you post",
            "**Link type:** mixed. In our sample of 27 posts, posts with 13 points or fewer had `nofollow`, and posts with 15 or more had a plain link.",
            "**Rules:** early-stage work is fine, ideally with no sign-up wall. Asking friends to upvote is not allowed (per the Show HN guidelines).",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free, with no queue",
            "Its rules say the community is fine with early-stage work",
            "A large technical audience that gives direct feedback",
            "Posts with 15+ points had a plain link in our sample",
          ],
          cons: [
            "Waitlists and landing pages are off topic",
            "Most posts get few points and drop off the page quickly",
            "A sign-up wall means less feedback, per its own guidelines",
          ],
          bestFor: "Public betas of developer tools and technical products people can try right away.",
        },
        {
          type: "h3",
          text: "4. Uneed",
        },
        {
          type: "p",
          text: "Uneed is a daily launch platform with a strong indie maker community. The free launch is real, but the wait is long and the dofollow link depends on your upvote score.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/uneed-home.jpg",
          alt: "Uneed home page with a launch countdown and today's best products",
          width: 1440,
          height: 900,
          caption: "Uneed home page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free (Join the line), $19.99 (Fast-track, about 14 days), $39.99 (Skip the line, pick your date)",
            "**Free wait:** about 10 months (309 days for products added Dec 21, 2026, per Uneed)",
            "**Link type:** free needs an upvote score of 20 for dofollow; Fast-track needs 10; Skip the line is guaranteed",
            "**Audience (its own figures):** 200K monthly visitors and 34,000+ newsletter subscribers, per its pricing page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "A real free launch day",
            "Clear, public score rules for the backlink",
            "Large stated audience for an indie launch site",
            "Skip the line guarantees a dofollow link",
          ],
          cons: [
            "Free launches wait about 10 months right now (309 days on Dec 21, 2026)",
            "A free dofollow link needs an upvote score of 20",
            "The guaranteed link costs $39.99",
          ],
          bestFor: "Makers with a community who can plan 2 months ahead, or who are happy to pay $39.99.",
        },
        {
          type: "h3",
          text: "5. IndieShip (our own platform)",
        },
        {
          type: "p",
          text: "IndieShip is the site you're on. It runs daily launches with at most 10 products a day, so each one gets seen. It's built for launching a product people can use now, so it fits the day your beta opens to everyone better than the waitlist stage.",
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-pricing.jpg",
          alt: "IndieShip pricing page showing the free launch at $0 and the Premium launch at $9, listed at $29",
          width: 1440,
          height: 900,
          caption: "IndieShip pricing page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $9 one time (listed at $29, launch code LAUNCH19). See [pricing](/pricing).",
            "**Time to go live:** free launches go live 7 days after you submit. Premium goes live today or on a day you pick.",
            "**Review:** an automatic check runs every 15 minutes and approves free launches whose website opens.",
            "**Link type:** Premium is dofollow. Free launches are dofollow once [our badge](/badges) is on your site, otherwise nofollow.",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free launch in 7 days, one of the shorter free waits in this list",
            "$9 Premium is one of the cheapest guaranteed dofollow links we found",
            "A direct link to your site, with no redirect",
            "At most 10 launches a day, so you're not one of hundreds",
          ],
          cons: [
            "A much smaller audience: 118 launches in the last 30 days, per our home page",
            "A newer site, with no published DR",
            "Free launches without our badge are nofollow and stay off the home page lists",
            "Built for live products; a waitlist page gives visitors nothing to try",
          ],
          bestFor: "Makers whose product is live and who want a quick launch this week and a $9 dofollow link. Our [launch guide](/blog/how-to-launch-on-indieship) walks you through it.",
        },
        {
          type: "h3",
          text: "6. SideProjectors",
        },
        {
          type: "p",
          text: "SideProjectors is a place to show off, buy and sell side projects. Listings can be at an early stage: on its home page we saw a project for sale marked as pre-launch.",
        },
        {
          type: "list",
          items: [
            "**Price:** free basic listing",
            "**Link type:** `nofollow ugc` on both listings we checked (December 19)",
            "**Audience:** developers and entrepreneurs, per its home page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free basic listing",
            "Early-stage projects fit in",
            "Doubles as a marketplace if you ever want to sell",
          ],
          cons: [
            "`nofollow ugc` links on both listings we checked",
            "Aimed at developers and entrepreneurs, not a wide consumer audience",
          ],
          bestFor: "Side projects that want a free extra listing, even before launch.",
        },
        {
          type: "h3",
          text: "7. Product Hunt",
        },
        {
          type: "p",
          text: "Product Hunt is the biggest launch site, and it's free. It's not a waitlist site. Launch there when people can use your product, and bring your waitlist with you on the day.",
        },
        {
          type: "list",
          items: [
            "**Price:** free; ads are optional and can't run on your launch day",
            "**Time to go live:** 12:01 AM Pacific Time on a day you pick, from tomorrow up to 30 days ahead",
            "**Link type:** `ugc`, not dofollow (per HackerNoon, Sept 2026); Product Hunt blocked our own check",
            "**Audience (its own figure):** millions of visitors a day, per its advertising help page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free to launch and to win Product of the Day",
            "By far the largest launch audience",
            "You can launch again with each major update",
          ],
          cons: [
            "Featuring on the home page is an editorial choice, with no guarantee",
            "A 24-hour launch on Pacific Time, which is hard from Europe or Asia",
            "Its link uses `ugc`, not dofollow (per HackerNoon)",
          ],
          bestFor: "Your main public launch, once you have a waitlist or community to bring. See our [Product Hunt alternatives](/alternatives/product-hunt) and [IndieShip vs Product Hunt](/vs/product-hunt) pages.",
        },
        {
          type: "h3",
          text: "Also worth a look",
        },
        {
          type: "list",
          items: [
            "**Indie Hackers:** post the story of what you're building and link your waitlist. Free and instant; the link is nofollow, per HackerNoon. Its site blocked our check today.",
            "**Reddit communities:** subreddits for your niche or for makers. Rules on self-promotion differ in each one, so read them first. Reddit blocked our check, so we have no link data.",
            "**DEV Community (#showdev):** a post about what you're building. Both posts we checked had plain links.",
            "**DevHunt:** a weekly launch for developer tools. Free listing, or a $49 launch with a dofollow link, per its FAQ.",
            "**Fazier and LaunchIt:** free dofollow links if you add their badge or a link back. Free waits are up to 30 days and about 2 months.",
            "**Microlaunch and AlternativeTo:** paid launches from $39 with a code, and free listings next to the apps you replace (nofollow, per its FAQ).",
            "**Peerlist Launchpad:** its site blocked our check, so we can't share facts about it.",
          ],
        },
        {
          type: "p",
          text: "Filling in all these forms takes hours. Read [whether directory submissions are worth it](/blog/are-directory-submissions-worth-it) first. If you'd rather hand it off, our [directory submission service](/directory-submission) lists your product by hand: 30+ directories for $49, 50+ for $99 or 100+ for $149.",
        },
        {
          type: "h2",
          text: "When BetaList is still the right choice",
        },
        {
          type: "p",
          text: "BetaList does something few others do well. Its criteria page names a pre-launch landing page with a waitlist as a good fit. Most alternatives in this list want a product people can try.",
        },
        {
          type: "list",
          items: [
            "**It takes pure waitlists.** Show HN doesn't, and PitchWall wants a working demo. BetaList welcomes a waitlist page.",
            "**No loss if you're rejected.** You pay first, but a startup that isn't picked gets a full, automatic refund.",
            "**A second chance at launch.** You can be featured once before launch and once at launch, a few weeks apart.",
            "**A stated audience of early adopters.** It says it gets 500,000+ pageviews a month and has a 70,000+ newsletter. Its home page sign-up box says 88,000+.",
            "**Its link reaches your site.** On the 5 listings we checked, the Visit website button had no nofollow and used a permanent (301) redirect to the startup's site. BetaList says this passes link value.",
          ],
        },
        {
          type: "image",
          src: "/images/betalist/betalist-home.jpg",
          alt: "BetaList home page showing today's featured startups and a list of startups new today",
          width: 1440,
          height: 900,
          caption: "BetaList home page, December 2026",
        },
        {
          type: "p",
          text: "Pick BetaList if you're a tech startup with a custom landing page on your own domain, a clear way to sign up, and no big press yet. Our [IndieShip vs BetaList](/vs/betalist) page compares it with our platform side by side.",
        },
        {
          type: "h2",
          text: "A simple plan for launching a beta across platforms",
        },
        {
          type: "p",
          text: "Most makers don't pick one site. They match each site to a stage of the product. Here's a plan you can copy. The [launch date planner](/tools/launch-date-planner) helps you pick the days.",
        },
        {
          type: "steps",
          items: [
            {
              title: "First: build a real landing page",
              text: "Use your own domain and a clear sign-up form. Write a one-line pitch that says what the product does, not a slogan. Test it with the [launch copy checker](/tools/launch-copy-checker).",
            },
            {
              title: "Waitlist stage: BetaList and your story",
              text: "Apply to BetaList and pick the speed you need. Post your build story on Indie Hackers and in one or two niche communities. Add a free SideProjectors listing.",
            },
            {
              title: "Beta stage: let people try it",
              text: "Once people can sign in, post a Show HN if it's technical. Submit to PitchWall and Launching Next. Join Uneed's free line now, since it takes 50+ days.",
            },
            {
              title: "Public launch: go live",
              text: "Launch on IndieShip (free in 7 days, or $9 today) to test your message. A week or more later, run your Product Hunt launch. If BetaList featured you before launch, you can apply again for a launch feature.",
            },
            {
              title: "After launch: follow up",
              text: "Email your waitlist, add launch badges to your site, and check that every listing links to the right page. Our [launch checklist](/tools/launch-checklist) keeps track of the rest.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: "Don't fake sign-ups or upvotes",
          text: "Show HN rules ban asking friends to upvote, and Product Hunt says fake votes can get your account banned. Ask people to try your product and tell you what they think.",
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "Is BetaList free?",
              a: "No. BetaList's FAQ says every submission is paid, with a one-time fee. If its team doesn't pick your startup, you get a full refund automatically.",
            },
            {
              q: "What is the best free alternative to BetaList?",
              a: "It depends on your stage. For a waitlist, share your story on Indie Hackers and in niche communities. For a beta people can try, Show HN is free and instant, and PitchWall has a free plan with at least a 30-day wait.",
            },
            {
              q: "Where can I launch a waitlist or pre-launch page?",
              a: "BetaList names a pre-launch page with a waitlist as a good fit. Show HN rules out sign-up pages, and PitchWall wants a working demo. Community posts and SideProjectors also work at this stage.",
            },
            {
              q: "How long does BetaList take?",
              a: "It depends on the plan. BetaList says Lite features you within about 14 days, Standard within about 3 days and Premium within about 1 day. All of them come after a review.",
            },
            {
              q: "Does BetaList give a dofollow backlink?",
              a: "Its Visit website button has no nofollow, but it goes through a 301 redirect on betalist.com before reaching your site. BetaList says that passes link value. Some SEO tools show the BetaList address instead of yours.",
            },
            {
              q: "Can I list my startup on BetaList and other sites?",
              a: "Yes, and most makers use several sites. BetaList wants startups most of its readers haven't seen yet, so apply there early, before any big press.",
            },
            {
              q: "Is IndieShip a BetaList alternative?",
              a: "Partly. IndieShip (our own platform) is built for launching a product people can use now, not a waitlist. Many makers can use BetaList in beta and IndieShip at public launch.",
            },
          ],
        },
        {
          type: "related",
          title: "Keep planning your launch",
          links: [
            {
              href: "/vs/betalist",
              label: "Comparison",
              text: "IndieShip vs BetaList: cost, timing and backlinks side by side",
            },
            {
              href: "/alternatives/product-hunt",
              label: "Alternatives",
              text: "15 Product Hunt alternatives, with prices checked December 2026",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks? We checked 25",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
          ],
        },
      ],
    },
    vs: {
      title: "IndieShip vs BetaList: Cost, Timing and Links",
      description:
        "IndieShip vs BetaList compared: price, review, wait times, backlinks and audience. Facts checked on both sites in December 2026, with honest pros and cons.",
      intro:
        "BetaList is paid only, reviews every startup by hand and is built for waitlists, betas and new products. IndieShip, our own platform, is much smaller and built for launching a live product: free in 7 days, or $9 for a launch today with a dofollow link.",
      verdict:
        "Pick BetaList if you have a waitlist or beta and want early adopters, and you're fine paying for a reviewed spot. Pick IndieShip when your product is live and you want a quick, cheap launch with a guaranteed dofollow link; many makers can use both, in that order.",
      body: [
        {
          type: "callout",
          title: "We run IndieShip",
          text: "This comparison is written by the IndieShip team, so read it with that in mind. We give BetaList its real strengths and IndieShip its real limits. BetaList facts come from its own FAQ, criteria, advertising and submission pages, checked December 20, 2026.",
        },
        {
          type: "h2",
          text: "How each one works",
        },
        {
          type: "h3",
          text: "BetaList: a reviewed feature for new startups",
        },
        {
          type: "list",
          items: [
            "You enter your website, then sign in or create an account. You can also let a coding agent draft the submission, but you still pick the plan and pay.",
            "You choose a plan and pay. Then a person on its editorial team reviews your startup and emails you a decision.",
            "If you're accepted, you're featured on your plan's timeline. BetaList says it features around 20 startups a day.",
            "Popular startups can reach its Trending section and newsletter. Faster plans are guaranteed a newsletter spot.",
            "Each startup can be featured up to twice: once before launch and once at launch.",
          ],
        },
        {
          type: "image",
          src: "/images/betalist/betalist-home.jpg",
          alt: "BetaList home page showing today's featured startups and a list of startups new today",
          width: 1440,
          height: 900,
          caption: "BetaList home page, December 2026",
        },
        {
          type: "h3",
          text: "IndieShip: smaller daily launches",
        },
        {
          type: "list",
          items: [
            "You [submit your product](/submit) with a link, a tagline and images.",
            "A free launch goes live 7 days after you submit. An automatic check every 15 minutes approves it if your website opens.",
            "A Premium launch ($9) goes live as soon as you pay, or on any day in the next 30.",
            "At most 10 products launch each day, and up to 3 of them are Premium.",
            "Launches compete for Product of the Day, Week and Month by votes.",
          ],
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-home.jpg",
          alt: "IndieShip home page with the headline Launch today and a Launch your product button",
          width: 1440,
          height: 900,
          caption: "IndieShip home page, December 2026",
        },
        {
          type: "h2",
          text: "IndieShip vs BetaList on cost",
        },
        {
          type: "p",
          text: "**BetaList is paid only.** Its FAQ says every submission costs a one-time fee, with no free option. Prices only appear after you enter your site and sign in. We didn't create an account, so we couldn't check them. Blogs list different numbers, so trust the form, not a blog.",
        },
        {
          type: "p",
          text: "BetaList has three plans: Lite, Standard and Premium. They differ in how fast you're featured and whether a newsletter spot is guaranteed. Featured startups can also buy a Boost: $99 for a week or $199 a month for a home page and newsletter spot. A full sponsorship costs $4,999 a month.",
        },
        {
          type: "image",
          src: "/images/betalist/betalist-advertise.jpg",
          alt: "BetaList advertising page showing Sponsorship at $4,999 a month and Boost from $99 a week",
          width: 1440,
          height: 900,
          caption: "BetaList advertising page, December 2026",
        },
        {
          type: "p",
          text: "**IndieShip is free, with a $9 option.** Premium costs $9 one time, listed at $29 with the launch code LAUNCH19. It buys a launch today, 7 days featured on the home page, a PREMIUM tag and a permanent dofollow link. See [pricing](/pricing).",
        },
        {
          type: "p",
          text: "BetaList has one real money-back point in its favor: if its team turns you down, you get a full refund automatically. It can take 5 to 10 business days to reach you, per its FAQ. Once you're featured, there are no refunds.",
        },
        {
          type: "h2",
          text: "Timing: when you go live",
        },
        {
          type: "list",
          items: [
            "**BetaList Lite:** featured within about 14 days, per BetaList.",
            "**BetaList Standard:** within about 3 days.",
            "**BetaList Premium:** within about 1 day.",
            "**BetaList newsletter:** at least 24 hours after you're featured, so it can see which startups are popular.",
            "**IndieShip free:** 7 days after you submit, or the first day after that with room.",
            "**IndieShip Premium:** 00:00 UTC on your day, or right away if you pick today.",
          ],
        },
        {
          type: "p",
          text: "BetaList's times are targets, not promises, because every submission is reviewed first. You can upgrade to a faster plan from your dashboard after you submit.",
        },
        {
          type: "h2",
          text: "Review: who gets in",
        },
        {
          type: "p",
          text: "BetaList is picky. Its FAQ says thousands of startups apply each month. Its criteria page asks for a tech startup that is new to its readers, on its own domain, with a distinct landing page and a clear way to sign up.",
        },
        {
          type: "list",
          items: [
            "**Good fits:** a pre-launch page with a waitlist, a private or public beta, or a live product with little exposure.",
            "**Not a fit:** blogs, courses, books, newsletters, online stores, agencies and widely known products.",
            "**Landing pages it turns down:** untouched templates, hosted builders like Carrd, free subdomains like vercel.app, and app store links instead of a real page.",
            "**If you're rejected:** no specific feedback, but you can improve and send it again.",
          ],
        },
        {
          type: "image",
          src: "/images/betalist/betalist-criteria.jpg",
          alt: "BetaList submission criteria page listing a pre-launch waitlist, a beta and a little-known live product as good fits",
          width: 1440,
          height: 900,
          caption: "BetaList submission criteria, December 2026",
        },
        {
          type: "p",
          text: "IndieShip doesn't judge taste. Our automatic check approves a free launch if your website opens, and [our badge](/badges) makes it instant. That means you will get in, but no editor vouches for you. And a launch works best when visitors can try the product, not just join a list.",
        },
        {
          type: "h2",
          text: "Backlinks and SEO",
        },
        {
          type: "p",
          text: "A backlink is a link from another site to yours. A dofollow link is a normal link that can pass ranking value. A `nofollow` link asks Google not to count it, though Google treats this as a hint.",
        },
        {
          type: "list",
          items: [
            "**BetaList:** we checked 5 listings on December 20, 2026. Both Visit website buttons on each page had no `rel` attribute, so no nofollow. They point to a betalist.com address that answers with a permanent 301 redirect to the startup's site, with `ref` and `utm` tags added. The screenshot links on the same pages were `nofollow`.",
            "**What BetaList says:** permanent redirects pass link value, and it's a DR 76 site (its own figure). Some SEO tools may show the BetaList address instead of yours.",
            "**IndieShip Premium:** a permanent, direct dofollow link. We checked a live Premium listing on December 19, 2026, and it had a plain link.",
            "**IndieShip free:** nofollow by default, and dofollow once [our badge](/badges) is on your site.",
          ],
        },
        {
          type: "p",
          text: "In short, both can give you a followed link. BetaList's comes with a paid, reviewed listing and goes through a redirect. IndieShip's is a direct link for $9, or free with our badge. Our [dofollow check of 25 platforms](/blog/launch-platforms-dofollow-backlinks) has the details.",
        },
        {
          type: "h2",
          text: "Audience and traffic",
        },
        {
          type: "p",
          text: "BetaList has the bigger stated audience. Its FAQ and advertising page say 500,000+ pageviews a month and a 70,000+ newsletter, and its home page sign-up box says 88,000+ subscribers. It says it has featured 24,000+ startups. These are its own figures; we couldn't check its traffic ourselves.",
        },
        {
          type: "p",
          text: "IndieShip is a small, new site. On December 20, 2026, our home page showed 107 launches in the last 30 days. Free launches without our badge don't appear in the home page lists; they're on their own page, in categories and in search. Expect a few visitors and some early feedback, not a flood.",
        },
        {
          type: "h2",
          text: "Pros and cons",
        },
        {
          type: "h3",
          text: "BetaList",
        },
        {
          type: "proscons",
          pros: [
            "Built for waitlists and betas, not only live products",
            "Full, automatic refund if you're not picked",
            "Can feature you twice: before launch and at launch",
            "Large stated audience: 500,000+ pageviews a month, per BetaList",
            "Its Visit website button has no nofollow (through a 301 redirect)",
          ],
          cons: [
            "No free option",
            "Prices only show after you sign in",
            "Strict rules: own domain, custom landing page, tech startups only",
            "No specific feedback if you're rejected",
          ],
          bestFor: "Tech startups with a waitlist or beta, a custom landing page and no big press yet.",
        },
        {
          type: "h3",
          text: "IndieShip (ours)",
        },
        {
          type: "proscons",
          pros: [
            "Free launch live 7 days after you submit",
            "Premium is $9 for a launch today, 7 days featured and a dofollow link",
            "Approved automatically when your site opens; no editorial gate",
            "A direct link, with no redirect",
          ],
          cons: [
            "A much smaller audience than BetaList's stated numbers",
            "A newer site, with no published DR",
            "Free launches need our badge for a dofollow link and a home page spot",
            "Free launches wait 7 days; only Premium goes live today",
            "Built for live products, not waitlists",
          ],
          bestFor: "Makers with a live product who want a quick launch this week and a cheap, guaranteed dofollow link.",
        },
        {
          type: "h2",
          text: "Who should pick which",
        },
        {
          type: "list",
          items: [
            "**Pick BetaList** if you have a waitlist or beta, a custom landing page on your own domain, and want early adopters to sign up.",
            "**Pick IndieShip** if your product is live, you want to go live this week, or you want a direct dofollow link for $9.",
            "**Pick both** if you can. Use BetaList while you're in beta, then IndieShip at public launch.",
            "**Pick neither (yet)** if you have no landing page. Build one first, then see our [BetaList alternatives](/alternatives/betalist) for free options.",
          ],
        },
        {
          type: "h2",
          text: "Using both: BetaList in beta, IndieShip at launch",
        },
        {
          type: "p",
          text: "The two sites fit different stages, so they don't compete. Here's a simple order.",
        },
        {
          type: "steps",
          items: [
            {
              title: "While you build: BetaList",
              text: "Put up a waitlist page on your own domain and apply. Pick a faster plan if you need sign-ups by a date.",
            },
            {
              title: "When the beta opens: tell your waitlist",
              text: "Email everyone who signed up. Fix the bugs they find, and check your tagline with the [launch copy checker](/tools/launch-copy-checker).",
            },
            {
              title: "Public launch: IndieShip",
              text: "Launch free in 7 days, or today with Premium. Our [step-by-step guide](/blog/how-to-launch-on-indieship) covers what to prepare. A few weeks after a pre-launch feature, you can also apply to BetaList again for a launch feature.",
            },
            {
              title: "Then: the bigger stages",
              text: "Plan your Product Hunt day with the [launch date planner](/tools/launch-date-planner). Our [IndieShip vs Product Hunt](/vs/product-hunt) page explains how that launch works.",
            },
          ],
        },
        {
          type: "p",
          text: "Want to be listed on many directories without filling in the forms? Our [directory submission service](/directory-submission) does it by hand, from $49 for 30+ directories.",
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "Is BetaList worth it?",
              a: "It can be, if you're a tech startup with a waitlist or beta and a custom landing page. You only end up paying if you're picked, since rejected startups get a full refund. Expect early adopters and feedback, not a flood of customers.",
            },
            {
              q: "How much does BetaList cost?",
              a: "BetaList doesn't publish its submission prices. They appear only after you enter your site and sign in, so we couldn't check them. Boosts for featured startups cost $99 a week or $199 a month.",
            },
            {
              q: "Is IndieShip free?",
              a: "Yes. A free launch goes live 7 days after you submit. Premium costs $9 one time and adds a launch today, 7 days featured and a guaranteed dofollow link.",
            },
            {
              q: "Does BetaList accept products that are already live?",
              a: "Yes, if most of its readers haven't seen them yet. Its criteria page lists waitlists, betas and live products with little exposure as good fits.",
            },
            {
              q: "Which gives a better backlink?",
              a: "Both can give a followed link. BetaList's goes through a 301 redirect on its own domain after a paid, reviewed listing. IndieShip Premium is a direct dofollow link for $9, and free launches need our badge for one.",
            },
            {
              q: "Can I use BetaList and IndieShip together?",
              a: "Yes. A common order is BetaList while you're in beta and IndieShip at public launch. Space them a few weeks apart so each one gets your attention.",
            },
          ],
        },
        {
          type: "related",
          title: "More launch planning",
          links: [
            {
              href: "/alternatives/betalist",
              label: "Alternatives",
              text: "14 BetaList alternatives, with prices checked December 2026",
            },
            {
              href: "/vs/product-hunt",
              label: "Comparison",
              text: "IndieShip vs Product Hunt: cost, speed and links",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks?",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "uneed",
    name: "Uneed",
    url: "https://www.uneed.best",
    domain: "uneed.best",
    oneLiner:
      "A daily launch board for tech products, run by one maker, ranked by community upvotes, with a free waiting line and paid options to pick your date.",
    checked: "2026-12-22",
    facts: [
      {
        label: "Cost to launch",
        platform:
          "Free waiting line, or paid: Fast-track $19.99 or Skip the line $39.99. Adding a product is free.",
        indieship: "Free launch, or Premium for $9 one time (listed at $29, code LAUNCH19).",
      },
      {
        label: "Paid extras",
        platform:
          "Relaunch $15. Uneed Pro $99 a year (one free Skip the line). Newsletter sponsor $249, review $197.",
        indieship:
          "Premium $9: live today, 7 days featured on the home page, PREMIUM tag. Ads from $19 a week.",
      },
      {
        label: "When you go live",
        platform:
          "Free: October 26, 2027 if you joined on December 21, 2026 (309 days, per Uneed). Fast-track: about 2 weeks. Skip the line: the day you pick.",
        indieship:
          "Free: 7 days after you submit. Premium: today, or any day in the next 30 (00:00 UTC).",
      },
      {
        label: "Review",
        platform:
          "Free submissions are moderated and can be declined. Paid launches are never declined, per Uneed.",
        indieship:
          "Free launches whose website opens are approved by an automatic check every 15 minutes. Instant with our badge.",
      },
      {
        label: "Backlink to your site",
        platform:
          "Free: dofollow from an upvote score of 20. Fast-track: from 10. Skip the line: always. 8 of 8 listings we checked had a plain link.",
        indieship:
          "Premium: dofollow. Free: dofollow once our badge is on your site, otherwise nofollow.",
      },
      {
        label: "Ranking",
        platform:
          "Upvote score: each vote counts with the voter's multiplier. Up to 50 free launches a day, plus every paid one.",
        indieship: "Votes only. At most 10 launches a day, up to 3 of them Premium.",
      },
      {
        label: "Audience",
        platform:
          "200K visitors a month and 34,000 newsletter subscribers, per Uneed. Its home page showed 159,041 visits this month.",
        indieship:
          "Much smaller and newer: 118 launches in the last 30 days, per our home page.",
      },
      {
        label: "Best for",
        platform:
          "Makers who can bring upvotes and either plan far ahead or pay $39.99 for a set date.",
        indieship: "A quick, low-effort launch this week and a cheap, guaranteed dofollow link.",
      },
    ],
    alternatives: {
      title: "Uneed Alternatives: 14 Places to Launch in 2026",
      description:
        "14 Uneed alternatives for makers who can't wait for its free line, compared on price, wait and link type. Checked December 2026, with pros, cons and a plan.",
      intro:
        "The best Uneed alternatives depend on why you're leaving. For a quick free launch, use Show HN (instant) or IndieShip, our own platform (live in 7 days). For the biggest audience, use Product Hunt, which is free. For a free dofollow link, LaunchIt and Fazier ask only for a link back. Below are 14 options checked in December 2026, plus a plan for using several of them.",
      body: [
        {
          type: "callout",
          title: "IndieShip is our own platform",
          text: "You're reading this on IndieShip, a daily launch site we run. It's in this list with its real limits: a much smaller audience and newsletter than Uneed, a newer site, and free launches that need [our badge](/badges) for a dofollow link. Every other fact here comes from each platform's own pages or a named source.",
        },
        {
          type: "h2",
          text: "Why makers look for Uneed alternatives",
        },
        {
          type: "p",
          text: "Uneed is a good launch site with an active indie community. Most makers who look elsewhere do it for one reason: the free waiting line. Here's what we found on Uneed's own pages on December 22, 2026.",
        },
        {
          type: "list",
          items: [
            "**The free line is now about 10 months long.** Uneed's own pricing guide says a product added on December 21, 2026 gets October 26, 2027 as its launch date. That's 309 days away. \"At least 50 days\" in its FAQ is the minimum, not the real wait.",
            "**Demand has jumped.** Uneed publishes its own launch numbers. In November 2026, 14,072 products joined the line, 6,728 were declined, and 939 launched and stayed published. Free launches are capped at 50 a day, so the line keeps growing.",
            "**A free launch needs votes to stay up.** You need an upvote score of 10 on launch day to stay published, and 20 for a dofollow link. Under 10, the product goes back to your dashboard and can't rejoin the free line.",
            "**Free submissions can be declined.** Uneed says it most often turns down products in categories it already gets dozens of each week. Paid launches are never declined.",
            "**Prices went up this year.** Skip the line went from $29.99 to $39.99 on October 21, 2026. Fast-track went from $14.99 to $19.99 on November 12, 2026, per Uneed.",
          ],
        },
        {
          type: "image",
          src: "/images/uneed/uneed-prices.jpg",
          alt: "Uneed's Is Uneed worth it page with a price table: free waiting line with an October 26, 2027 date, Fast-track at $19.99 and Skip the line at $39.99",
          width: 1440,
          height: 1340,
          caption: "Uneed's own price and waiting line page, December 2026",
        },
        {
          type: "h2",
          text: "Quick picks by situation",
        },
        {
          type: "list",
          items: [
            "**You want a free launch within a week:** IndieShip (ours) goes live 7 days after you submit. Show HN is instant if people can try your product.",
            "**You want the biggest audience for free:** Product Hunt. Pick any day from tomorrow up to 30 days ahead.",
            "**You want a free dofollow link without a vote race:** LaunchIt or Fazier (both ask for a link back from your site), or IndieShip with our badge.",
            "**You want a guaranteed dofollow link for little money:** IndieShip Premium ($9), LaunchIgniter Basic ($12) or OpenHunts Premium ($14.90).",
            "**You built a developer tool:** Show HN and DevHunt.",
            "**You like Uneed but can't wait 10 months:** stay with Uneed and pay. Fast-track ($19.99) gets a date in about 2 weeks.",
          ],
        },
        {
          type: "h2",
          text: "14 Uneed alternatives compared",
        },
        {
          type: "table",
          head: ["Platform", "Free option", "Paid price", "Free wait", "Link type", "Best for"],
          rows: [
            ["[Uneed](https://www.uneed.best/) (for reference)", "Yes", "$19.99 Fast-track, $39.99 Skip the line", "309 days (date given December 21)", "Mixed: upvote score or Skip the line", "Makers who can bring upvotes"],
            ["[IndieShip](/submit) (ours)", "Yes", "Premium $9 (listed $29, code LAUNCH19)", "7 days", "Mixed: dofollow with our badge or Premium", "A launch this week"],
            ["[Product Hunt](https://www.producthunt.com/)", "Yes", "None (ads only)", "Any day from tomorrow to 30 days ahead", "ugc (per HackerNoon, Sept 2026)", "Your big public launch day"],
            ["[Hacker News (Show HN)](https://news.ycombinator.com/show)", "Yes", "None", "Instant", "Mixed: plain link on posts with about 15+ points", "Developer tools people can try"],
            ["[LaunchIt](https://launchit.fast/)", "Yes, with a link back", "Premium $19.99 (sale; $24.99 regular)", "About 2 months", "Dofollow", "A free, permanent dofollow listing"],
            ["[Fazier](https://fazier.com/)", "Yes, with its badge", "Lite $29, Premium $49 (sale)", "Within 30 days", "Dofollow", "A free dofollow link for a badge"],
            ["[DevHunt](https://devhunt.org/)", "Free listing", "$49 launch", "No launch week on the free listing", "Mixed: paid launch is dofollow", "Developer tools"],
            ["[OpenHunts](https://openhunts.com/)", "Yes", "Premium $14.90 (listed $19)", "About 60 weeks (badge skips it)", "Mixed: top 3 or Premium", "A cheap paid link and 7 days featured"],
            ["[LaunchIgniter](https://launchigniter.com/)", "Yes", "Basic $12", "Not fixed", "Mixed: top 3 of the week or paid", "The cheapest guaranteed link we found"],
            ["[TinyLaunch](https://www.tinylaunch.com/)", "Yes", "Premium $39", "Not stated", "Mixed: top 3 or Premium", "Makers who can rally support"],
            ["[Microlaunch](https://microlaunch.net/)", "No free plan on its submit page", "From $39 with a discount code ($49 regular)", "No free plan", "Dofollow", "A paid launch with 30 days of visibility"],
            ["[PeerPush](https://peerpush.com/)", "Yes (queue)", "Standard $45", "Long, not stated", "Dofollow (3 of 3 we checked)", "A launch without a top 3 race"],
            ["[PitchWall](https://pitchwall.co/)", "Yes", "Pro $49, Premium $99", "At least 30 days", "Mixed: says dofollow; 3 of 10 listings we checked were", "Betas and early products"],
            ["[BetaList](https://betalist.com/)", "No", "Shown only after you sign in", "Depends on plan", "301 redirect, no nofollow", "Waitlists and betas"],
            ["[Indie Hackers](https://www.indiehackers.com/)", "Yes (community posts)", "None", "Instant", "Nofollow (per HackerNoon, Sept 2026)", "Build-in-public stories"],
          ],
          note: "Prices checked December 19 to 22, 2026. Uneed, IndieShip, OpenHunts, LaunchIt, LaunchIgniter, DevHunt, TinyLaunch, PeerPush, PitchWall and Microlaunch were re-checked on December 22. Sale prices can end at any time. Link types come from our December 19 to 22 checks of real listings, unless a source is named.",
        },
        {
          type: "p",
          text: "Want the full link check, with 25 platforms and how we tested them? See [which launch platforms give dofollow backlinks](/blog/launch-platforms-dofollow-backlinks).",
        },
        {
          type: "h2",
          text: "The best Uneed alternatives, one by one",
        },
        {
          type: "h3",
          text: "1. Product Hunt",
        },
        {
          type: "p",
          text: "Product Hunt is the biggest launch site, and launching is free. You pick your day, from tomorrow up to 30 days ahead. That alone solves the Uneed wait, but the launch day is harder work.",
        },
        {
          type: "list",
          items: [
            "**Price:** free; ads are optional and can't run on your launch day",
            "**Time to go live:** 12:01 AM Pacific Time on the day you pick",
            "**Link type:** `ugc`, not dofollow (per HackerNoon, Sept 2026); Product Hunt blocked our own check",
            "**Audience (its own figure):** millions of visitors a day, per its advertising help page",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free, and you choose the date",
            "By far the largest launch audience",
            "You can launch again with each major update",
          ],
          cons: [
            "Its team picks which launches are featured on the home page",
            "Votes from new accounts count for much less, per Product Hunt",
            "Its link uses `ugc`, not dofollow (per HackerNoon)",
            "A 24-hour day on Pacific Time, hard from Europe or Asia",
          ],
          bestFor: "Your main public launch, once you have a community to bring. See [IndieShip vs Product Hunt](/vs/product-hunt) for how that day works.",
        },
        {
          type: "h3",
          text: "2. Hacker News (Show HN)",
        },
        {
          type: "p",
          text: "Show HN is a section of Hacker News for things people built and others can try. It's free and instant, and the audience is mostly developers and technical founders.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/hacker-news-show.jpg",
          alt: "Hacker News Show HN page listing projects with their points and comment counts",
          width: 1440,
          height: 900,
          caption: "Hacker News Show page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free",
            "**Time to go live:** instant, as soon as you post",
            "**Link type:** mixed. In our sample of 27 posts, posts with 13 points or fewer had `nofollow`, and posts with 15 or more had a plain link.",
            "**Rules:** people must be able to try it, and asking friends to upvote is not allowed (per the Show HN rules)",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free, with no queue at all",
            "Direct, honest feedback from a technical audience",
            "Posts that do well get a plain link",
          ],
          cons: [
            "Landing pages and sign-up pages don't qualify",
            "Most posts get few points and drop off the page quickly",
            "Not a fit for consumer products with no technical angle",
          ],
          bestFor: "Developer tools, open source projects and technical products people can try without signing up.",
        },
        {
          type: "h3",
          text: "3. IndieShip (our own platform)",
        },
        {
          type: "p",
          text: "IndieShip is the site you're on. It runs daily launches with at most 10 products a day, so each one gets seen. Free launches go live 7 days after you submit, not months later. Rank comes from votes only.",
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-pricing.jpg",
          alt: "IndieShip pricing page showing the free launch at $0 and the Premium launch at $9, listed at $29",
          width: 1440,
          height: 900,
          caption: "IndieShip pricing page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $9 one time (listed at $29, launch code LAUNCH19 applied at checkout). See [pricing](/pricing).",
            "**Time to go live:** free launches go live 7 days after you submit. Premium goes live today or on a day you pick.",
            "**Review:** an automatic check runs every 15 minutes and approves free launches whose website opens.",
            "**Link type:** Premium is dofollow. Free launches are dofollow once [our badge](/badges) is on your site, otherwise nofollow. No upvote score is needed.",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Free launch in 7 days, against Uneed's 309-day free line",
            "$9 Premium is one of the cheapest guaranteed dofollow links we found",
            "No upvote target for the dofollow link or for staying published",
            "At most 10 launches a day, so you're not one of 50 or more",
          ],
          cons: [
            "A much smaller audience: 118 launches in the last 30 days, per our home page",
            "A much smaller newsletter than Uneed's 34,000 subscribers",
            "A newer site, with no published DR",
            "Free launches without our badge are nofollow and stay off the home page lists",
          ],
          bestFor: "Makers who want a quick, low-effort launch this week and a guaranteed dofollow link for $9. Our [launch guide](/blog/how-to-launch-on-indieship) walks you through it.",
        },
        {
          type: "h3",
          text: "4. LaunchIt (launchit.fast)",
        },
        {
          type: "p",
          text: "LaunchIt is a daily launch site with a large directory. Its FAQ says every listing gets a standard dofollow link that stays up, and all 8 listings we opened agreed.",
        },
        {
          type: "image",
          src: "/images/uneed/launchit-pricing.jpg",
          alt: "LaunchIt pricing page with a holiday sale banner showing Premium at $19.99, down from $24.99",
          width: 1440,
          height: 600,
          caption: "LaunchIt pricing page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $19.99 one time (holiday sale until January 1; $24.99 regular)",
            "**Free plan catch:** you must link to LaunchIt from your site before approval",
            "**Free wait:** the earliest free slot was about two months away when we checked; Premium can launch tomorrow",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Dofollow on all 8 listings we checked",
            "No upvote target: the link doesn't depend on votes",
            "The free listing is permanent, per its pricing page",
          ],
          cons: [
            "The free plan needs a link back from your site",
            "About 2 months wait on the free plan",
            "The sale price ends on January 1",
          ],
          bestFor: "Makers who want a free, permanent dofollow listing and can wait about 2 months, a lot less than Uneed's free line.",
        },
        {
          type: "h3",
          text: "5. Fazier",
        },
        {
          type: "p",
          text: "Fazier is a daily launch platform with reviews and a leaderboard. All 6 listings we checked had dofollow links.",
        },
        {
          type: "image",
          src: "/images/launch-platforms-dofollow-backlinks/fazier-home.jpg",
          alt: "Fazier home page with sponsored products and today's launches",
          width: 1440,
          height: 900,
          caption: "Fazier home page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free with its badge; Lite $29 and Premium $49 (sale prices, $39 and $69 regular)",
            "**Free wait:** reviewed and listed within 30 days",
            "**Link type:** dofollow on every listing we checked; Fazier states DR 86+ for Premium",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Dofollow on all 6 listings we checked",
            "Free launches are listed within 30 days",
            "Paid tiers let you publish now or pick a date",
          ],
          cons: [
            "The free tier needs Fazier's badge or a link on your site",
            "Prices are sale prices that can end",
          ],
          bestFor: "Makers fine with a badge who want a strong link without paying. We checked these prices on December 19.",
        },
        {
          type: "h3",
          text: "6. DevHunt",
        },
        {
          type: "p",
          text: "DevHunt is a weekly launch site and directory for developer tools. Every tool gets a free page; a paid launch adds a launch week, a newsletter spot and a dofollow link.",
        },
        {
          type: "list",
          items: [
            "**Price:** free listing, or a $49 launch with a week you choose",
            "**Link type:** free listings are nofollow; paid launches get a permanent dofollow link (per its FAQ)",
            "**Extras:** optional super boosts from $69 to $199 for your launch week",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Audience is only developers, so the fit is tight for dev tools",
            "You choose your launch week",
            "The $49 launch includes the newsletter and a dofollow link",
          ],
          cons: [
            "Free listings get no launch week and a nofollow link",
            "Not a fit for consumer or non-technical products",
          ],
          bestFor: "Developer tools, APIs and anything aimed at engineers.",
        },
        {
          type: "h3",
          text: "7. OpenHunts",
        },
        {
          type: "p",
          text: "OpenHunts is a weekly launch site. Every launch goes live at 8:00 AM UTC and stays featured on its home page for 7 days. Its free line is even longer than Uneed's, but its paid launch is cheap.",
        },
        {
          type: "image",
          src: "/images/uneed/openhunts-pricing.jpg",
          alt: "OpenHunts pricing page with a free launch and a queue of about 60 weeks, a Premium launch at $14.9 and a Highlight at $20 a week",
          width: 1440,
          height: 900,
          caption: "OpenHunts pricing page, December 2026",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Premium $14.90 a launch (listed at $19), checked December 22",
            "**Free wait:** about 60 weeks, 20 slots a week; adding its badge skips the line",
            "**Link type:** free launches get dofollow only in the top 3; Premium is guaranteed",
          ],
        },
        {
          type: "proscons",
          pros: [
            "Premium is cheap and launches the next Monday",
            "7 days on the home page, not one day",
            "Its badge lets free launches skip the line",
          ],
          cons: [
            "The free line is about 60 weeks without the badge",
            "Free launches need a top 3 spot for a dofollow link",
            "6 of the 13 listings we checked in December were nofollow",
          ],
          bestFor: "Makers who want a guaranteed link and a week of exposure for under $15.",
        },
        {
          type: "h3",
          text: "8. LaunchIgniter",
        },
        {
          type: "p",
          text: "LaunchIgniter runs weekly launches that start at 00:00 UTC on Monday and stay on its home page for 7 days. Its Basic plan was the cheapest guaranteed dofollow link in our December check.",
        },
        {
          type: "list",
          items: [
            "**Price:** free, or Basic $12 with a lifetime dofollow link",
            "**Free link rule:** only the top 3 products of each launch week get a dofollow link",
            "**DR (its own claim):** 76",
          ],
        },
        {
          type: "proscons",
          pros: [
            "$12 buys a lifetime dofollow link",
            "A full week on the home page",
            "Both listings we checked had dofollow links",
          ],
          cons: [
            "Free launches need a weekly top 3 spot for the link",
            "The free wait isn't fixed",
          ],
          bestFor: "Makers who mainly want a cheap, guaranteed backlink.",
        },
        {
          type: "h3",
          text: "Also worth a look",
        },
        {
          type: "list",
          items: [
            "**TinyLaunch:** free launches get a dofollow link in the top 3; Premium costs $39 and guarantees it.",
            "**Microlaunch:** paid only, from $39 with the code shown on its submit page ($49 regular), with 30 days of visibility. States DR 65+.",
            "**PeerPush:** a free queue that it says can be long, or Standard at $45 to launch right away. All 3 listings we checked were dofollow.",
            "**PitchWall:** a free plan with at least a 30-day wait, Pro $49 or Premium $99. It takes betas. Its plans say dofollow, but only 3 of the 10 listings we checked were. See our [BetaList alternatives](/alternatives/betalist) for more on it.",
            "**BetaList:** paid only, reviewed by hand, built for waitlists and betas. See [IndieShip vs BetaList](/vs/betalist).",
            "**Indie Hackers:** post the story of what you built. Free and instant; the link is nofollow, per HackerNoon.",
          ],
        },
        {
          type: "p",
          text: "Filling in all these forms takes hours. Read [whether directory submissions are worth it](/blog/are-directory-submissions-worth-it) first. If you'd rather hand it off, our [directory submission service](/directory-submission) lists your product by hand: 30+ directories for $49, 50+ for $99 or 100+ for $149.",
        },
        {
          type: "h2",
          text: "When Uneed is still the right choice",
        },
        {
          type: "p",
          text: "The long line is a sign of how many makers want a Uneed launch. There are good reasons for that, and for many products Uneed is worth paying for.",
        },
        {
          type: "list",
          items: [
            "**A big, engaged audience for an indie site.** Uneed says it gets 200K visitors a month and sends 22,000 visitors a month to product sites. Its home page showed 159,041 visits this month on December 22.",
            "**A strong newsletter.** Uneed says it has 34,000 subscribers with a 40% open rate. The top 3 products of the week go in it, plus 2 picked by its team.",
            "**Clear, written rules.** The upvote score you need, the date you get and the link you keep are all published. Few launch sites are this open.",
            "**A real link when you pay.** Skip the line ($39.99) is always published with a dofollow link, whatever the votes. All 8 listings we checked had a plain link with no nofollow. Uneed states DR 77.",
            "**Votes are checked.** Uneed removes votes from batches of new accounts or from one address, so the ranking means something.",
          ],
        },
        {
          type: "image",
          src: "/images/uneed/uneed-home.jpg",
          alt: "Uneed home page with the headline Launch. Get seen. Grow., a launch countdown and 159,041 visits this month",
          width: 1440,
          height: 740,
          caption: "Uneed home page, December 2026",
        },
        {
          type: "p",
          text: "Pick Uneed if you have people who will upvote you, and you're fine paying $19.99 for a date in about 2 weeks or $39.99 for the day you choose. If you join the free line, join today: it gets longer every month. Our [IndieShip vs Uneed](/vs/uneed) page compares the two side by side.",
        },
        {
          type: "h2",
          text: "A simple plan for stacking launches",
        },
        {
          type: "p",
          text: "Most makers don't pick one site. They spread launches over a few weeks, so each one gets their full attention. Here's a plan you can copy. The [launch date planner](/tools/launch-date-planner) helps you pick the days.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Today: join the long lines",
              text: "Add your product to Uneed's free line now, since the date it gives you is months away. Do the same for any other free queue you want, like LaunchIt.",
            },
            {
              title: "Week 1: a quick, small launch",
              text: "Launch on IndieShip (free in 7 days, or $9 today) to test your tagline and get first feedback. Check your copy first with the [launch copy checker](/tools/launch-copy-checker).",
            },
            {
              title: "Week 2: the technical crowd",
              text: "If people can try your product, post a Show HN. For developer tools, book a DevHunt launch week.",
            },
            {
              title: "Week 3 or 4: the big day",
              text: "Run your Product Hunt launch, or pay for a Uneed date with Skip the line. Bring the users you got in weeks 1 and 2.",
            },
            {
              title: "After: follow up",
              text: "Add launch badges to your site, check that every listing links to the right page, and keep going with the [launch checklist](/tools/launch-checklist).",
            },
          ],
        },
        {
          type: "callout",
          tone: "warn",
          title: "Don't buy votes",
          text: "Uneed says it detects bought votes, removes them and bans repeat offenders. Show HN rules ban asking friends to upvote. Ask real users to try your product instead.",
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "How long is Uneed's free waiting line?",
              a: "Much longer than 50 days right now. Uneed's own page said a product added on December 21, 2026 gets October 26, 2027, which is 309 days away. The line grows when more products join.",
            },
            {
              q: "Is Uneed free?",
              a: "Yes. Adding a product and joining the waiting line are free. Fast-track ($19.99) and Skip the line ($39.99) buy an earlier date.",
            },
            {
              q: "What is the best free alternative to Uneed?",
              a: "For speed, Show HN is instant and IndieShip (ours) goes live in 7 days. For a free dofollow link, LaunchIt and Fazier ask for a link back from your site. For audience, Product Hunt is free and the largest.",
            },
            {
              q: "Does Uneed give a dofollow backlink?",
              a: "It depends on how you launch. Skip the line is always dofollow. Fast-track needs an upvote score of 10, and the free line needs 20; between 10 and 19, a free launch stays up with a nofollow link.",
            },
            {
              q: "What happens if my free Uneed launch gets few upvotes?",
              a: "Under an upvote score of 10, the product goes back to your dashboard the day after launch. It can't join the free line again, so you'd need Fast-track or Skip the line to relaunch it.",
            },
            {
              q: "Can I launch on Uneed and other sites too?",
              a: "Yes, and Uneed itself says many makers launch on both Uneed and Product Hunt. Space your launches a week or more apart so you can be present for each one.",
            },
            {
              q: "Is IndieShip a Uneed alternative?",
              a: "Yes, for a fast and cheap launch. IndieShip (our own platform) goes live in 7 days for free, or today for $9 with a dofollow link. Its audience is much smaller than Uneed's, so many makers use both.",
            },
          ],
        },
        {
          type: "related",
          title: "Keep planning your launch",
          links: [
            {
              href: "/vs/uneed",
              label: "Comparison",
              text: "IndieShip vs Uneed: cost, waiting time and backlinks side by side",
            },
            {
              href: "/alternatives/product-hunt",
              label: "Alternatives",
              text: "15 Product Hunt alternatives, with prices checked December 2026",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks? We checked 25",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
          ],
        },
      ],
    },
    vs: {
      title: "IndieShip vs Uneed: Cost, Waiting Time and Links",
      description:
        "IndieShip vs Uneed compared: price, the free waiting line, ranking, backlinks and audience. Facts checked on both sites in December 2026, with pros and cons.",
      intro:
        "Uneed is the bigger, busier launch site: free if you can wait about 10 months, or $19.99 to $39.99 for an earlier date, with a dofollow link that depends on your upvotes unless you pay $39.99. IndieShip, our own platform, is much smaller: free in 7 days, or $9 for a launch today with a dofollow link.",
      verdict:
        "Pick Uneed if you can bring upvotes and want its larger audience and newsletter, and you're fine paying for a date. Pick IndieShip when you want to launch within a week for free, or today for $9 with a guaranteed link; many makers use both.",
      body: [
        {
          type: "callout",
          title: "We run IndieShip",
          text: "This comparison is written by the IndieShip team, so read it with that in mind. We give Uneed its real strengths and IndieShip its real limits. Uneed facts come from its own pricing, FAQ, How it works and Is Uneed worth it pages, checked December 22, 2026.",
        },
        {
          type: "h2",
          text: "How each one works",
        },
        {
          type: "h3",
          text: "Uneed: a daily launch board ranked by upvote score",
        },
        {
          type: "list",
          items: [
            "You add your product for free. Uneed reads your landing page and fills in most of the form. Then you sign up to save it.",
            "Adding is not scheduling. You go back to your dashboard and pick one of three options: the free waiting line, Fast-track or Skip the line.",
            "Every day at 12:00 AM Pacific Time, a new batch goes live: up to 50 free launches plus every paid launch.",
            "Launches are ranked by upvote score. Each upvote counts with the voter's multiplier, which grows with their daily voting streak and with Uneed Pro.",
            "The top 3 of the day get a badge. Weekly, monthly and yearly boards keep counting votes after launch day.",
          ],
        },
        {
          type: "image",
          src: "/images/uneed/uneed-how-it-works.jpg",
          alt: "Uneed How it works page saying up to 50 free launches plus every paid launch go live each day at 12:00 AM PST",
          width: 1440,
          height: 740,
          caption: "Uneed How it works page, December 2026",
        },
        {
          type: "h3",
          text: "IndieShip: smaller daily launches",
        },
        {
          type: "list",
          items: [
            "You [submit your product](/submit) with a link, a tagline and images.",
            "A free launch goes live 7 days after you submit. An automatic check every 15 minutes approves it if your website opens.",
            "A Premium launch ($9) goes live as soon as you pay, or on any day in the next 30.",
            "At most 10 products launch each day, and up to 3 of them are Premium.",
            "Launches compete for Product of the Day, Week and Month by votes.",
          ],
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-home.jpg",
          alt: "IndieShip home page with the headline Launch today and a Launch your product button",
          width: 1440,
          height: 900,
          caption: "IndieShip home page, December 2026",
        },
        {
          type: "h2",
          text: "IndieShip vs Uneed on cost",
        },
        {
          type: "p",
          text: "**Uneed pricing has a free option and two paid ones.** The free waiting line costs nothing. Fast-track costs $19.99 and gets a date about 2 weeks out. Skip the line costs $39.99 and lets you pick the exact day. A Relaunch for a product you already launched costs $15.",
        },
        {
          type: "list",
          items: [
            "**Uneed Pro:** $99 a year (listed at $139). It includes one free Skip the line a year, a +3 vote multiplier, one free relaunch a month and a private Discord.",
            "**Other Uneed extras:** a newsletter sponsor spot for $249, a sidebar ad for $297 a month and a written public review for $197.",
            "**Price changes:** Skip the line rose from $29.99 on October 21, 2026, and Fast-track from $14.99 on November 12, 2026, per Uneed. Older blog posts show the old prices.",
          ],
        },
        {
          type: "p",
          text: "**IndieShip is free, with a $9 option.** Premium costs $9 one time, listed at $29 with the launch code LAUNCH19 applied at checkout. It buys a launch today, 7 days featured on the home page, a PREMIUM tag and a permanent dofollow link. See [pricing](/pricing).",
        },
        {
          type: "p",
          text: "For a guaranteed date and a guaranteed dofollow link, the gap is $39.99 on Uneed against $9 on IndieShip. What you get for the money is different, though: Uneed has a much bigger audience.",
        },
        {
          type: "h2",
          text: "The Uneed waiting line, and when you go live",
        },
        {
          type: "list",
          items: [
            "**Uneed free line:** at least 50 days, on the earliest day with room. On December 21, 2026, Uneed's own page gave new products October 26, 2027: 309 days away.",
            "**Uneed Fast-track:** about 2 weeks. Uneed showed around January 4, 2027.",
            "**Uneed Skip the line:** the day you pick, from today.",
            "**IndieShip free:** 7 days after you submit, or the first day after that with room.",
            "**IndieShip Premium:** 00:00 UTC on your day, or right away if you pick today.",
          ],
        },
        {
          type: "p",
          text: "Why is Uneed's line so long? Its open launch data shows 14,072 products joined in November 2026, and free launches are capped at 50 a day. The line also closed from August 15 to September 11, 2026, and paused from December 5 to 9, 2026. A free account can hold only one launch in the free line at a time.",
        },
        {
          type: "image",
          src: "/images/uneed/uneed-prices.jpg",
          alt: "Uneed's Is Uneed worth it page with a price table: free waiting line with an October 26, 2027 date, Fast-track at $19.99 and Skip the line at $39.99",
          width: 1440,
          height: 1340,
          caption: "Uneed's price and waiting line page, December 2026",
        },
        {
          type: "h2",
          text: "Ranking and launch day",
        },
        {
          type: "p",
          text: "On Uneed, a busy day can hold 50 free launches plus every paid one. On the day we checked, the top launch had an upvote score of 122. Uneed checks votes and removes ones from batches of new accounts or one address, so the final ranking can change after the day ends.",
        },
        {
          type: "p",
          text: "On a free Uneed launch, votes matter beyond rank. You need a score of 10 to stay published and 20 to keep a dofollow link. Uneed lets you upvote your own product, and its FAQ encourages it.",
        },
        {
          type: "p",
          text: "IndieShip caps each day at 10 launches, so a small launch is easier to notice. Rank is by votes only, and votes don't decide whether you stay published or which link you get. The trade-off is fewer visitors to vote at all.",
        },
        {
          type: "h2",
          text: "Backlinks and SEO",
        },
        {
          type: "p",
          text: "A backlink is a link from another site to yours. A dofollow link is a normal link that can pass ranking value. A `nofollow` link asks Google not to count it, though Google treats this as a hint. Domain Rating (DR) is a 0 to 100 score from the SEO tool Ahrefs for how strong a site's backlinks are.",
        },
        {
          type: "list",
          items: [
            "**Uneed free line:** dofollow from an upvote score of 20; nofollow from 10 to 19; under 10, the page comes down.",
            "**Uneed Fast-track:** always published; dofollow from a score of 10.",
            "**Uneed Skip the line and Relaunch:** always published with a dofollow link, whatever the votes.",
            "**What we saw:** on December 22, 2026, we checked the Visit button on 8 Uneed listings. All 8 had `rel=\"noopener\"` only, so no nofollow, and pointed straight to the product with `ref` and `utm` tags. Uneed says links are always dofollow on launch day and the rule applies the day after, so new listings don't prove the rule. Uneed states DR 77.",
            "**IndieShip Premium:** a permanent, direct dofollow link. We checked a live Premium listing on December 19, 2026, and it had a plain link.",
            "**IndieShip free:** nofollow by default, and dofollow once [our badge](/badges) is on your site. No vote target.",
          ],
        },
        {
          type: "p",
          text: "Uneed's link comes from a stronger, older site, which is worth more if you get it. IndieShip's is cheaper and doesn't depend on votes. Our [dofollow check of 25 platforms](/blog/launch-platforms-dofollow-backlinks) has the details.",
        },
        {
          type: "h2",
          text: "Audience and traffic",
        },
        {
          type: "p",
          text: "Uneed has by far the bigger audience. Its pricing page says 200K visitors a month, 250,000 page views a month, 22,000 visitors a month sent to product sites, and 34,000 newsletter subscribers with a 40% open rate. Its home page showed 159,041 visits this month on December 22. These are Uneed's own figures; we couldn't check its traffic ourselves.",
        },
        {
          type: "p",
          text: "IndieShip is a small, new site. On December 22, 2026, our home page showed 118 launches in the last 30 days. Free launches without our badge don't appear in the home page lists; they're on their own page, in categories and in search. Expect a few visitors and some early feedback, not a flood.",
        },
        {
          type: "h2",
          text: "Pros and cons",
        },
        {
          type: "h3",
          text: "Uneed",
        },
        {
          type: "proscons",
          pros: [
            "A real free launch day, with no card needed",
            "A large stated audience: 200K visitors a month and 34,000 newsletter subscribers, per Uneed",
            "Clear, published rules for dates, publishing and links",
            "Skip the line guarantees a dofollow link on a day you pick",
            "Votes are checked, and bought votes are removed",
          ],
          cons: [
            "The free line was 309 days long on December 21, 2026",
            "Free launches need an upvote score of 20 for a dofollow link and 10 to stay up",
            "Free submissions can be declined",
            "The guaranteed date and link cost $39.99, up from $29.99 in October",
          ],
          bestFor: "Makers with a community who can bring upvotes, and who are happy to pay for a date.",
        },
        {
          type: "h3",
          text: "IndieShip (ours)",
        },
        {
          type: "proscons",
          pros: [
            "Free launch live 7 days after you submit",
            "Premium is $9 for a launch today, 7 days featured and a dofollow link",
            "No upvote target to stay published or to get the link",
            "At most 10 launches a day",
          ],
          cons: [
            "A much smaller audience and newsletter than Uneed's",
            "A newer site, with no published DR",
            "Free launches need our badge for a dofollow link and a home page spot",
            "Free launches wait 7 days; only Premium goes live today",
          ],
          bestFor: "Makers who want a quick launch this week and a cheap, guaranteed dofollow link.",
        },
        {
          type: "h2",
          text: "Who should pick which",
        },
        {
          type: "list",
          items: [
            "**Pick Uneed** if you have an audience who will upvote you, you want its newsletter and traffic, and you can pay $19.99 or $39.99 for a date.",
            "**Pick IndieShip** if you want to launch this week, have no audience yet, or want a direct dofollow link for $9.",
            "**Pick both** if you can. Most makers stack several launch sites.",
            "**Look elsewhere** if you want a free launch with a big audience soon. Product Hunt is free and you pick the date. See our [Uneed alternatives](/alternatives/uneed) for 14 options.",
          ],
        },
        {
          type: "h2",
          text: "Using both: a simple order",
        },
        {
          type: "steps",
          items: [
            {
              title: "Today: join Uneed's line or book a date",
              text: "If you're going free, join now, since the date is months away. If you'll pay, pick a Skip the line date 3 to 4 weeks out.",
            },
            {
              title: "This week: launch on IndieShip",
              text: "Go live free in 7 days, or today with Premium. Use it to test your tagline and fix early bugs. Our [step-by-step guide](/blog/how-to-launch-on-indieship) covers what to prepare.",
            },
            {
              title: "Before Uneed day: get ready",
              text: "Tell your users and followers the date. Polish your Uneed page; edits are free before and after launch. Run your copy through the [launch copy checker](/tools/launch-copy-checker).",
            },
            {
              title: "Then: the bigger stages",
              text: "Plan a Product Hunt day with the [launch date planner](/tools/launch-date-planner). Our [IndieShip vs Product Hunt](/vs/product-hunt) page explains how it works.",
            },
          ],
        },
        {
          type: "p",
          text: "Want to be listed on many directories without filling in the forms? Our [directory submission service](/directory-submission) does it by hand, from $49 for 30+ directories.",
        },
        {
          type: "h2",
          text: "FAQ",
        },
        {
          type: "faq",
          items: [
            {
              q: "Is Uneed worth it?",
              a: "It can be, if you can bring upvotes and are happy to pay for a date. Its stated audience and newsletter are large for an indie launch site. If you need a free launch soon, the free line is too long right now.",
            },
            {
              q: "How much does Uneed cost?",
              a: "Launching free costs nothing. Fast-track costs $19.99 and Skip the line costs $39.99, both one time. A relaunch costs $15, and Uneed Pro costs $99 a year.",
            },
            {
              q: "How long is the Uneed waiting line?",
              a: "At least 50 days, but in practice much longer now. On December 21, 2026, Uneed's own page gave new free products October 26, 2027, which is 309 days away.",
            },
            {
              q: "Is IndieShip free?",
              a: "Yes. A free launch goes live 7 days after you submit. Premium costs $9 one time and adds a launch today, 7 days featured and a guaranteed dofollow link.",
            },
            {
              q: "Which gives a better backlink?",
              a: "Uneed states DR 77, so its link may carry more weight, but on free and Fast-track launches it depends on your upvote score. IndieShip Premium is a direct dofollow link for $9, and free launches need our badge for one.",
            },
            {
              q: "Can I use Uneed and IndieShip together?",
              a: "Yes. A common order is IndieShip first to test your message, then Uneed when your date comes. Space them at least a week apart.",
            },
          ],
        },
        {
          type: "related",
          title: "More launch planning",
          links: [
            {
              href: "/alternatives/uneed",
              label: "Alternatives",
              text: "14 Uneed alternatives, with prices checked December 2026",
            },
            {
              href: "/vs/betalist",
              label: "Comparison",
              text: "IndieShip vs BetaList: cost, timing and links",
            },
            {
              href: "/blog/launch-platforms-dofollow-backlinks",
              label: "Research",
              text: "Which launch platforms give dofollow backlinks?",
            },
            {
              href: "/blog/where-to-launch-your-startup",
              label: "Guide",
              text: "Where to launch your startup: a simple plan",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "microlaunch",
    name: "Microlaunch",
    url: "https://microlaunch.net",
    domain: "microlaunch.net",
    oneLiner:
      "A paid launch platform where tech products stay on a monthly leaderboard for 30 days, collect reviews and roasts, and keep a followed link.",
    checked: "2026-12-25",
    facts: [
      {
        label: "Cost to launch",
        platform: "Launch Pro $39 with code LAUNCH20 ($49 regular). Its pricing page shows no free plan.",
        indieship: "Free launch, or Premium for $9 one time (listed at $29, code LAUNCH19).",
      },
      {
        label: "Paid extras",
        platform: "Launch Plus $79 ($99 regular). Launch Everywhere $149 with 50 directories. Product review and plan $299.",
        indieship: "Ads from $19 a week. Directory submission from $49 for 30+ directories.",
      },
      {
        label: "When you go live",
        platform: "The date you pick.",
        indieship: "Free: 7 days after you submit. Premium: today if a spot is open, or a day you pick in the next 30 (00:00 UTC).",
      },
      {
        label: "Time in the spotlight",
        platform: "A 30-day campaign on the monthly leaderboard, with 2 boosts on Launch Pro.",
        indieship: "Free: your launch day. Premium: 7 days featured on the home page.",
      },
      {
        label: "Backlink to your site",
        platform: "Followed. 9 of 9 product pages we checked had no nofollow.",
        indieship: "Premium: dofollow. Free: dofollow once our badge is on your site, otherwise nofollow.",
      },
      {
        label: "Ranking",
        platform: "Idea and product scores, votes and roasts. Paid boosts add visibility.",
        indieship: "Votes only. At most 10 launches a day, up to 3 of them Premium.",
      },
      {
        label: "Audience",
        platform: "About 30,000 visitors a month, per Microlaunch (August 2026). Its home page showed 2,061 daily visitors on December 25.",
        indieship: "Smaller and newer: 147 launches in the last 30 days, per our home page.",
      },
      {
        label: "Best for",
        platform: "SaaS and AI products that want a month of exposure and written feedback.",
        indieship: "A quick, low-cost launch and a guaranteed dofollow link for $9.",
      },
    ],
    alternatives: {
      title: "Microlaunch Alternatives: 13 Places to Launch in 2026",
      description:
        "13 Microlaunch alternatives compared on price, free wait and link type, checked December 2026. See free options, cheaper paid launches and who each one suits.",
      intro:
        "The best Microlaunch alternatives cost less or have a free plan. For a cheap guaranteed link, use IndieShip Premium, our own platform ($9), or LaunchIgniter ($12). For a free launch, use Product Hunt, Show HN or IndieShip (live in 7 days). For another paid launch with a date you pick, use Smol Launch ($19) or StartupBase ($29). Below are 13 options, checked in December 2026.",
      body: [
        {
          type: "callout",
          title: "IndieShip is our own platform",
          text: "You're reading this on IndieShip, a daily launch site we run. It's in this list with its real limits: a small audience, a newer site, and free launches that need [our badge](/badges) for a dofollow link. Other facts come from each platform's own pages, our own checks or a named source.",
        },
        { type: "h2", text: "Why makers look for Microlaunch alternatives" },
        {
          type: "p",
          text: "Microlaunch does something few launch sites do: it keeps your product on a leaderboard for a month, not a day. These are the usual reasons to look elsewhere, from its own pages on December 25, 2026.",
        },
        {
          type: "list",
          items: [
            "**There's no free plan on its pricing page.** The New Launch button leads there too. The cheapest pack is Launch Pro at $39 with code LAUNCH20, or $49 without it. SaaSCity studied its launch feed and found that [562 of 623 launches](https://saascity.io/microlaunch-alternatives) from June to November 2026 were paid.",
            "**Other sites sell a followed link for less.** We found five from $9 to $19.99.",
            "**Its audience numbers don't match.** The stats on its pricing page say 30,000+ visitors a month. The FAQ lower on the same page says 150,000+. Plan around the smaller number.",
            "**Boosts affect who gets seen.** Every launch pack includes boosts. SaaSCity reports that they push paid launches up the board, so rank isn't only about votes.",
          ],
        },
        {
          type: "image",
          src: "/images/microlaunch/microlaunch-pricing.jpg",
          alt: "Microlaunch pricing with Launch Pro at $39, down from $49 with code LAUNCH20, and Launch Plus at $79, down from $99",
          width: 1280,
          height: 800,
          caption: "Microlaunch pricing, December 2026",
        },
        { type: "h2", text: "Quick picks by situation" },
        {
          type: "list",
          items: [
            "**You want to pay nothing:** Product Hunt for the biggest crowd, Show HN if people can try your product, or IndieShip (ours) for a launch in 7 days.",
            "**You want the cheapest guaranteed link:** IndieShip Premium ($9), LaunchIgniter Basic ($12) or OpenHunts Premium ($14.90).",
            "**You want a full week, not a day:** Smol Launch, OpenHunts, LaunchIgniter or DevHunt.",
            "**You built a developer tool:** Show HN and DevHunt.",
            "**You want a free link and don't mind a badge:** Fazier.",
            "**You want a whole month and reviews:** stay with Microlaunch. We explain why below.",
          ],
        },
        { type: "h2", text: "13 Microlaunch alternatives compared" },
        {
          type: "table",
          head: ["Platform", "Cheapest paid launch", "Free wait", "Time featured", "Link type"],
          rows: [
            ["[Microlaunch](https://microlaunch.net/) (for reference)", "$39 with a code ($49 regular)", "No free plan shown", "30 days", "Followed (9 of 9)"],
            ["[IndieShip](/submit) (ours)", "$9 (listed $29, code LAUNCH19)", "7 days", "1 day free, 7 days paid", "Dofollow if paid or with our badge"],
            ["[LaunchIgniter](https://launchigniter.com/)", "$12", "Date not guaranteed", "7 days", "Dofollow if paid or top 3"],
            ["[OpenHunts](https://openhunts.com/)", "$14.90 ($9.69 in its Christmas sale)", "About 60 weeks (badge skips it)", "7 days", "Dofollow if paid or top 3"],
            ["[Smol Launch](https://smollaunch.com/)", "$19", "Until May 24, 2027", "7 days", "Mixed: 4 of 6 were followed"],
            ["[StartupBase](https://startupbase.io/)", "$19, or $29 to pick the day", "No fixed date", "Launch day", "Dofollow if paid or top 3"],
            ["[LaunchIt](https://launchit.fast/)", "$19.99 (sale; $24.99 regular)", "About 2 months", "Launch day", "Dofollow (8 of 8)"],
            ["[Uneed](https://www.uneed.best/)", "$19.99, or $39.99 to pick the day", "Until November 11, 2027", "Launch day", "Depends on votes, or $39.99"],
            ["[Fazier](https://fazier.com/)", "$29 (sale; $39 regular)", "Within 30 days", "Launch day; 15 days on Premium", "Dofollow (6 of 6)"],
            ["[TinyLaunch](https://www.tinylaunch.com/)", "$39", "Not stated", "Several days", "Dofollow if paid or top 3"],
            ["[PeerPush](https://peerpush.com/)", "$45", "About 125 days", "Not stated", "Dofollow (3 of 3)"],
            ["[DevHunt](https://devhunt.org/)", "$49", "Free page, no launch week", "7 days", "Dofollow if paid"],
            ["[Product Hunt](https://www.producthunt.com/)", "None", "You pick the day", "Launch day", "ugc (per HackerNoon)"],
            ["[Show HN](https://news.ycombinator.com/show)", "None", "None", "Depends on votes", "Followed only when a post does well"],
          ],
          note: "Prices and waits checked December 25, 2026 on each platform's own pages, except Product Hunt, checked December 19 to 22. Sale prices can end at any time. Numbers like 9 of 9 are listings we opened ourselves in December.",
        },
        {
          type: "p",
          text: "Dofollow or followed means a normal link that can help your site in Google. Read [which launch platforms give dofollow backlinks](/blog/launch-platforms-dofollow-backlinks) for how we test them.",
        },
        { type: "h2", text: "Cheaper paid launches with a guaranteed link" },
        { type: "h3", text: "1. IndieShip (our own platform)" },
        {
          type: "p",
          text: "IndieShip runs daily launches with at most 10 products a day. A free launch goes live 7 days after you submit. Premium costs $9 and adds 7 days featured on the home page and a dofollow link.",
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-pricing.jpg",
          alt: "IndieShip pricing page showing the free launch at $0 and the Premium launch at $9, listed at $29",
          width: 1440,
          height: 900,
          caption: "IndieShip pricing page, December 2026",
        },
        {
          type: "proscons",
          pros: [
            "A free plan, which Microlaunch doesn't show",
            "The lowest price for a guaranteed link in this list",
            "Rank comes from votes only",
          ],
          cons: [
            "A much smaller audience than Microlaunch",
            "7 days featured, not 30",
            "No idea and product scores or roasts",
            "Free launches without our badge get a nofollow link",
          ],
          bestFor: "A first launch on a small budget. See [pricing](/pricing), or [IndieShip vs Microlaunch](/vs/microlaunch) side by side.",
        },
        { type: "h3", text: "2. LaunchIgniter" },
        {
          type: "p",
          text: "LaunchIgniter shows each product on its home page for a week. Basic costs $12, with a guaranteed date and a lifetime dofollow link. Pro costs $15 and adds links from two more sites.",
        },
        {
          type: "proscons",
          pros: ["$12 for a full week and a lifetime link", "No badge or review queue on paid plans"],
          cons: ["Free launches need its badge and a manual review", "Free launches get a dofollow link only in the weekly top 3"],
          bestFor: "Makers who want a cheap, dated week.",
        },
        { type: "h3", text: "3. OpenHunts" },
        {
          type: "p",
          text: "OpenHunts launches products on Mondays and features them for 7 days. Premium is $14.90. During its Christmas sale, code OHMAS35 brings it to $9.69.",
        },
        {
          type: "proscons",
          pros: ["Launch next Monday or choose your week", "Publishes its traffic: 178,737 visits in 12 months"],
          cons: ["The free queue is about 60 weeks without its badge", "That traffic is about 15,000 visits a month, half of Microlaunch's stated figure"],
          bestFor: "A low-cost paid week with no badge.",
        },
        { type: "h3", text: "4. Smol Launch" },
        {
          type: "image",
          src: "/images/microlaunch/smollaunch-pricing.jpg",
          alt: "Smol Launch pricing with a free plan whose next free week is May 24, 2027, Premium at $19 and Premium+ at $49",
          width: 1440,
          height: 1000,
          caption: "Smol Launch pricing, December 2026",
        },
        {
          type: "p",
          text: "Smol Launch runs a weekly board. Premium costs $19 for any open week. The free plan needs its badge and your votes for 5 other launches, and the next free week was May 24, 2027 when we checked.",
        },
        {
          type: "proscons",
          pros: ["Any open week for $19, half the price of Launch Pro", "The weekly top 5 go in its newsletter"],
          cons: ["1,050 products were ahead in the free queue", "2 of the 6 listings we opened had a nofollow link"],
          bestFor: "A week-long launch you can book now.",
        },
        { type: "h3", text: "5. StartupBase" },
        {
          type: "image",
          src: "/images/microlaunch/startupbase-pricing.jpg",
          alt: "StartupBase pricing page stating 70K+ monthly visitors, 5.5K+ products launched and 25.2K+ newsletter subscribers",
          width: 1440,
          height: 740,
          caption: "StartupBase pricing page, December 2026",
        },
        {
          type: "p",
          text: "StartupBase has published launches since 2017. Standard costs $19 and gives you a day in 10 to 14 days. Premium costs $29 until January 8, then $39, and you pick the day.",
        },
        {
          type: "proscons",
          pros: ["States 70,000+ visitors a month, more than Microlaunch's 30,000", "Every paid launch gets a dofollow link", "Paying never changes the ranking, per StartupBase"],
          cons: ["One day on the home page, not a month", "Free launches have no fixed date"],
          bestFor: "More stated traffic for less money, if one day is enough.",
        },
        { type: "h3", text: "6. LaunchIt" },
        {
          type: "p",
          text: "LaunchIt gives every listing a permanent page, and all 8 we opened had a dofollow link. Premium costs $19.99 in its holiday sale. The earliest free slot was about two months away.",
        },
        {
          type: "proscons",
          pros: ["Paid launches can go live tomorrow", "Free listings stay up for good"],
          cons: ["The free plan asks for a link back from your site", "A home page spot for one day only"],
          bestFor: "A permanent listing with a followed link.",
        },
        { type: "h2", text: "Bigger or more focused audiences" },
        { type: "h3", text: "7. Product Hunt" },
        {
          type: "p",
          text: "Product Hunt has the biggest crowd here, and launching is free. The cost is effort: you prepare for weeks, and its team decides what gets featured.",
        },
        {
          type: "proscons",
          pros: ["Free, on a day you choose", "The largest audience of any launch site"],
          cons: ["Not every product is featured", "Most of the attention comes in one day"],
          bestFor: "Your main launch, once you have users to bring. See [Product Hunt alternatives](/alternatives/product-hunt) if it doesn't fit.",
        },
        { type: "h3", text: "8. Show HN" },
        {
          type: "p",
          text: "Show HN is free and instant. People must be able to try what you made, so landing pages don't qualify. Expect direct, technical feedback, which is the closest free match to Microlaunch's roasts.",
        },
        {
          type: "proscons",
          pros: ["No cost and no queue", "Detailed feedback from technical people"],
          cons: ["Many posts get only a few points", "You can't ask friends to upvote"],
          bestFor: "Technical products with a working demo.",
        },
        { type: "h3", text: "9. DevHunt" },
        {
          type: "p",
          text: "DevHunt is only for developer tools. A launch costs $49 and runs for a week you choose, with a newsletter spot and a dofollow link. A free page has a nofollow link and no launch week.",
        },
        {
          type: "proscons",
          pros: ["Voters are developers who sign in with GitHub or Google", "A full launch week"],
          cons: ["Costs more than Launch Pro with its code", "Developer tools only"],
          bestFor: "APIs, libraries, command-line tools and MCP servers.",
        },
        { type: "h3", text: "10. Uneed" },
        {
          type: "p",
          text: "Uneed says it has 200,000 visitors a month. Fast-track costs $19.99 for a date in about two weeks, and Skip the line costs $39.99 for the day you pick. A product added to the free line on December 24 got November 11, 2027.",
        },
        {
          type: "proscons",
          pros: ["A much larger stated audience than Microlaunch", "Clear, published rules"],
          cons: ["The free line is 322 days", "Only the $39.99 option guarantees a dofollow link"],
          bestFor: "Makers who can bring votes. See our [Uneed alternatives](/alternatives/uneed) for more.",
        },
        { type: "h2", text: "Three more to know" },
        {
          type: "list",
          items: [
            "**11. Fazier:** free within 30 days if you add its badge or a link. Lite costs $29. Premium costs $49, with 15 days of promotion and a guaranteed link. All 6 listings we checked were dofollow.",
            "**12. TinyLaunch:** Premium costs $39, the same as Launch Pro with its code. The free plan gives a link only to the top 3.",
            "**13. PeerPush:** $45 puts you live right away. The free wait was about 125 days. All 3 listings we checked were dofollow.",
          ],
        },
        {
          type: "p",
          text: "Building a waitlist, not a finished product? Look at our [BetaList alternatives](/alternatives/betalist) instead.",
        },
        { type: "h2", text: "When Microlaunch is still the right choice" },
        {
          type: "image",
          src: "/images/microlaunch/microlaunch-home.jpg",
          alt: "Microlaunch home page showing 182 products in December 2026, 2061 daily visitors and the monthly leaderboard",
          width: 1280,
          height: 800,
          caption: "Microlaunch home page, December 2026",
        },
        {
          type: "p",
          text: "Paying $39 for Launch Pro makes sense when you'll use the whole month:",
        },
        {
          type: "list",
          items: [
            "**You want time.** A 30-day campaign gives you room to fix things while people are still looking.",
            "**You want scores and written feedback.** People rate your idea and your product separately, and can leave roasts.",
            "**You sell a deal.** Paid launches can publish an offer in its deals marketplace.",
            "**You ship big updates.** It allows re-launches for major feature releases.",
            "**You want a followed link.** All 9 product pages we opened had one. Microlaunch states DR 65+. DR is Ahrefs' 0 to 100 score for a site's backlinks.",
          ],
        },
        { type: "h2", text: "Three simple ways to spend your budget" },
        {
          type: "table",
          head: ["Budget", "Where to launch", "What you get"],
          rows: [
            ["$0", "IndieShip with our badge, Show HN, then Product Hunt", "Three free launches, one followed link and a lot of feedback"],
            ["About $21", "IndieShip Premium ($9) and LaunchIgniter Basic ($12)", "Two guaranteed followed links and two featured weeks"],
            ["$39", "Microlaunch Launch Pro with its code", "One month on one site, one followed link and boosts"],
          ],
          note: "Prices from December 25, 2026. We make money from IndieShip Premium.",
        },
        { type: "h2", text: "How to launch on more than one site" },
        {
          type: "steps",
          items: [
            { title: "Week 1: start small", text: "Launch on a small site and fix what confuses people. Check your text with the [launch copy checker](/tools/launch-copy-checker)." },
            { title: "Week 2: book a paid week if you want one", text: "Pick one from the table. Paying for three at once is hard to learn from." },
            { title: "Week 3: ask a community", text: "Post a Show HN, or share it where your users talk. Our guide to [promoting a side project](/blog/where-to-promote-your-side-project) lists free places." },
            { title: "Week 4: your biggest day", text: "Launch on Product Hunt with the users and quotes you collected. Use the [launch date planner](/tools/launch-date-planner) to choose the day." },
          ],
        },
        {
          type: "p",
          text: "Microlaunch also sells Launch Everywhere: Launch Pro plus 50 directories for $149. If you only want the directories, our [directory submission service](/directory-submission) does 30+ for $49 or 50+ for $99. You can also do it free with our [startup directories list](/blog/startup-directories).",
        },
        { type: "h2", text: "FAQ" },
        {
          type: "faq",
          items: [
            { q: "Is Microlaunch free?", a: "Its pricing page shows no free plan. The cheapest pack is $39 with code LAUNCH20, or $49 without it. SaaSCity's data shows a small number of free launches in 2026, but Microlaunch doesn't offer that option on its pricing page." },
            { q: "How much does Microlaunch cost?", a: "On December 25, 2026, Launch Pro was $39 with a code ($49 regular), Launch Plus $79 ($99 regular) and Launch Everywhere $149 ($199 regular). All are one-time payments." },
            { q: "Is Microlaunch worth it?", a: "It can be, if you'll use the 30 days to collect feedback and share a deal. If you mainly want a followed link, IndieShip (ours), LaunchIgniter and OpenHunts cost $9 to $14.90." },
            { q: "Does Microlaunch give a dofollow backlink?", a: "Yes, from what we saw. On December 25, 2026, we opened 9 product pages, and all 9 linked to the maker's site without nofollow." },
            { q: "What is the best free alternative to Microlaunch?", a: "Product Hunt for audience, Show HN for feedback, and IndieShip (our own site) for a simple launch in 7 days. Fazier is also free if you add its badge." },
            { q: "Microlaunch or Product Hunt: which is better?", a: "Product Hunt is free and far bigger, but most of the attention comes in one day. Microlaunch costs $39 and gives you 30 days in front of a smaller crowd. You can use Microlaunch first and Product Hunt later." },
          ],
        },
        {
          type: "related",
          title: "Keep planning your launch",
          links: [
            { href: "/vs/microlaunch", label: "Comparison", text: "IndieShip vs Microlaunch: price, time featured and links" },
            { href: "/alternatives/uneed", label: "Alternatives", text: "14 Uneed alternatives, with prices checked December 2026" },
            { href: "/blog/where-to-promote-your-side-project", label: "Guide", text: "12 free places to promote your side project" },
            { href: "/blog/launch-platforms-dofollow-backlinks", label: "Research", text: "Which launch platforms give dofollow backlinks? We checked 25" },
          ],
        },
      ],
    },
    vs: {
      title: "IndieShip vs Microlaunch: Price, Time and Links",
      description:
        "IndieShip vs Microlaunch compared on price, time featured, ranking, backlinks and audience. Facts checked on both sites in December 2026, with pros and cons.",
      intro:
        "Microlaunch gives you 30 days on a monthly leaderboard, with reviews and a followed link, from $39 with a discount code. IndieShip, our own platform, is smaller and cheaper: a free launch in 7 days, or $9 for 7 days featured and a guaranteed dofollow link.",
      verdict:
        "Pick Microlaunch if you want a full month, written feedback and a larger audience, and $39 is fine. Pick IndieShip if you want to launch free, or want a guaranteed link for $9.",
      body: [
        {
          type: "callout",
          title: "We run IndieShip",
          text: "The IndieShip team wrote this comparison, so read it with that in mind. Microlaunch facts come from its home page, pricing page and FAQ, checked December 25, 2026.",
        },
        { type: "h2", text: "How each one works" },
        { type: "h3", text: "Microlaunch: a month on the leaderboard" },
        {
          type: "p",
          text: "You buy a launch pack and pick your date. Your campaign runs for 30 days. People rate your idea and your product, vote, and can leave a roast, which is blunt public feedback. Products compete on weekly and monthly boards, split into business and consumer.",
        },
        {
          type: "image",
          src: "/images/microlaunch/microlaunch-home.jpg",
          alt: "Microlaunch home page with its monthly leaderboard, idea and product scores, and 182 products in December 2026",
          width: 1280,
          height: 800,
          caption: "Microlaunch home page, December 2026",
        },
        { type: "h3", text: "IndieShip: small daily launches" },
        {
          type: "p",
          text: "You [paste your link](/submit), and we draft your listing for you to check. A free launch goes live 7 days later. Premium goes live today if a spot is open, or on a day you pick. At most 10 products launch each day, and they compete by votes for Product of the Day, Week and Month.",
        },
        {
          type: "image",
          src: "/images/product-hunt/indieship-home.jpg",
          alt: "IndieShip home page with the headline Launch today and a Launch your product button",
          width: 1440,
          height: 900,
          caption: "IndieShip home page, December 2026",
        },
        { type: "h2", text: "IndieShip vs Microlaunch on price" },
        {
          type: "table",
          head: ["What you buy", "Microlaunch", "IndieShip"],
          rows: [
            ["Free launch", "Not shown on its pricing page", "Yes, live in 7 days"],
            ["Cheapest paid launch", "$39 with code LAUNCH20 ($49 regular)", "$9 with code LAUNCH19 (listed $29)"],
            ["Next plan up", "$79 with a code ($99 regular)", "None"],
            ["Directories done for you", "$149 for 50, with Launch Pro included", "From $49 for 30+, or $99 for 50+"],
          ],
          note: "Checked December 25, 2026. All are one-time payments. Discounts can end.",
        },
        { type: "h2", text: "Time in the spotlight" },
        {
          type: "p",
          text: "This is Microlaunch's biggest strength. You get 30 days, against 7 days featured with IndieShip Premium and one launch day on our free plan. A month helps only if you use it: share your page, answer feedback and post updates. Microlaunch says makers who promote their own launch usually do better.",
        },
        { type: "h2", text: "Ranking and feedback" },
        {
          type: "p",
          text: "Microlaunch gives richer feedback, with separate scores for the idea and the product. Its paid packs also include boosts, which move a launch up for a while. IndieShip has upvotes, comments and reviews. Rank comes from votes only, though Premium launches also get a featured spot.",
        },
        { type: "h2", text: "Backlinks" },
        {
          type: "list",
          items: [
            "**Microlaunch:** all 9 product pages we opened on December 25, 2026 linked to the maker's site without nofollow. It states DR 65+.",
            "**IndieShip Premium:** a permanent dofollow link.",
            "**IndieShip free:** nofollow, or dofollow once [our badge](/badges) is on your site.",
          ],
        },
        {
          type: "p",
          text: "DR, or Domain Rating, is Ahrefs' 0 to 100 score for how strong a site's backlinks are. Microlaunch's site is older and stronger, so its link may be worth more. Ours costs less.",
        },
        { type: "h2", text: "Audience" },
        {
          type: "p",
          text: "Microlaunch is bigger. Its pricing page says 30,000+ visitors a month, last updated August 2026, and its home page showed 2,061 daily visitors. The FAQ on the same page says 150,000+ a month, so use the smaller number. IndieShip had 147 launches in the last 30 days and a small audience. Expect a few early visitors from us, not a wave.",
        },
        { type: "h2", text: "Pros and cons" },
        { type: "h3", text: "Microlaunch" },
        {
          type: "proscons",
          pros: ["30 days of exposure", "Separate idea and product scores, plus roasts", "A followed link on all 9 pages we checked", "A marketplace for deals, and re-launches for big updates"],
          cons: ["No free plan on its pricing page", "$39 with a code, $49 without", "Its own traffic numbers don't agree"],
          bestFor: "SaaS and AI products that can use a full month.",
        },
        { type: "h3", text: "IndieShip (ours)" },
        {
          type: "proscons",
          pros: ["A free launch in 7 days", "$9 Premium with a guaranteed dofollow link", "At most 10 launches a day", "Rank by votes only"],
          cons: ["A smaller, newer audience", "7 days featured at most, not 30", "Free launches need our badge for a dofollow link and a home page spot", "Only 3 Premium spots a day, so today can sell out"],
          bestFor: "First launches and small budgets.",
        },
        { type: "h2", text: "Can you use both?" },
        {
          type: "p",
          text: "Yes, and the order matters. Launch on IndieShip first, free or for $9, and fix what confuses people. Then start your 30 days on Microlaunch with a better page. Our [launch checklist](/tools/launch-checklist) covers what to prepare. For more options, see all 13 [Microlaunch alternatives](/alternatives/microlaunch).",
        },
        { type: "h2", text: "FAQ" },
        {
          type: "faq",
          items: [
            { q: "Is IndieShip cheaper than Microlaunch?", a: "Yes. IndieShip has a free launch, and Premium costs $9 one time. Microlaunch starts at $39 with a discount code, or $49 without it." },
            { q: "Which has more traffic?", a: "Microlaunch. It states about 30,000 visitors a month. IndieShip is newer and much smaller." },
            { q: "Which gives a better backlink?", a: "Microlaunch's site is older and states DR 65+, so its link may carry more weight. IndieShip Premium gives a guaranteed dofollow link for $9." },
            { q: "How long does a Microlaunch launch last?", a: "30 days, according to its FAQ. Your product page stays online after that." },
            { q: "Can I launch on Microlaunch for free?", a: "Its pricing page shows only paid packs. If you need a free launch, try IndieShip (ours), Product Hunt or Show HN." },
          ],
        },
        {
          type: "related",
          title: "More launch planning",
          links: [
            { href: "/alternatives/microlaunch", label: "Alternatives", text: "13 Microlaunch alternatives, with prices checked December 2026" },
            { href: "/vs/uneed", label: "Comparison", text: "IndieShip vs Uneed: cost, waiting time and links" },
            { href: "/blog/where-to-promote-your-side-project", label: "Guide", text: "12 free places to promote your side project" },
            { href: "/pricing", label: "Pricing", text: "What free and Premium launches include" },
          ],
        },
      ],
    },
  },
];

export const getLaunchPlatform = (slug: string) =>
  launchPlatforms.find((p) => p.slug === slug);

export const platformAlternativesHref = (slug: string) => `/alternatives/${slug}`;
export const platformVsHref = (slug: string) => `/vs/${slug}`;

export const platformLogo = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export const checkedLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
