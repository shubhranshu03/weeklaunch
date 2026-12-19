// Blog posts, kept in code: newest first. A post bought through the $49
// blog-post service is marked `sponsored` and labeled on the page.

// Text in p, list, table, callout and FAQ blocks may use simple inline
// formatting: [link text](/path or https://...), **bold** and `code`.
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "steps"; items: { title: string; text: string }[] }
  // A screenshot or picture from /public, with its real size
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | { type: "table"; head: string[]; rows: string[][]; note?: string }
  | { type: "proscons"; pros: string[]; cons: string[]; bestFor?: string }
  | { type: "callout"; title?: string; text: string; tone?: "info" | "warn" }
  | { type: "code"; text: string }
  // Rendered as an accordion and as FAQPage structured data
  | { type: "faq"; items: { q: string; a: string }[] }
  // A card of links to other pages on the site
  | { type: "related"; title: string; links: { href: string; label: string; text: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  // ISO date, like 2026-11-26
  date: string;
  author: string;
  readMinutes: number;
  sponsored?: boolean;
  // A free Unsplash photo, loaded from Unsplash and credited on the page
  cover: {
    src: string;
    alt: string;
    author: string;
    // Unsplash profile handle, like "karishea"
    handle: string;
  };
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "are-directory-submissions-worth-it",
    title: "Are directory submissions worth it in 2026? An honest guide for SaaS founders",
    description:
      "Are directory submissions worth it? What directory links do and don't do, the real cost of DIY, service red flags, prices compared, and a 20-site starter list.",
    date: "2026-12-19",
    author: "IndieShip team",
    readMinutes: 14,
    cover: {
      src: "https://images.unsplash.com/photo-1511721285502-9f81e79be874",
      alt: "Rows of wooden library card catalog drawers with brass label holders",
      author: "Erol Ahmed",
      handle: "erol",
    },
    body: [
      {
        "type": "p",
        "text": "Directory submissions are worth it for most new SaaS products, but only in small, careful doses. A few dozen directories that your buyers really use can help a new site get found, get its first backlinks and get mentioned. Hundreds of junk directories won't help, and no service can promise you rankings. This guide covers what directory links do, what doing it yourself costs in hours, how paid services compare (prices checked December 19, 2026), and 20 directories you can do yourself this weekend."
      },
      {
        "type": "callout",
        "title": "We sell one of the services in this guide",
        "text": "IndieShip, the site you are reading, is our own launch platform. We also sell a [directory submission service](/directory-submission) from $49. It's in the comparison below with its real limits, next to other services and the free do-it-yourself route. Many founders don't need to pay anyone for this."
      },
      {
        "type": "h2",
        "text": "Short answer: are directory submissions worth it for you?"
      },
      {
        "type": "p",
        "text": "**They are worth your time if:**"
      },
      {
        "type": "list",
        "items": [
          "Your product is new and your site has few or no backlinks yet.",
          "Your buyers browse launch sites, tool lists or software review sites. This is true for most SaaS, developer tools and AI tools.",
          "You can spend 3 to 10 hours on it, or pay a one-time fee to skip the forms."
        ]
      },
      {
        "type": "p",
        "text": "**Go small, or skip them, if:**"
      },
      {
        "type": "list",
        "items": [
          "You sell to a local market. Local listings like maps and local business sites matter more to you than startup directories.",
          "Your site already has many strong links. A few more directory links add very little.",
          "You need rankings or sales in the next few weeks. Directory links work slowly, and they work best next to a good product page and real content."
        ]
      },
      {
        "type": "p",
        "text": "Think of directories as groundwork, not a growth plan. They help people and search engines find you. They don't replace a clear product page, useful content or word of mouth."
      },
      {
        "type": "h2",
        "text": "What directory links do, and what they don't"
      },
      {
        "type": "h3",
        "text": "What they do"
      },
      {
        "type": "list",
        "items": [
          "**Help Google find your site.** A brand-new site with no links can take a while to be noticed. Links from pages Google already visits help it discover yours.",
          "**Add backlinks.** Some directories give a dofollow link: a normal link with no `nofollow` label, which can pass ranking value to your site. Our [check of 25 launch platforms](/blog/launch-platforms-dofollow-backlinks) shows which ones do.",
          "**Send some visitors.** People browse launch sites and review sites to find new tools. Most small directories send very few visitors, but a handful send real users.",
          "**Give AI assistants something to read.** ChatGPT, Perplexity and Google's AI answers pull from public web pages. A clear listing on a well-known site is one more place where they can learn what your product does.",
          "**Claim your brand name.** Listings on big sites often show up when people search your product's name, which gives buyers a second place to check you out."
        ]
      },
      {
        "type": "h3",
        "text": "What they don't do"
      },
      {
        "type": "list",
        "items": [
          "**They won't rank you for hard keywords on their own.** Directory links are a small part of SEO. Content and links from real, relevant sites matter more.",
          "**A higher DR is not more traffic.** Domain Rating (DR) is a 0 to 100 score from the SEO tool Ahrefs that estimates how strong a site's backlinks are. It's Ahrefs' number, not Google's. A DR jump can happen with zero new visitors.",
          "**They won't bring customers from sites nobody visits.** A listing on a directory with no traffic only gives you a link, if that.",
          "**Nofollow links pass little ranking value.** Since 2019, Google treats `nofollow` as a hint rather than a strict rule ([Google Search Central](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)). They still help with visitors and brand searches."
        ]
      },
      {
        "type": "p",
        "text": "So are startup directories dead? No. But the old \"submit to 500 sites\" approach is. Graham Mann, who wrote one of the most-read guides on this ([DEV Community](https://dev.to/grahamkmann/the-saas-directory-submission-guide-that-doesnt-charge-you-300-1b85)), argues that a focused list of 40 to 60 good directories beats bundles of about 250 mixed sites. We agree."
      },
      {
        "type": "h2",
        "text": "The real cost of doing it yourself"
      },
      {
        "type": "p",
        "text": "Doing it yourself costs $0 in money. It does cost time, and the time adds up quickly. Here's where it goes."
      },
      {
        "type": "list",
        "items": [
          "**Filling in forms.** Mann timed about 20 minutes per directory without preparation, and about 5 minutes with a ready \"asset doc\" (all your text and images in one file). Big review sites take longer: a full G2 profile took him 25 to 30 minutes.",
          "**Dead and moved directories.** Lists go stale. A reader of Mann's guide found that one directory on it had rebranded into a different product partway through, so the saved link went nowhere useful.",
          "**Hidden paywalls.** Many \"free\" forms end with a payment step. Another reader hit a $299 fee behind a normal-looking submit form. In our own launch platform check, BetaList is now paid only, and Microlaunch had no free plan on its submit page.",
          "**Long free queues.** Free slots can be far away: at least 50 days on Uneed, about 2 months on LaunchIt and about 180 days on Firsto, per our [dofollow check](/blog/launch-platforms-dofollow-backlinks).",
          "**Checks before approval.** Some bigger sites want a business email on your own domain, a phone number or proof that you own the company. G2, for example, says its team reviews a new product in 3 to 5 business days, and then reviews your claim of the profile in 1 to 3 more.",
          "**Follow-up.** Confirmation emails, edits, rejections and checking which listings actually went live."
        ]
      },
      {
        "type": "p",
        "text": "Do the maths for 30 directories. At 5 to 20 minutes each, that's 2.5 to 10 hours of forms, before any waiting. If your time is worth $50 an hour, that's $125 to $500 of your time. That number is what you should compare with any service's price."
      },
      {
        "type": "callout",
        "title": "Save hours: make an asset doc first",
        "text": "Put these in one file before you start: product name, URL, a tagline under 60 characters, a description under 160 characters, a longer description (about 300 words), category, pricing, logo (square, 512 px), 3 screenshots, founder name and a business email. Our free [meta tag generator](/tools/meta-tag-generator) helps you write the short description, and the [launch copy checker](/tools/launch-copy-checker) helps you tighten the tagline."
      },
      {
        "type": "h2",
        "text": "Red flags in directory submission services"
      },
      {
        "type": "p",
        "text": "Most services do real work. Some sell link spam with a nice landing page. Watch for these signs before you pay."
      },
      {
        "type": "list",
        "items": [
          "**Huge numbers for tiny prices.** \"500 directories for $20\" usually means junk sites or bots. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name \"low-quality directory or bookmark site links\" as a kind of link spam.",
          "**Guaranteed DR.** DR is easy to push up with weak links, and Google doesn't use it. A DR promise is not a ranking or traffic promise. If a service offers one, ask what happens if it fails and which sites the links come from.",
          "**No list of sites.** Ask for the domain list or a sample report before paying. If they won't show either, walk away.",
          "**Bots instead of people.** Bots paste the same text everywhere and fail on captchas and email checks. A by-hand service should be able to show screenshots or a report with every live link.",
          "**No word about rejections or nofollow.** Honest services say that some directories reject listings and some use nofollow links. If a page promises 100% approval and all dofollow links, be careful.",
          "**\"Results in days.\"** Directories approve listings over days or weeks, and search tools take weeks more to notice the links."
        ]
      },
      {
        "type": "h2",
        "text": "DIY vs paid directory submission: prices compared"
      },
      {
        "type": "p",
        "text": "We checked each service on its own website on December 19, 2026. This is a directory submission service review on facts only: price, size, speed and what you get. We didn't buy them, so we can't rate their results."
      },
      {
        "type": "table",
        "head": [
          "Option",
          "Price",
          "Directories",
          "Time to finish",
          "Done by",
          "What you get back",
          "Refund or promise"
        ],
        "rows": [
          [
            "Do it yourself",
            "$0, plus any paid listing fees",
            "As many as you choose",
            "2.5 to 10 hours per 30 directories, plus approval waits",
            "You",
            "Your own spreadsheet",
            "None needed"
          ],
          [
            "IndieShip (our own)",
            "$49 / $99 / $149",
            "30+ / 50+ / 100+",
            "7 / 10 / 14 working days; starts within 2 working days",
            "By hand, strongest sites first",
            "Report with every live link",
            "Full refund before we start; no DR promise"
          ],
          [
            "LaunchIt",
            "$99 / $149 / $199 (holiday sale: $79.20 / $119.20 / $159.20)",
            "30+ / 60+ / 100+",
            "3 to 5 business days; starts within 1 business day",
            "By hand",
            "Every listing URL, status and login",
            "Says acceptance is above 85% on average; no DR promise"
          ],
          [
            "ListingSaaS",
            "$99 / $149",
            "100 / 200",
            "Submitted within 5 business days (100 plan)",
            "By hand",
            "Screenshot of each submission, status and link type",
            "Full refund before submitting; no DR promise"
          ],
          [
            "ListingBott",
            "$299 (shown as a discount from $499)",
            "100 listings",
            "Up to 5 weeks; indexing up to 2 months",
            "AI picks sites, people submit",
            "Reports during the work, updated after indexing",
            "Promises DR 0 to 15 within 2 months, or more work or a refund"
          ],
          [
            "SaaSCity Directory Submission Skill",
            "$29.99",
            "50+ forms",
            "Not stated",
            "Your own AI coding agent, on your computer",
            "A local tracker of live URLs",
            "Sold as-is"
          ]
        ],
        "note": "Prices checked December 2026 on each service's own page. Sale prices can end at any time. LaunchIt's two bigger plans include some paid directories; ListingSaaS skips paid directories and flags them for you to decide."
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/indieship-directory-submission.jpg",
        "alt": "IndieShip directory submission page with the headline Get listed on 100+ directories and a Get started from $49 button",
        "width": 1440,
        "height": 900,
        "caption": "IndieShip directory submission page (our own service), December 2026"
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/launchit-submission-service.jpg",
        "alt": "LaunchIt directory submission service page with a holiday sale banner and a See packages from $79.20 button",
        "width": 1440,
        "height": 680,
        "caption": "LaunchIt submission service page, December 2026"
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/listingsaas-home.jpg",
        "alt": "ListingSaaS home page with the headline Get your SaaS listed on 100+ directories, by hand, with proof",
        "width": 1440,
        "height": 900,
        "caption": "ListingSaaS home page, December 2026"
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/listingbott-home.jpg",
        "alt": "ListingBott home page offering to submit a website to 100+ directories, with an order form",
        "width": 1440,
        "height": 900,
        "caption": "ListingBott home page, December 2026"
      },
      {
        "type": "h3",
        "text": "Doing it yourself"
      },
      {
        "type": "proscons",
        "pros": [
          "Costs $0, apart from any directory that charges its own fee",
          "You pick every directory and write every listing",
          "You own every account and login from day one",
          "You learn which sites your buyers actually use"
        ],
        "cons": [
          "About 2.5 to 10 hours of forms per 30 directories",
          "Lists go stale: dead sites and hidden paywalls waste time",
          "Business email and phone checks slow you down",
          "Easy to stop halfway once the product needs you"
        ],
        "bestFor": "Founders with more time than money, or with fewer than 20 directories that really fit their product."
      },
      {
        "type": "h3",
        "text": "Paying a service"
      },
      {
        "type": "proscons",
        "pros": [
          "Saves the hours of forms: LaunchIt says 20+ hours on its smallest plan",
          "A report with every live link, so you can check the work",
          "Services already know which directories are alive and which reject",
          "Work starts within 1 to 2 business days at the services we checked"
        ],
        "cons": [
          "Costs $49 to $299 at the services in our table",
          "You still wait for each directory's own review, and some reject",
          "You may need to click confirmation emails yourself",
          "Quality depends on a list you often can't see before paying"
        ],
        "bestFor": "Founders who would rather build than fill forms, and want 30 or more listings done this month."
      },
      {
        "type": "h3",
        "text": "Our own service, honestly"
      },
      {
        "type": "p",
        "text": "Here is how IndieShip's [directory submission service](/directory-submission) compares, good and bad. You can see all launch and service prices on our [pricing page](/pricing)."
      },
      {
        "type": "proscons",
        "pros": [
          "$49 for 30+ directories, the lowest done-for-you price in our table",
          "Submitted by hand, strongest directories first",
          "Report with every live link when we finish",
          "Full refund if we haven't started yet"
        ],
        "cons": [
          "Slower than LaunchIt: 7 to 14 working days against 3 to 5 business days",
          "Some directories review listings themselves, so a few go live later",
          "If a directory asks you to confirm your email, you have to click the link",
          "Some directories use nofollow links, and we don't promise a DR number"
        ],
        "bestFor": "Founders who want a cheap, by-hand first round of 30 to 100 listings and can wait 1 to 3 weeks."
      },
      {
        "type": "h2",
        "text": "A 20-directory starter list you can do yourself"
      },
      {
        "type": "p",
        "text": "With an asset doc ready, you can submit to all 20 in a weekend. Link types come from our [launch platform check](/blog/launch-platforms-dofollow-backlinks) on December 19, 2026, where we read the link code on real listings, or from the site's own FAQ. \"Not verified\" means a bot check blocked us, so we didn't guess."
      },
      {
        "type": "table",
        "head": [
          "Directory",
          "Free or paid",
          "Link type",
          "Best for"
        ],
        "rows": [
          [
            "[Product Hunt](https://www.producthunt.com/)",
            "Free to launch",
            "Not verified (HackerNoon found ugc)",
            "One big launch day with your own community"
          ],
          [
            "[Hacker News (Show HN)](https://news.ycombinator.com/show)",
            "Free",
            "Mixed: plain link on posts with about 15+ points",
            "Developer tools and technical products"
          ],
          [
            "[DEV Community](https://dev.to/) (#showdev post)",
            "Free",
            "Dofollow (plain links in the posts we checked)",
            "A build story written for developers"
          ],
          [
            "[G2](https://www.g2.com/)",
            "Free profile",
            "Not verified",
            "B2B buyers who read reviews before they buy"
          ],
          [
            "[AlternativeTo](https://alternativeto.net/)",
            "Free; paid priority review",
            "Nofollow (per its FAQ)",
            "People looking to replace an app they know"
          ],
          [
            "[SaaSHub](https://www.saashub.com/)",
            "Free",
            "Mixed",
            "Being listed as an alternative to bigger tools"
          ],
          [
            "[Uneed](https://www.uneed.best/)",
            "Free (50+ day queue); $19.99 or $39.99 to skip",
            "Mixed: depends on upvote score or plan",
            "Indie makers who can bring upvotes"
          ],
          [
            "[IndieShip](/submit) (our own)",
            "Free (live in 3 days); Premium $9",
            "Mixed: dofollow with our badge or Premium",
            "A quick launch this week"
          ],
          [
            "[LaunchIt](https://launchit.fast/)",
            "Free with a link back (about 2 months); Premium $24.99 ($19.99 on sale)",
            "Dofollow",
            "A permanent listing if you can wait"
          ],
          [
            "[Fazier](https://fazier.com/)",
            "Free with its badge; paid from $29",
            "Dofollow",
            "A launch day with reviews and a leaderboard"
          ],
          [
            "[DevHunt](https://devhunt.org/)",
            "Free listing; $49 launch",
            "Mixed: the paid launch is dofollow",
            "Developer tools"
          ],
          [
            "[Turbo0](https://turbo0.com/)",
            "Free if your DR is above 10 and you link back; $29.90",
            "Dofollow",
            "A tool listing reviewed within 2 weeks"
          ],
          [
            "[Twelve Tools](https://twelve.tools/)",
            "Free with a link back; $36",
            "Dofollow",
            "A tool listing reviewed within 72 hours"
          ],
          [
            "[PeerPush](https://peerpush.com/)",
            "Free queue; $45",
            "Dofollow",
            "A launch without a top 3 race"
          ],
          [
            "[OpenHunts](https://openhunts.com/)",
            "Free (long queue); $9.90",
            "Mixed: top 3 or Premium",
            "A cheap guaranteed paid link"
          ],
          [
            "[LaunchIgniter](https://launchigniter.com/)",
            "Free (top 3 of the week + badge); $12",
            "Dofollow",
            "The cheapest guaranteed link in our check"
          ],
          [
            "[TinyLaunch](https://www.tinylaunch.com/)",
            "Free; $39 Premium",
            "Mixed: top 3 or Premium",
            "Makers who can rally support on launch day"
          ],
          [
            "[Microlaunch](https://microlaunch.net/)",
            "Paid, from $39",
            "Dofollow",
            "A paid launch on a site that states DR 65+"
          ],
          [
            "[BetaList](https://betalist.com/)",
            "Paid only, refund if not picked",
            "Redirect through betalist.com",
            "Pre-launch and waitlist products"
          ],
          [
            "[SideProjectors](https://www.sideprojectors.com/)",
            "Free basic listing",
            "Nofollow",
            "Showing or selling a side project"
          ]
        ],
        "note": "Checked December 2026. Prices, queues and link rules change, so check your own listing once it's live."
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/saashub-submit.jpg",
        "alt": "SaaSHub Submit page saying it keeps a free list of 108 websites where you can submit your product",
        "width": 1440,
        "height": 900,
        "caption": "SaaSHub Submit page, December 2026. It keeps a free list of 108 places to submit."
      },
      {
        "type": "image",
        "src": "/images/are-directory-submissions-worth-it/g2-create-profile.jpg",
        "alt": "G2 page titled It all starts with a profile, with a Get Started button for software vendors",
        "width": 1440,
        "height": 900,
        "caption": "G2 create-a-profile page, December 2026"
      },
      {
        "type": "h3",
        "text": "A simple order to do them in"
      },
      {
        "type": "steps",
        "items": [
          {
            "title": "Write your asset doc (about 1 hour)",
            "text": "All text, images and links in one file. Use the [launch checklist](/tools/launch-checklist) so you don't miss anything."
          },
          {
            "title": "Start with the slow approvals",
            "text": "Submit to G2, AlternativeTo and SaaSHub first. They take the longest to review, so start their clocks early."
          },
          {
            "title": "Plan one launch day a week",
            "text": "Spread launches like Product Hunt, Uneed, IndieShip and Show HN over a few weeks, so each gets your full attention. The [launch date planner](/tools/launch-date-planner) helps you pick the days."
          },
          {
            "title": "Fill the quick tool directories in between",
            "text": "Turbo0, Twelve Tools, PeerPush and the rest take minutes each with your asset doc open."
          },
          {
            "title": "Log every live link",
            "text": "Keep a sheet with the date, the live URL and the link type. To check a link, right-click the \"Visit website\" button, pick Inspect and look for `nofollow` in the `rel` value."
          }
        ]
      },
      {
        "type": "h2",
        "text": "What results to expect, and when"
      },
      {
        "type": "p",
        "text": "Be patient. Here is a realistic timeline for a new site, based on Mann's guide and what the services themselves say. None of it is guaranteed."
      },
      {
        "type": "table",
        "head": [
          "When",
          "What usually happens",
          "What to do"
        ],
        "rows": [
          [
            "Days 1 to 14",
            "Listings get approved one by one. Some reject you, and some never reply. Launch days bring a short burst of visitors.",
            "Answer comments and confirmation emails. Log live links."
          ],
          [
            "Weeks 1 to 4",
            "New referring domains (sites that link to you) start to show in backlink tools as the pages get found.",
            "Check that your key listings are live and link to the right URL."
          ],
          [
            "Weeks 4 to 12",
            "DR may rise for a brand-new site. ListingSaaS states a typical rise from 0 to 10 to 20 in 4 to 8 weeks, and says it's not guaranteed.",
            "Keep publishing useful pages. Links help pages that deserve to rank."
          ],
          [
            "Month 3 and later",
            "Any ranking lift is slow and hard to pin on directories alone.",
            "Focus on content, comparisons and real links from people in your niche."
          ]
        ],
        "note": "A rough guide, not a promise. Results depend on your product, your niche and your starting point."
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Don't expect a flood of signups",
        "text": "Most directories send a trickle of visitors. One good launch day on a big site can send more people than 20 small directories put together. Treat directories as a base layer, and put your real effort into a few strong launches."
      },
      {
        "type": "h2",
        "text": "FAQ"
      },
      {
        "type": "faq",
        "items": [
          {
            "q": "Can directory submissions hurt my site?",
            "a": "A few listings on real, active directories won't hurt. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name low-quality directory links as link spam, so the risk is hundreds of junk links built only to move rankings. Pick directories that real people use."
          },
          {
            "q": "How many directories is enough?",
            "a": "There's no official number. For most SaaS products, 20 to 60 good directories is plenty, and Mann suggests 40 to 60. Add more only when they fit your niche."
          },
          {
            "q": "Are AI directories different?",
            "a": "AI tool directories work the same way, but only for products that really use AI. Many have free queues with paid fast lanes. Some also screen hard: AlternativeTo's FAQ says it declines thin wrappers around someone else's AI model."
          },
          {
            "q": "Does the link need to be dofollow?",
            "a": "No. A dofollow link can pass ranking value, but a nofollow listing can still send visitors, show up in brand searches and be read by AI assistants. Get a mix, and see which sites give dofollow links in our [dofollow check](/blog/launch-platforms-dofollow-backlinks)."
          },
          {
            "q": "Are startup directories dead in 2026?",
            "a": "No, but mass submission is. A focused list of directories your buyers visit still helps a new product get found. Hundreds of low-quality sites don't."
          },
          {
            "q": "Is a directory submission service worth the money?",
            "a": "It's worth it if the fee is less than what your hours are worth. Thirty directories take about 2.5 to 10 hours by hand, and services in our table start at $49. Check for the red flags above before you pay anyone, including us."
          },
          {
            "q": "Do I need a business email to submit?",
            "a": "For many small directories, any email works. Some bigger directories and review sites want an email on your own domain, or more proof that you own the company. Set one up before you start."
          }
        ]
      },
      {
        "type": "h2",
        "text": "Where to go from here"
      },
      {
        "type": "p",
        "text": "Want to start free? Use the 20-directory list above, and [launch on IndieShip](/submit) as one of your launch days: free launches go live in 3 days, and adding our [badge](/badges) makes the link dofollow."
      },
      {
        "type": "p",
        "text": "Rather skip the forms? Our [directory submission service](/directory-submission) does 30+ directories by hand for $49, with a report of every live link. Compare it with the other services above and pick what fits."
      },
      {
        "type": "related",
        "title": "Keep reading",
        "links": [
          {
            "href": "/blog/launch-platforms-dofollow-backlinks",
            "label": "Launch platforms with dofollow backlinks",
            "text": "We read the link code on 25 launch platforms."
          },
          {
            "href": "/blog/where-to-launch-your-startup",
            "label": "Where to launch your startup",
            "text": "The launch sites worth your time, and in what order."
          },
          {
            "href": "/directory-submission",
            "label": "Directory submission service",
            "text": "We submit your product to 30 to 100+ directories by hand."
          },
          {
            "href": "/tools/launch-checklist",
            "label": "Launch checklist",
            "text": "Everything to prepare before your launch day."
          },
          {
            "href": "/tools/launch-date-planner",
            "label": "Launch date planner",
            "text": "Pick your launch days and plan each platform around them."
          },
          {
            "href": "/blog/how-to-launch-on-indieship",
            "label": "How to launch on IndieShip",
            "text": "From submitting to launch day, step by step."
          }
        ]
      }
    ],
  },
  {
    slug: "launch-platforms-dofollow-backlinks",
    title: "Launch platforms with dofollow backlinks: we checked 25",
    description:
      "We opened real listings on 25 launch platforms and read the link code. See which give dofollow backlinks, what it costs and how long the free queue takes.",
    date: "2026-12-19",
    author: "IndieShip team",
    readMinutes: 16,
    cover: {
      src: "https://images.unsplash.com/photo-1559237705-a097e76c10c9",
      alt: "A close-up of a silver metal chain, its links joined together",
      author: "Markus Spiske",
      handle: "markusspiske",
    },
    body: [
      {
        "type": "p",
        "text": "Only 8 of the 25 launch platforms we checked gave a dofollow backlink on every listing we opened. Most others give one only if you pay, put their badge on your site, or finish in the top 3 that day. We opened real listing pages on each site on December 19, 2026, and read the link code ourselves. This page shows what we found, what each dofollow link costs, and how to check any link in 30 seconds."
      },
      {
        "type": "callout",
        "title": "Our own platform is in this list",
        "text": "IndieShip, the site you are reading, is our own launch platform. It's in the table too, with its real rules: free launches get a nofollow link unless you add our badge, and Premium launches get a dofollow link."
      },
      {
        "type": "h2",
        "text": "Dofollow, nofollow, ugc and sponsored: what the words mean"
      },
      {
        "type": "p",
        "text": "Every link on a web page is an `<a>` tag. The tag can carry a `rel` attribute, a small label that tells search engines how to treat the link."
      },
      {
        "type": "list",
        "items": [
          "**Dofollow** is not a real tag. It just means the link has no `nofollow`, `ugc` or `sponsored` label. Google treats it as a normal link, and it can pass ranking value to your site.",
          "**nofollow** asks search engines not to count the link as a vote for your site.",
          "**ugc** means \"user-generated content\", like forum posts and comments.",
          "**sponsored** marks paid links and ads.",
          "**noopener** and **noreferrer** are about browser security and privacy. They don't change how Google counts the link."
        ]
      },
      {
        "type": "p",
        "text": "Since 2019, Google says it treats `nofollow`, `ugc` and `sponsored` as \"hints\" ([Google Search Central blog](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)). So a nofollow link is not always worthless. But a plain link is the one you can count on."
      },
      {
        "type": "p",
        "text": "You will also see **Domain Rating (DR)** a lot. It's a 0 to 100 score from the SEO tool Ahrefs that estimates how strong a site's backlinks are. Many launch sites quote their own DR. In this article, we only show the DR a platform states about itself, and we say so."
      },
      {
        "type": "h2",
        "text": "How we checked"
      },
      {
        "type": "p",
        "text": "We wanted proof, not claims from pricing pages. Here is what we did on December 19, 2026:"
      },
      {
        "type": "list",
        "items": [
          "Opened 2 to 30 real product listing pages on each platform.",
          "Downloaded the raw HTML with `curl`, the way a search engine first sees it.",
          "Found the product's own website link (usually the \"Visit website\" button).",
          "Read its `rel` value, and checked the page's robots meta tag for a page-wide nofollow.",
          "Then read each platform's pricing or FAQ page to learn the rules behind what we saw."
        ],
        "ordered": true
      },
      {
        "type": "p",
        "text": "Four well-known sites blocked our checks with a bot wall: Product Hunt, Indie Hackers, Peerlist and There's An AI For That. We did not try to get around those walls. They are listed as \"not verified\" below, with what a named third party found."
      },
      {
        "type": "p",
        "text": "Some platforms showed both dofollow and nofollow links. That's not a bug. It means the link type depends on a rule (paid, badge, top 3). We mark those \"Mixed\" and explain the rule."
      },
      {
        "type": "h2",
        "text": "The table: link type on 25 launch platforms"
      },
      {
        "type": "callout",
        "tone": "warn",
        "text": "**Checked December 2026.** \"Link we saw\" is what we found in the page code. \"DR\" is the number the platform states about itself, not our measurement."
      },
      {
        "type": "table",
        "head": [
          "Platform",
          "Link we saw (listings checked)",
          "How to get a dofollow link",
          "Price of the dofollow option",
          "Free queue wait",
          "DR (platform's own claim)"
        ],
        "rows": [
          [
            "IndieShip (our own)",
            "Mixed (14 dofollow, 2 nofollow)",
            "Premium, or a free launch with our badge on your site",
            "$0 with badge; Premium $9 (listed $29, code LAUNCH19)",
            "3 days",
            "Not stated"
          ],
          [
            "Microlaunch",
            "Dofollow (14 of 14)",
            "Paid launch packages",
            "From $39 (Launch Pro, discount code; $49 regular)",
            "No free plan on its submit page",
            "65+"
          ],
          [
            "LaunchIt (launchit.fast)",
            "Dofollow (8 of 8)",
            "Every listing; free plan needs a link to LaunchIt on your site",
            "$0 with backlink; Premium $19.99 (sale)",
            "About 2 months",
            "Not stated"
          ],
          [
            "Fazier",
            "Dofollow (6 of 6)",
            "Free tier needs Fazier's badge; paid tiers include a backlink",
            "$0 with badge; Lite $29, Premium $49 (sale prices)",
            "Within 30 days",
            "86+ (paid tiers)"
          ],
          [
            "Turbo0",
            "Dofollow (5 of 5)",
            "Free: your site needs DR above 10 and a link to Turbo0",
            "$0; Basic $29.90",
            "Reviewed within 2 weeks",
            "Not stated"
          ],
          [
            "Twelve Tools",
            "Dofollow (4 of 4)",
            "Free: link to Twelve Tools on your site",
            "$0; Pro $36",
            "Reviewed within 72 hours",
            "Not stated"
          ],
          [
            "PeerPush",
            "Dofollow (3 of 3)",
            "Link type not stated by PeerPush",
            "$0 (queue); Standard $45",
            "Long, not stated",
            "Not stated"
          ],
          [
            "LaunchIgniter",
            "Dofollow (2 of 2)",
            "Free: top 3 of the week + badge; paid: guaranteed",
            "Basic $12",
            "Not fixed",
            "76"
          ],
          [
            "DEV Community (#showdev post)",
            "Plain links in posts (2 of 2)",
            "Write a useful post that links to your product",
            "Free",
            "Instant",
            "Not stated"
          ],
          [
            "BetaList",
            "Redirect: main button has no nofollow, goes through a 301 on betalist.com",
            "Paid submission only; BetaList says featured listings get a dofollow link via the redirect",
            "Shown at the end of the submit form",
            "Depends on plan",
            "Not stated"
          ],
          [
            "Uneed",
            "Mixed (8 dofollow, 1 nofollow)",
            "Free: upvote score 20; Fast-track: score 10; Skip the line: guaranteed",
            "Fast-track $19.99; Skip the line $39.99",
            "At least 50 days",
            "77"
          ],
          [
            "DevHunt",
            "Mixed (4 dofollow, 1 nofollow)",
            "Paid launch; free listings are nofollow",
            "$49",
            "Free listing has no launch week",
            "71 (Ahrefs)"
          ],
          [
            "OpenHunts",
            "Mixed (7 dofollow, 6 nofollow)",
            "Free: top 3 only; Premium: guaranteed",
            "Premium $9.90",
            "About 60 weeks (or add badge to skip)",
            "Not stated"
          ],
          [
            "TinyLaunch",
            "Mixed (2 dofollow, 2 nofollow)",
            "Free: top 3 only; Premium: guaranteed",
            "$39",
            "Not stated",
            "Not stated"
          ],
          [
            "Aura++",
            "Mixed (4 dofollow, 1 nofollow)",
            "Free: top 3 that day + badge; Premium: guaranteed",
            "$29",
            "5 free slots a day",
            "74"
          ],
          [
            "Firsto",
            "Mixed (1 dofollow, 3 nofollow)",
            "Free: top 3 that day + badge; Premium: guaranteed",
            "$19.90",
            "About 180 days",
            "58"
          ],
          [
            "FoundrList",
            "Mixed (2 dofollow, 2 nofollow)",
            "Paid \"Standard\" launch or higher; free and $9 Basic are nofollow",
            "$39",
            "At least 4 weeks",
            "74 (71 on Ahrefs' new scale, per FoundrList)"
          ],
          [
            "ShipBoost",
            "Mixed (1 dofollow, 1 nofollow)",
            "Premium is guaranteed; free needs badge, link type not stated",
            "$19",
            "Not stated",
            "Not stated"
          ],
          [
            "SaaSHub",
            "Mixed (2 dofollow, 2 nofollow)",
            "Rule not published",
            "Free listing",
            "Not stated",
            "Not stated"
          ],
          [
            "PitchWall (was BetaPage)",
            "Mixed (3 dofollow, 7 nofollow)",
            "Pricing page says every plan is dofollow; most listings we saw were not",
            "Pro $49; Premium $99",
            "30+ days",
            "70 (Ahrefs)"
          ],
          [
            "Tiny Startups",
            "Mostly nofollow (2 dofollow, 9 nofollow)",
            "Says you can earn a dofollow link; rule not published",
            "Not stated",
            "Not stated",
            "71"
          ],
          [
            "StartupBase",
            "Nofollow (2 of 2)",
            "Paid launch, or top 3 of the day",
            "Standard $19; Premium $29",
            "Not stated (badge shortens it)",
            "77 (Ahrefs)"
          ],
          [
            "Hacker News (Show HN)",
            "Mixed (15 plain, 12 nofollow of 27 posts)",
            "Get upvotes: posts with 13 points or fewer had nofollow; 15 or more did not",
            "Free",
            "Instant",
            "Not stated"
          ],
          [
            "SideProjectors",
            "nofollow ugc (2 of 2)",
            "None seen",
            "Free basic listing",
            "Reviewed",
            "Not stated"
          ],
          [
            "Launching Next",
            "nofollow (3 of 3)",
            "None seen",
            "Not checked (submit page behind a bot check)",
            "Not checked",
            "Not stated"
          ]
        ]
      },
      {
        "type": "p",
        "text": "**Not verified (blocked our check with a bot wall):**"
      },
      {
        "type": "list",
        "items": [
          "**Product Hunt:** not verified by us. A HackerNoon check from September 2026 found its \"Visit website\" link uses `ugc` ([source](https://hackernoon.com/i-checked-the-rel-attribute-on-20-platforms-most-backlinks-pass-nothing)).",
          "**Indie Hackers:** not verified by us. The same HackerNoon check found `nofollow`.",
          "**Peerlist Launchpad:** not verified.",
          "**There's An AI For That:** not verified."
        ]
      },
      {
        "type": "p",
        "text": "Prices checked December 2026. Sale prices can end at any time."
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/devhunt-faq.jpg",
        "alt": "The DevHunt FAQ page saying free listings get a nofollow link and paid launches get a dofollow link",
        "width": 1440,
        "height": 900,
        "caption": "DevHunt FAQ page, December 2026"
      },
      {
        "type": "h2",
        "text": "Free platforms with a dofollow link"
      },
      {
        "type": "p",
        "text": "These gave a dofollow link on every listing we checked, without a paid plan. Almost all of them ask for something back, usually a link to them on your site."
      },
      {
        "type": "h3",
        "text": "LaunchIt (launchit.fast)"
      },
      {
        "type": "p",
        "text": "LaunchIt is a daily launch site with a big directory section. Its FAQ says every listing links to your site with a standard link, and all 8 listings we opened agreed."
      },
      {
        "type": "list",
        "items": [
          "**Price:** free, or Premium $19.99 one time (holiday sale; $24.99 regular)",
          "**Free plan catch:** you must link to LaunchIt from your site before approval",
          "**Wait:** the earliest free slot is about two months away"
        ]
      },
      {
        "type": "proscons",
        "pros": [
          "Dofollow on all 8 listings we checked",
          "Free listing never expires, per its pricing page",
          "Premium lets you launch as early as tomorrow"
        ],
        "cons": [
          "Free plan needs a backlink from your site",
          "About 2 months wait on the free plan",
          "Domain dates from October 2025 (per Gappsy), so it is still young"
        ],
        "bestFor": "makers who can wait 2 months and don't mind adding a link back."
      },
      {
        "type": "h3",
        "text": "Fazier"
      },
      {
        "type": "p",
        "text": "Fazier is a daily launch platform with reviews and a leaderboard. All 6 listings we checked had dofollow links."
      },
      {
        "type": "list",
        "items": [
          "**Price:** free with badge; Lite $29, Premium $49, Super $99 (sale prices on its submit page)",
          "**Free plan catch:** you must add Fazier's badge or link to your homepage or footer",
          "**Wait:** free launches are reviewed and listed within 30 days"
        ]
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/fazier-home.jpg",
        "alt": "Fazier home page with sponsored products and today's launches",
        "width": 1440,
        "height": 900,
        "caption": "Fazier home page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "Dofollow on all 6 listings we checked",
          "Paid tiers let you pick your date",
          "Fazier states a DR of 86+ for its paid backlink"
        ],
        "cons": [
          "Free tier needs its badge on your site",
          "Up to 30 days wait for free",
          "Only the top Super tier ($99) says \"dofollow\" in words; the others just say \"backlink\""
        ],
        "bestFor": "makers fine with a badge who want a strong link without paying."
      },
      {
        "type": "h3",
        "text": "Turbo0 and Twelve Tools"
      },
      {
        "type": "p",
        "text": "Both are tool directories rather than daily launch sites. Both were dofollow on every listing we checked (5 of 5 and 4 of 4)."
      },
      {
        "type": "list",
        "items": [
          "**Turbo0:** free if your site has a DR above 10 and links to Turbo0. Reviewed within 2 weeks. Basic is $29.90.",
          "**Twelve Tools:** free with a link back to Twelve Tools, reviewed within 72 hours. Pro is $36 and needs no link back."
        ]
      },
      {
        "type": "proscons",
        "pros": [
          "Quick reviews (72 hours to 2 weeks)",
          "Clear rules on the pricing page"
        ],
        "cons": [
          "Small audiences compared with daily launch sites",
          "Free plans need a link from your site",
          "Turbo0's free plan shuts out brand-new sites with DR under 10"
        ],
        "bestFor": "quick, permanent listings while you wait for bigger launches."
      },
      {
        "type": "h3",
        "text": "PeerPush and DEV Community"
      },
      {
        "type": "p",
        "text": "PeerPush was dofollow on all 3 listings we checked. It doesn't state the link type on its pricing page, and it says the free queue can be long. The $45 Standard launch goes live right away."
      },
      {
        "type": "p",
        "text": "DEV Community is not a launch site. But a helpful #showdev post about how you built your product can link to it, and the 2 posts we checked had plain links. Write for developers, not as an ad."
      },
      {
        "type": "h2",
        "text": "Paid or conditional dofollow links"
      },
      {
        "type": "p",
        "text": "Most platforms now tie the dofollow link to money, a badge, or a good ranking. Here are the ones worth knowing."
      },
      {
        "type": "h3",
        "text": "Uneed: score rules"
      },
      {
        "type": "p",
        "text": "Uneed is a daily launch platform that says it has a 77 DR. Its link rules depend on your upvote score:"
      },
      {
        "type": "list",
        "items": [
          "**Free (\"Join the line\"):** your date is at least 50 days out. You need a score of 10 to stay published and 20 for a dofollow link.",
          "**Fast-track ($19.99):** a slot in about 14 days. Dofollow with a score of 10.",
          "**Skip the line ($39.99):** you pick the date. Dofollow is guaranteed."
        ]
      },
      {
        "type": "p",
        "text": "We saw this in practice: 8 of 9 listings were dofollow, and 1 was nofollow."
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/uneed-home.jpg",
        "alt": "Uneed home page with launch countdown and today's best products",
        "width": 1440,
        "height": 900,
        "caption": "Uneed home page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "Clear, public score rules",
          "Large stated audience: its home page showed about 137,900 visits this month",
          "Skip the line guarantees the link"
        ],
        "cons": [
          "Free launches wait at least 50 days",
          "Free dofollow needs a score of 20, which takes real support",
          "Guaranteed link costs $39.99"
        ],
        "bestFor": "makers with a community who can bring upvotes, or anyone happy to pay $39.99."
      },
      {
        "type": "h3",
        "text": "LaunchIt's backlink-required free plan"
      },
      {
        "type": "p",
        "text": "LaunchIt (above) is the clearest example of a growing trend. The link is free, but only if you link back first. That is a link swap. It works, but don't do it with dozens of sites at once."
      },
      {
        "type": "h3",
        "text": "IndieShip Premium (our own platform)"
      },
      {
        "type": "p",
        "text": "IndieShip is our own platform, so judge this part with that in mind. Here are the rules from our code and our live pages:"
      },
      {
        "type": "list",
        "items": [
          "**Free launch:** goes live 3 days after you submit. The link is nofollow unless our [launch badge](/badges) is on your site. With the badge, it becomes dofollow and you're approved instantly.",
          "**Premium ($9 one time, listed $29, launch code LAUNCH19):** live today or any day in the next 30, featured for 7 days, with a permanent dofollow link."
        ]
      },
      {
        "type": "p",
        "text": "We checked this live: a Premium listing (billchaser) had a plain link, and two free listings without the badge (opengames, star-against-the-dark) had `nofollow`."
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/indieship-pricing.jpg",
        "alt": "IndieShip pricing page showing the free launch and the $9 Premium launch",
        "width": 1440,
        "height": 900,
        "caption": "IndieShip pricing page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "Free launch is live in 3 days, one of the shortest waits in the table",
          "$9 Premium is among the cheapest guaranteed dofollow options we found",
          "No top 3 or upvote rule for the dofollow link"
        ],
        "cons": [
          "Newer platform with a smaller audience: 104 launches in the last 30 days, per our home page",
          "Free launches are nofollow unless you add the badge",
          "We don't publish a DR number"
        ],
        "bestFor": "makers who want a fast, cheap, guaranteed dofollow link and a launch day this week. See [pricing](/pricing) or [submit your product](/submit)."
      },
      {
        "type": "h3",
        "text": "Top 3 platforms: OpenHunts, TinyLaunch, Firsto, Aura++, LaunchIgniter, StartupBase"
      },
      {
        "type": "p",
        "text": "These all give free launches a dofollow link only if you finish in the top 3. Some also want their badge. Everyone else pays for a guaranteed link."
      },
      {
        "type": "list",
        "items": [
          "**OpenHunts:** free queue about 60 weeks (badge skips it). Premium $9.90 guarantees dofollow.",
          "**TinyLaunch:** top 3 only on free. Premium $39 guarantees the link.",
          "**Firsto:** top 3 + badge on free, about 180 days wait. Premium $19.90.",
          "**Aura++:** top 3 + badge on free. Premium $29.",
          "**LaunchIgniter:** top 3 of the week + badge on free. Basic $12 is the cheapest guaranteed link in this group.",
          "**StartupBase:** top 3 of the day on free. Standard $19, Premium $29. Both listings we checked were nofollow."
        ]
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/firsto-pricing.jpg",
        "alt": "Firsto pricing page showing the free 180-day queue and the $19.90 Premium launch",
        "width": 1440,
        "height": 900,
        "caption": "Firsto pricing page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "A real free path to a dofollow link if you rank well",
          "Cheap paid options ($9.90 to $39)"
        ],
        "cons": [
          "Top 3 is hard without an audience of your own",
          "Free queues of 60 weeks (OpenHunts) and 180 days (Firsto)",
          "Most also need their badge on your site"
        ],
        "bestFor": "makers who can rally upvotes on launch day, or who want a cheap paid link."
      },
      {
        "type": "h3",
        "text": "DevHunt and FoundrList: paid only"
      },
      {
        "type": "list",
        "items": [
          "**DevHunt** is a weekly launch site for developer tools. Listing is free with a nofollow link. A $49 launch turns it into a dofollow link that DevHunt says is permanent.",
          "**FoundrList:** free and $9 Basic launches are nofollow. Standard ($39) and up are dofollow, and FoundrList says the link stays as long as the listing is live."
        ]
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/devhunt-home.jpg",
        "alt": "DevHunt home page showing this week's dev tool launches",
        "width": 1440,
        "height": 900,
        "caption": "DevHunt home page, December 2026"
      },
      {
        "type": "h3",
        "text": "BetaList: a redirect"
      },
      {
        "type": "p",
        "text": "BetaList is now paid only, with a full refund if you're not selected. Its \"Visit website\" button has no nofollow. But it points to a betalist.com address that 301-redirects to your site. BetaList's FAQ says this passes link value. Some SEO tools will show the BetaList address instead of yours."
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/betalist-home.jpg",
        "alt": "BetaList home page showing today's featured startups",
        "width": 1440,
        "height": 900,
        "caption": "BetaList home page, December 2026"
      },
      {
        "type": "h2",
        "text": "Big names that use nofollow or ugc"
      },
      {
        "type": "p",
        "text": "The famous sites send the most visitors, but they mostly don't give dofollow links."
      },
      {
        "type": "list",
        "items": [
          "**Product Hunt:** we couldn't load it past its bot check. HackerNoon found its \"Visit website\" link uses `ugc` in September 2026.",
          "**Hacker News (Show HN):** mixed. In our sample of 27 Show HN posts that linked to a site, every post with 13 points or fewer had `nofollow`. Every post with 15 points or more had a plain link. Hacker News does not publish the exact rule.",
          "**Indie Hackers:** we couldn't load it. HackerNoon found `nofollow`.",
          "**SideProjectors:** `nofollow ugc` on both listings we checked."
        ]
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/hacker-news-show.jpg",
        "alt": "Hacker News Show HN page with posts and their points",
        "width": 1440,
        "height": 900,
        "caption": "Hacker News Show page, December 2026"
      },
      {
        "type": "h2",
        "text": "Are nofollow launches still worth it?"
      },
      {
        "type": "p",
        "text": "Yes, often more than a dofollow link from a quiet site. Here's why:"
      },
      {
        "type": "list",
        "items": [
          "**Visitors are the point.** One good day on Product Hunt or Hacker News can bring more users than 20 small directories.",
          "**Other people link to you.** Bloggers and newsletter writers find new tools on big launch sites, then write about them with normal links.",
          "**AI assistants read these pages.** ChatGPT and others pull from well-known sites when they recommend tools. Nofollow doesn't stop them reading the page.",
          "**Google treats nofollow as a hint**, not a hard block, since 2019."
        ]
      },
      {
        "type": "p",
        "text": "A good plan: use big sites for users and feedback. Use a handful of dofollow platforms for steady backlinks. Our guide on [where to launch your startup](/blog/where-to-launch-your-startup) has a simple plan for doing both."
      },
      {
        "type": "h2",
        "text": "How to check any link yourself"
      },
      {
        "type": "p",
        "text": "You don't need an SEO tool. It takes about 30 seconds."
      },
      {
        "type": "p",
        "text": "**In your browser (Chrome, Edge, Firefox):**"
      },
      {
        "type": "list",
        "items": [
          "Open the platform's page for your product.",
          "Right-click the \"Visit website\" button and pick **Inspect**.",
          "Look at the highlighted `<a>` tag in the panel that opens.",
          "Find `rel=\"...\"`. If it contains `nofollow`, `ugc` or `sponsored`, the link is not a plain dofollow link. If there's no `rel`, or only `noopener` or `noreferrer`, it is dofollow.",
          "Check the link goes to your site, not to a redirect on the platform's own domain.",
          "Press Ctrl+U (Cmd+Option+U on a Mac) to view the page source. Search for `name=\"robots\"`. If it says `nofollow`, every link on the page is nofollow."
        ],
        "ordered": true
      },
      {
        "type": "p",
        "text": "**In a terminal:**"
      },
      {
        "type": "code",
        "text": "curl -s https://indieship.app/products/billchaser \\\n  | grep -o '<a[^>]*>Visit website' \\\n  | grep -o 'href=\"[^\"]*\"\\|rel=\"[^\"]*\"'"
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/curl-rel-check.jpg",
        "alt": "Terminal output of two curl checks: one IndieShip listing shows rel noopener, the other shows rel noopener nofollow",
        "width": 1440,
        "height": 419,
        "caption": "Real output of a curl check on two IndieShip listings, December 2026. The first is Premium (dofollow). The second is a free launch without the badge (nofollow)."
      },
      {
        "type": "p",
        "text": "Some sites build pages with JavaScript, so `curl` shows nothing useful. Use the browser method for those."
      },
      {
        "type": "h2",
        "text": "Common mistakes"
      },
      {
        "type": "list",
        "items": [
          "**Trusting the pricing page.** PitchWall says every plan is dofollow, but 7 of the 10 listings we opened were nofollow. Always check your own listing.",
          "**Removing the badge later.** On badge-based sites, the dofollow link depends on the badge. Keep it on your site.",
          "**Ignoring redirects.** A link to `platform.com/out/yoursite` is harder to rely on than a direct link. Some sites even block those addresses in robots.txt (PitchWall does)."
        ]
      },
      {
        "type": "h2",
        "text": "FAQ"
      },
      {
        "type": "faq",
        "items": [
          {
            "q": "Is Product Hunt dofollow?",
            "a": "We couldn't check it ourselves because Product Hunt showed a bot check. A HackerNoon test in September 2026 found its \"Visit website\" link uses `rel=\"ugc\"`, so treat it as not dofollow. Launch there for visitors and feedback, not for the backlink."
          },
          {
            "q": "Does BetaList give a dofollow link?",
            "a": "Sort of. Its main button has no nofollow, but it goes through a 301 redirect on betalist.com before reaching your site. BetaList says featured listings get a dofollow link this way. Submissions are now paid only, with a refund if you're not picked."
          },
          {
            "q": "Is the Uneed backlink dofollow?",
            "a": "It depends on your plan and score. Free launches need an upvote score of 20 for a dofollow link. Fast-track ($19.99) needs a score of 10, and Skip the line ($39.99) guarantees it."
          },
          {
            "q": "Where can startups get free dofollow backlinks?",
            "a": "In our check, LaunchIt, Fazier, Turbo0 and Twelve Tools gave dofollow links on free plans, but each wants a link back to them. IndieShip gives free launches a dofollow link once our badge is on your site. Top 3 platforms (OpenHunts, Firsto, Aura++ and others) also give one for free if you rank well."
          },
          {
            "q": "Do dofollow links from launch platforms help SEO?",
            "a": "They can help a new site get found and crawled, and they add to your link profile. But they are one small part of SEO. A few links from real, relevant sites usually matter more than many directory links."
          },
          {
            "q": "How many launch platform links is too many?",
            "a": "There's no official number. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) warn against links made mainly to game rankings, so pick platforms where real people might find you. A steady handful of real launches over a few months is normal for a new product. Hundreds of junk directories in one week is not."
          },
          {
            "q": "Do the links stay forever?",
            "a": "Some platforms promise it. DevHunt, IndieShip, LaunchIt and LaunchIgniter all say their paid links are permanent or lifetime, and FoundrList says its link stays while the listing is live. On badge or top 3 sites, assume the link depends on the rule, and check your listing now and then."
          }
        ]
      },
      {
        "type": "h2",
        "text": "Launch where it fits"
      },
      {
        "type": "p",
        "text": "If you want a dofollow link this week, without a top 3 race or a 2-month queue, [launch on IndieShip](/submit). Free launches go live in 3 days (dofollow with our badge), and Premium is $9 for a permanent dofollow link and 7 days on the home page."
      },
      {
        "type": "p",
        "text": "Don't have time to submit to dozens of sites yourself? Our [directory submission service](/directory-submission) does it by hand, from $49 for 30+ directories."
      },
      {
        "type": "related",
        "title": "Keep reading",
        "links": [
          {
            "href": "/blog/where-to-launch-your-startup",
            "label": "Where to launch your startup",
            "text": "The launch sites worth your time, and in what order."
          },
          {
            "href": "/blog/how-to-launch-on-indieship",
            "label": "How to launch on IndieShip",
            "text": "From submitting to launch day, step by step."
          },
          {
            "href": "/directory-submission",
            "label": "Directory submission service",
            "text": "We submit your product to 30 to 100+ directories by hand."
          },
          {
            "href": "/tools/launch-date-planner",
            "label": "Launch date planner",
            "text": "Pick a launch day and plan every platform around it."
          },
          {
            "href": "/tools/launch-checklist",
            "label": "Launch checklist",
            "text": "Everything to prepare before your launch day."
          },
          {
            "href": "/badges",
            "label": "IndieShip badges",
            "text": "Add the badge to turn your free launch link dofollow."
          }
        ]
      }
    ],
  },
  {
    slug: "how-to-launch-on-indieship",
    title: "How to launch your product on IndieShip and get your first users",
    description:
      "A step-by-step guide to launching on IndieShip: what to prepare, how to pick your day, and what to do on launch day so people actually find you.",
    date: "2026-11-26",
    author: "IndieShip team",
    readMinutes: 5,
    cover: {
      src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
      alt: "A laptop on a wooden desk next to a small plant",
      author: "Kari Shea",
      handle: "karishea",
    },
    body: [
      {
        type: "p",
        text: "A launch isn't one big moment. It's a few small things done well: a clear page, a good day, and a handful of people who care enough to try it. Here's how to do each of them on IndieShip.",
      },
      { type: "h2", text: "Before launch day" },
      {
        type: "steps",
        items: [
          {
            title: "Write one sentence that says what it does",
            text: 'Your tagline is the first thing people read on the launch card. Say what the product does and who it\'s for, in plain words. "Invoices for freelancers that chase late payments for you" beats "The future of billing".',
          },
          {
            title: "Show it working",
            text: "Add 3 to 5 screenshots of the real product. The first one is your cover, so pick the screen that explains the most at a glance.",
          },
          {
            title: "Describe the problem, then the fix",
            text: "In the description, start with the problem your users have, then how your product solves it. This also helps AI assistants understand and recommend your product.",
          },
          {
            title: "Add a deal (optional)",
            text: "A discount code for IndieShip visitors shows on your launch card and on the Deals page. It gives people one more reason to try you today.",
          },
        ],
      },
      { type: "h2", text: "Picking your day" },
      {
        type: "p",
        text: "Free launches go live 3 days after you submit, and are approved instantly once our badge is on your site. Premium launches go live today or on any day you pick in the next 30, and are featured at the top for 7 days. Pick a day when you can be around to reply to comments.",
      },
      { type: "h2", text: "On launch day" },
      {
        type: "list",
        items: [
          "Share your launch link with people who already know you: your newsletter, your X or LinkedIn followers, your users.",
          "Reply to every comment. People notice makers who show up.",
          "Ask for honest feedback, not just upvotes. The feedback is the useful part.",
          "Add the IndieShip badge to your site. Free launches need it for a dofollow backlink, and it shows visitors you launched.",
        ],
      },
      { type: "h2", text: "After launch day" },
      {
        type: "p",
        text: "Your product page stays up for good, with your link, reviews and comments. The top three launches of each day, week and month go into the Hall of Fame. Keep your page up to date, and add a deal later if you didn't at launch.",
      },
    ],
  },
  {
    slug: "where-to-launch-your-startup",
    title: "Where to launch your startup: a simple plan for launch directories",
    description:
      "Launch directories can bring your first visitors and backlinks. Here's how to pick them, what to prepare once, and how to avoid wasting a week on submissions.",
    date: "2026-11-24",
    author: "IndieShip team",
    readMinutes: 4,
    cover: {
      src: "https://images.unsplash.com/photo-1620275765334-4ed948bb4502",
      alt: "An open notebook and pen on a desk between a laptop and a tablet",
      author: "Justin Morgan",
      handle: "justin_morgan",
    },
    body: [
      {
        type: "p",
        text: "There are hundreds of sites where you can list a new product. A few send real visitors; many mostly give you a backlink. Both are useful, but they need different amounts of effort.",
      },
      { type: "h2", text: "Prepare your launch kit once" },
      {
        type: "p",
        text: "Almost every directory asks for the same things. Write them once and reuse them:",
      },
      {
        type: "list",
        items: [
          "Product name, website and a one-line tagline (under 60 characters)",
          "A short description (2 to 3 sentences) and a longer one (a paragraph)",
          "A square logo, at least 240 × 240",
          "3 to 5 screenshots, about 1270 × 760",
          "Your categories and pricing (free, freemium or paid)",
        ],
      },
      { type: "h2", text: "Start with the sites that have an audience" },
      {
        type: "p",
        text: "Launch platforms with a daily or weekly feed, like IndieShip, put you in front of people looking for new tools that day. Spend your time there first: write a good page, reply to comments and share your link.",
      },
      { type: "h2", text: "Then the long tail" },
      {
        type: "p",
        text: "Smaller directories mostly help with search: more sites linking to you, and more places your product is described. They take a few minutes each, which adds up quickly. If you'd rather not spend the days, our directory submission service does it by hand and sends you a report with every live link.",
      },
      { type: "h2", text: "Keep a list" },
      {
        type: "p",
        text: "Track where you submitted, when, and the live link once it's approved. It makes it easy to update your listings later when your product changes.",
      },
    ],
  },
];

export const getPost = (slug: string) =>
  posts.find((p) => p.slug === slug) ?? null;

export const postDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// Unsplash photo at a given width (their CDN resizes and compresses it)
export const coverUrl = (src: string, width: number) =>
  `${src}?auto=format&fit=crop&w=${width}&q=75`;

// Credit links back to Unsplash, as their guidelines ask
const utm = "utm_source=indieship&utm_medium=referral";
export const creditLinks = (handle: string) => ({
  author: `https://unsplash.com/@${handle}?${utm}`,
  unsplash: `https://unsplash.com/?${utm}`,
});
