import type { Section } from "./toolkit/types";

// Buying guides and FAQs under each category and platform page, so every
// browse page explains its topic, not just lists launches. Text may hold
// [words](/path) links.
export type Guide = {
  // Search title and description for the page
  title: string;
  description: string;
  // One or two sentences under the heading
  intro: string;
  sections: Section[];
  faqs: { q: string; a: string }[];
};

// ─── Categories (by category name) ───────────────────────────

export const categoryGuides: Record<string, Guide> = {
  AI: {
    title: "Best AI tools from indie makers (2026)",
    description:
      "Discover new AI tools built by indie makers and startups: writing, coding, image, research and automation apps, ranked by community upvotes and reviews.",
    intro:
      "New AI tools from independent makers and small teams: writing assistants, coding helpers, research, image and automation apps, ranked by the IndieShip community.",
    sections: [
      {
        h: "How to choose an AI tool",
        list: [
          "Start from the job, not the model: pick the tool that does your exact task, like summarising calls or drafting replies.",
          "Check what happens to your data: whether it's stored, and whether it's used to train models.",
          "Try it on your real work during a free trial. Demos are always the best case.",
          "Look at the price per use. Many AI tools charge by credits, which can add up.",
          "Read reviews from people with the same use case as you.",
        ],
      },
      {
        h: "Why indie AI tools are worth a look",
        p: [
          "Big AI platforms do a bit of everything. Indie makers usually build for one narrow job and do it well, often with a simpler interface and a fairer price. You can also talk to the person who built it: most makers here reply to comments on their launch page.",
          "Many launches offer a discount for IndieShip visitors. See them all on the [deals page](/deals).",
        ],
      },
      {
        h: "Launching an AI product?",
        p: [
          'Say what your tool does in plain words. "AI-powered" isn\'t a benefit on its own. Write a clear one-liner with the [tagline generator](/tools/tagline-generator), check your page with the [AI search readiness checker](/tools/ai-search-readiness-checker), then [launch it on IndieShip](/submit).',
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best AI tools for startups?",
        a: "The ones that save your team time on a real, repeated task. This page ranks AI launches by community upvotes and reviews, so start with the top-rated ones in your area.",
      },
      {
        q: "Are there free AI tools here?",
        a: "Yes. Many launches have a free plan or a free trial; check the price on each product page.",
      },
      {
        q: "How are AI tools ranked on IndieShip?",
        a: "By upvotes and reviews from the community. Switch between Recent, Best and Top rated above the list.",
      },
      {
        q: "Is my data safe with AI tools?",
        a: "It depends on the tool. Read each product's privacy policy, and look for clear answers on storage and model training before you upload anything sensitive.",
      },
      {
        q: "How do I list my AI tool?",
        a: "[Submit it for free](/submit). Free launches go live from the queue, and Premium launches go live today.",
      },
    ],
  },
  Productivity: {
    title: "Best productivity tools from indie makers (2026)",
    description:
      "New productivity apps from indie makers: task managers, notes, calendars, focus and automation tools, ranked by community upvotes and reviews.",
    intro:
      "Task managers, notes, calendars, focus and automation apps from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "How to pick a productivity app that sticks",
        list: [
          "Fix one problem at a time: a missed-deadlines problem needs a different tool than a too-many-tabs problem.",
          "Fewer features often means you'll actually use it.",
          "Check it works where you work: phone, desktop, browser, and with your calendar or email.",
          "Make sure you can export your data if you switch later.",
          "Give it two weeks before judging. New habits take time.",
        ],
      },
      {
        h: "Small tools, big time savings",
        p: [
          "Indie productivity apps are often built by people scratching their own itch: one workflow, done properly. Read the maker's comment on each launch page to see why it exists and whether that matches your problem.",
          "Running a small business? The [SaaS and startup calculators](/tools/category/calculators) and [developer utilities](/tools/category/developer) are free too.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best productivity tools for small teams?",
        a: "Ones that are simple enough for everyone to use daily. Sort this page by Best or Top rated to see what the community likes most.",
      },
      {
        q: "Are these productivity apps free?",
        a: "Many have a free plan. Check the price on each product page, and look for deals for IndieShip visitors.",
      },
      {
        q: "Can I find Mac or iPhone productivity apps here?",
        a: "Yes. Browse by platform: [Mac apps](/platforms/mac), [iOS apps](/platforms/ios) and [web apps](/platforms/web).",
      },
      {
        q: "How do I launch my productivity app?",
        a: "[Submit it for free](/submit) and get your own product page, upvotes, reviews and a backlink.",
      },
    ],
  },
  DevTool: {
    title: "Best developer tools from indie makers (2026)",
    description:
      "New developer tools from indie hackers: APIs, CLIs, testing, deployment, monitoring and code helpers, ranked by community upvotes and reviews.",
    intro:
      "APIs, command-line tools, testing, deployment, monitoring and code helpers from independent developers, ranked by the IndieShip community.",
    sections: [
      {
        h: "What to check before adopting a developer tool",
        list: [
          "Docs: can you get to a working example in 10 minutes?",
          "Lock-in: open formats, an export path, or an open-source core.",
          "Pricing as you grow: free tiers are great until usage-based pricing kicks in.",
          "Maintenance: recent updates, a public changelog and someone answering issues.",
          "Security: where your code, keys and data go.",
        ],
      },
      {
        h: "Built by developers, for developers",
        p: [
          "Many tools here started as a side project to fix one annoying part of a maker's own workflow. Ask questions on the launch page; makers usually answer the same day.",
          "Need a quick utility? Format JSON, encode Base64, generate UUIDs and more with the free [developer tools](/tools/category/developer). IndieShip also has a public [API and MCP server](/developers).",
        ],
      },
      {
        h: "Launching a developer tool?",
        p: [
          "Show code in your screenshots, link to your docs and changelog, and say which stack it works with. Write release notes with the [changelog generator](/tools/changelog-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best developer tools for indie hackers?",
        a: "Ones that remove repetitive work without locking you in. Sort by Best or Top rated to see the community's favourites.",
      },
      {
        q: "Are there open-source developer tools here?",
        a: "Yes, some makers launch open-source projects or open-core products. Check each product page for its license and pricing.",
      },
      {
        q: "Does IndieShip have an API?",
        a: "Yes, a free public API and an MCP server for AI assistants. See the [developer docs](/developers).",
      },
      {
        q: "How do I list my developer tool?",
        a: "[Submit it for free](/submit). Add your docs link and a code screenshot so developers can judge it quickly.",
      },
    ],
  },
  Design: {
    title: "Best design tools from indie makers (2026)",
    description:
      "New design tools from indie makers: UI kits, mockups, icons, color, illustration and prototyping apps, ranked by community upvotes and reviews.",
    intro:
      "UI kits, mockups, icons, color, illustration and prototyping tools from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "Choosing a design tool",
        list: [
          "Does it fit your workflow: export formats, plugins for the app you already use?",
          "License: can you use the assets in commercial projects?",
          "Learning curve: will you be productive this week?",
          "Collaboration: can teammates and clients comment or edit?",
        ],
      },
      {
        h: "Free design helpers",
        p: [
          "Build a palette with the [color palette generator](/tools/color-palette-generator), check readability with the [contrast checker](/tools/color-contrast-checker), make a [favicon](/tools/favicon-generator) or a [CSS gradient](/tools/css-gradient-generator). All free, in your browser.",
        ],
      },
      {
        h: "Launching a design product?",
        p: [
          "Design tools sell with visuals: lead with your best screenshot or a short video. Use real examples made with your tool, then [launch it on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best design tools for non-designers?",
        a: "Tools with templates and smart defaults. Look for launches whose makers mention beginners or founders in their description.",
      },
      {
        q: "Can I use these design assets commercially?",
        a: "It depends on each product's license. Check the product's website before using assets in client or paid work.",
      },
      {
        q: "Are there free design tools here?",
        a: "Yes, many launches have free plans, and IndieShip's own [branding and design tools](/tools/category/branding) are all free.",
      },
      {
        q: "How do I launch my design tool?",
        a: "[Submit it for free](/submit). Strong screenshots make the biggest difference for design products.",
      },
    ],
  },
  Marketing: {
    title: "Best marketing tools from indie makers (2026)",
    description:
      "New marketing tools from indie makers: SEO, email, social media, ads, landing pages and growth apps, ranked by community upvotes and reviews.",
    intro:
      "SEO, email, social media, ads, landing page and growth tools from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "How to choose a marketing tool",
        list: [
          "Pick the channel first (SEO, email, social, ads), then the tool for it.",
          "Check how it measures results: you should be able to see what each campaign brought in.",
          "Look for integrations with your site, payment provider and analytics.",
          "Watch pricing by contacts or seats, which grows with your audience.",
        ],
      },
      {
        h: "Free marketing tools",
        p: [
          "Write launch posts with the [launch tweet generator](/tools/launch-tweet-generator), plan campaigns with the [UTM builder](/tools/utm-builder), test headlines with the [headline analyzer](/tools/headline-analyzer) and measure return with the [ROI calculator](/tools/roi-calculator). See all [marketing copy generators](/tools/category/copy).",
        ],
      },
      {
        h: "Get your own product in front of people",
        p: [
          "[Launch on IndieShip](/submit) for a product page and a backlink, or reach makers directly with a [sidebar or in-feed ad](/pricing#ads). New to launching? Read [where to launch your startup](/blog/where-to-launch-your-startup).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best marketing tools for startups?",
        a: "Ones that help you reach your first customers cheaply: SEO, email and community tools. Sort this page by Best to see the community's favourites.",
      },
      {
        q: "Are there free marketing tools?",
        a: "Yes. Many launches have free plans, and IndieShip has free [marketing copy generators](/tools/category/copy) and [SEO tools](/tools/category/seo).",
      },
      {
        q: "How do I measure if a marketing tool works?",
        a: "Track sign-ups or sales from each channel with UTM links and compare cost per customer. The [CAC calculator](/tools/cac-calculator) helps.",
      },
      {
        q: "Can I advertise my product on IndieShip?",
        a: "Yes, with a sidebar ad, an in-feed ad, a blog post or a founder post. See [advertising options](/pricing#ads).",
      },
    ],
  },
  Analytics: {
    title: "Best analytics tools from indie makers (2026)",
    description:
      "New analytics tools from indie makers: website analytics, product analytics, dashboards and reporting apps, ranked by community upvotes and reviews.",
    intro:
      "Website analytics, product analytics, dashboards and reporting tools from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "Choosing an analytics tool",
        list: [
          "Know your question first: where visitors come from, what users do, or how revenue changes.",
          "Privacy: some tools work without cookies, which can mean no consent banner in some places.",
          "Speed: a heavy tracking script can slow your site and hurt SEO.",
          "Data ownership and export.",
          "Price by events or page views, and what happens when you go over.",
        ],
      },
      {
        h: "Know your numbers",
        p: [
          "Before buying dashboards, work out the metrics that matter: [MRR](/tools/mrr-calculator), [churn](/tools/churn-rate-calculator), [LTV](/tools/ltv-calculator) and [conversion rate](/tools/conversion-rate-calculator). All free.",
          "Launching on IndieShip? Premium launches include [launch analytics](/pricing): views, clicks and where visitors came from.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between web analytics and product analytics?",
        a: "Web analytics shows visits and sources. Product analytics shows what signed-in users do inside your app, like which features they use.",
      },
      {
        q: "Are there privacy-friendly analytics tools here?",
        a: "Yes, several makers focus on privacy-first analytics. Check each product's description for cookie-free tracking.",
      },
      {
        q: "Which metrics should a SaaS track first?",
        a: "MRR, churn, conversion rate and customer acquisition cost. The free [SaaS calculators](/tools/category/calculators) explain each one.",
      },
      {
        q: "How do I launch my analytics product?",
        a: "[Submit it for free](/submit), and show a real dashboard in your screenshots.",
      },
    ],
  },
  Finance: {
    title: "Best finance tools from indie makers (2026)",
    description:
      "New finance tools from indie makers: invoicing, budgeting, accounting, payments and money apps, ranked by community upvotes and reviews.",
    intro:
      "Invoicing, budgeting, accounting, payments and money tools from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "What to look for in a finance tool",
        list: [
          "Security: two-step login, encryption, and how your bank details are handled.",
          "Support for your country, currency and tax rules.",
          "Exports your accountant can use.",
          "Clear pricing, including payment fees.",
          "Who's behind it, and what happens to your data if it shuts down.",
        ],
      },
      {
        h: "Free money calculators",
        p: [
          "Plan with the [runway calculator](/tools/runway-calculator), set prices with the [profit margin calculator](/tools/profit-margin-calculator), check card fees with the [payment fee calculator](/tools/payment-fee-calculator) and find your [break-even point](/tools/break-even-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best finance tools for freelancers?",
        a: "Simple invoicing and expense tools that handle your currency and taxes. Sort this page by Top rated, and work out your rate with the [freelance rate calculator](/tools/freelance-rate-calculator).",
      },
      {
        q: "Are small finance apps safe to use?",
        a: "Check each one's security page, how it connects to your bank and where data is stored. Prefer tools that connect through well-known banking providers.",
      },
      {
        q: "Is this financial advice?",
        a: "No. IndieShip lists products and free calculators; it doesn't give financial advice.",
      },
      {
        q: "How do I launch my finance app?",
        a: "[Submit it for free](/submit). Explain clearly how you keep data safe; it's the first question people ask.",
      },
    ],
  },
  "Social Media": {
    title: "Best social media tools from indie makers (2026)",
    description:
      "New social media tools from indie makers: schedulers, content creation, analytics and community apps, ranked by community upvotes and reviews.",
    intro:
      "Schedulers, content creation, analytics and community tools for social media, from independent makers, ranked by the IndieShip community.",
    sections: [
      {
        h: "Choosing a social media tool",
        list: [
          "Which networks it supports, and whether posting is native or via reminders.",
          "Analytics: does it show what actually brings clicks and followers?",
          "Team features: approvals, shared calendars and client workspaces.",
          "Price by number of accounts or posts.",
        ],
      },
      {
        h: "Write better posts, free",
        p: [
          "Draft posts with the [launch tweet generator](/tools/launch-tweet-generator), [launch thread generator](/tools/launch-thread-generator), [LinkedIn post generator](/tools/linkedin-post-generator) and [Reddit post generator](/tools/reddit-post-generator), then track clicks with the [UTM builder](/tools/utm-builder).",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the best social media tool for a solo founder?",
        a: "A simple scheduler with basic analytics is usually enough. Sort this page by Top rated to see what other makers use.",
      },
      {
        q: "Should I post the same thing on every network?",
        a: "Keep the message, but adapt the format: short on X, more story on LinkedIn, feedback-first on Reddit.",
      },
      {
        q: "Are there free social media tools?",
        a: "Yes, many launches have free plans, and IndieShip's post generators are free.",
      },
      {
        q: "How do I launch my social media tool?",
        a: "[Submit it for free](/submit) and share your launch with the posts it helps you write.",
      },
    ],
  },
  "No-Code": {
    title: "Best no-code tools from indie makers (2026)",
    description:
      "New no-code and low-code tools from indie makers: website, app and automation builders, forms and databases, ranked by community upvotes and reviews.",
    intro:
      "Website builders, app builders, automations, forms and databases you can use without writing code, from independent makers.",
    sections: [
      {
        h: "How to choose a no-code tool",
        list: [
          "Start small: build one real page, form or automation during the free trial.",
          "Check the limits: records, runs, pages or users per plan. That's where costs grow.",
          "Make sure you can export your data, and your site or app, if you outgrow the tool.",
          "Look for a custom domain, SEO settings and fast pages if it's for your website.",
          "See how it connects to the tools you already use.",
        ],
      },
      {
        h: "Launch faster without code",
        p: [
          "Many makers launch their first product with no-code tools, then rebuild later only if they need to. Plan your launch with the [launch checklist](/tools/launch-checklist), write your page title with the [meta tag generator](/tools/meta-tag-generator), then [launch on IndieShip](/submit).",
        ],
      },
      {
        h: "Built something with no-code?",
        p: [
          "Launches made with no-code tools are welcome. Your product page, upvotes and backlink work the same as any other launch.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a no-code tool?",
        a: "Software that lets you build websites, apps, forms or automations with visual editors instead of writing code.",
      },
      {
        q: "What's the difference between no-code and low-code?",
        a: "No-code tools need no programming at all. Low-code tools are mostly visual but let developers add code for custom parts.",
      },
      {
        q: "Can I launch a real business on no-code?",
        a: "Yes. Many products start that way. Check each tool's limits and pricing as you grow, and make sure you can export your data.",
      },
      {
        q: "How do I list my no-code tool?",
        a: "[Submit it for free](/submit) and pick No-Code as a category.",
      },
    ],
  },
  "E-commerce": {
    title: "Best e-commerce tools from indie makers (2026)",
    description:
      "New e-commerce tools from indie makers: store builders, checkout, inventory, shipping, reviews and marketing apps for online sellers, ranked by the community.",
    intro:
      "Store builders, checkout, inventory, shipping, reviews and marketing tools for online sellers, from independent makers.",
    sections: [
      {
        h: "What online sellers should check",
        list: [
          "Does it work with your store platform and payment provider?",
          "Fees: monthly price, plus any cut of each sale.",
          "Will it slow down your store? Speed affects sales and SEO.",
          "Support when something breaks during a busy sale.",
          "How it handles taxes, currencies and shipping for your countries.",
        ],
      },
      {
        h: "Know your numbers",
        p: [
          "Check your margins with the [profit margin calculator](/tools/profit-margin-calculator), payment costs with the [payment fee calculator](/tools/payment-fee-calculator), sale prices with the [discount calculator](/tools/discount-calculator) and campaign results with the [ROI calculator](/tools/roi-calculator).",
        ],
      },
      {
        h: "Launching a tool for sellers?",
        p: [
          "Show a real store using it, and say which platforms you support. Offer a launch discount: it shows on your launch and on the [deals page](/deals). Then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best e-commerce tools for small stores?",
        a: "Ones that save you time or raise sales without slowing your store. Sort this page by Top rated to see what other sellers like.",
      },
      {
        q: "Do these tools work with my store platform?",
        a: "Each product page says what it works with. Check the maker's website for the full list of integrations.",
      },
      {
        q: "Are there free e-commerce tools?",
        a: "Many launches have free plans or trials, and IndieShip's [calculators](/tools/category/calculators) are free.",
      },
      {
        q: "How do I launch my e-commerce tool?",
        a: "[Submit it for free](/submit) and pick E-commerce as a category.",
      },
    ],
  },
  Education: {
    title: "Best education and learning apps from indie makers (2026)",
    description:
      "New education apps from indie makers: courses, language learning, study tools, flashcards, tutoring and teaching tools, ranked by community upvotes.",
    intro:
      "Courses, language learning, study tools, flashcards, tutoring and classroom tools from independent makers.",
    sections: [
      {
        h: "Choosing a learning app",
        list: [
          "Is it built for your level and goal: a beginner, an exam, a new skill?",
          "Does it help you practise, not just watch or read?",
          "Can you track progress and pick up where you left off?",
          "For schools: privacy rules for student data, and simple sign-in for classes.",
          "Try the free version for a week before paying.",
        ],
      },
      {
        h: "Small teams, focused learning",
        p: [
          "Many education apps here are built by teachers, students or self-taught makers who solved their own learning problem. Read the maker's comment on each launch to see who it's made for.",
        ],
      },
      {
        h: "Launching an education product?",
        p: [
          "Show a real lesson or study session in your screenshots, and say who it's for (age, level, subject). Write a clear one-liner with the [tagline generator](/tools/tagline-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best learning apps for adults?",
        a: "Ones that fit your goal and give you regular practice. Sort this page by Top rated and read the reviews from other learners.",
      },
      {
        q: "Are there free education apps here?",
        a: "Yes, many have free plans or free lessons. Check each product's price.",
      },
      {
        q: "Are these apps safe for children?",
        a: "Check each app's privacy policy and age rating. Apps for children should say clearly how they handle data.",
      },
      {
        q: "How do I launch my education app?",
        a: "[Submit it for free](/submit) and pick Education as a category.",
      },
    ],
  },
  "Health & Fitness": {
    title: "Best health and fitness apps from indie makers (2026)",
    description:
      "New health and fitness apps from indie makers: workouts, habits, sleep, meditation, nutrition and mental health, ranked by community upvotes and reviews.",
    intro:
      "Workout, habit, sleep, meditation, nutrition and wellbeing apps from independent makers.",
    sections: [
      {
        h: "Choosing a health or fitness app",
        list: [
          "Pick one goal: move more, sleep better, eat better, or build a habit.",
          "Check where your health data goes, and whether you can delete it.",
          "Does it work with your phone's health app or your watch?",
          "Simple daily use beats lots of features you won't open.",
          "Look for a free trial before a yearly plan.",
        ],
      },
      {
        h: "A note on health advice",
        p: [
          "Apps can help you build good habits, but they're not a doctor. For medical questions, talk to a health professional. IndieShip lists products; it doesn't give medical advice.",
        ],
      },
      {
        h: "Launching a health app?",
        p: [
          "Be clear and honest about what your app does, and how you protect people's data. Get your store listing right with the [app store description generator](/tools/app-store-description-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the best habit and fitness apps?",
        a: "The ones you'll actually use every day. Sort this page by Top rated and read reviews from people with the same goal.",
      },
      {
        q: "Is my health data safe in these apps?",
        a: "Check each app's privacy policy: what it collects, where it's stored, and whether it's shared. Prefer apps that let you export and delete your data.",
      },
      {
        q: "Are there free health apps here?",
        a: "Yes, many have free versions. Check each product's price and in-app purchases.",
      },
      {
        q: "How do I launch my health or fitness app?",
        a: "[Submit it for free](/submit) and pick Health & Fitness as a category.",
      },
    ],
  },
};

// ─── Platforms (by platform id) ──────────────────────────────

export const platformGuides: Record<string, Guide> = {
  web: {
    title: "Best web apps from indie makers (2026)",
    description:
      "New web apps and SaaS from indie makers that run in any browser, no install needed. Ranked by community upvotes and reviews on IndieShip.",
    intro:
      "Web apps and SaaS that run in your browser on any computer, no install needed, from independent makers and startups.",
    sections: [
      {
        h: "Why web apps",
        p: [
          "Web apps work on any device with a browser, update automatically and are easy to try: you're usually one sign-up away from using them. Most SaaS products launched on IndieShip are web apps.",
        ],
      },
      {
        h: "Before you sign up",
        list: [
          "Check the free plan or trial limits.",
          "Look for single sign-on, two-step login and data export.",
          "See if there's a deal for IndieShip visitors on the [deals page](/deals).",
          "Compare similar products on their alternatives pages.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a web app?",
        a: "An app that runs in your browser instead of being installed, so it works on Mac, Windows, Linux and often on phones.",
      },
      {
        q: "Are web apps safe?",
        a: "Look for HTTPS, two-step login and a clear privacy policy. Reputable web apps also let you export or delete your data.",
      },
      {
        q: "Do web apps work offline?",
        a: "Some do, as progressive web apps (PWAs). Check each product's details.",
      },
      {
        q: "How do I launch my web app?",
        a: "[Submit it for free](/submit) and choose Web as the platform.",
      },
    ],
  },
  mac: {
    title: "Best Mac apps from indie developers (2026)",
    description:
      "New Mac apps from indie developers: menu bar utilities, productivity, developer and creative apps, ranked by community upvotes and reviews.",
    intro:
      "Menu bar utilities, productivity, developer and creative apps for macOS from independent developers.",
    sections: [
      {
        h: "What to check in a Mac app",
        list: [
          "Apple silicon support (M-series chips) for speed and battery life.",
          "Which macOS versions it supports.",
          "Where to get it: Mac App Store, direct download, or Homebrew.",
          "One-time price or subscription, and whether there's a free trial.",
        ],
      },
      {
        h: "Indie Mac apps",
        p: [
          "The Mac has a long tradition of small, polished apps made by one or two developers. Each launch page shows the platform details, and makers often answer questions in the comments.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are these Mac apps on the Mac App Store?",
        a: "Some are; others are downloaded from the maker's website. Each product page shows where to get it.",
      },
      {
        q: "Do these apps run on Apple silicon?",
        a: "Many do natively. Check the platform details on each product page.",
      },
      {
        q: "Are there free Mac apps here?",
        a: "Yes, some are free or have free versions. Check each product's price.",
      },
      {
        q: "How do I launch my Mac app?",
        a: "[Submit it for free](/submit), choose Mac as the platform and add where people can download it.",
      },
    ],
  },
  ios: {
    title: "Best iPhone and iPad apps from indie developers (2026)",
    description:
      "New iOS apps from indie developers for iPhone and iPad: productivity, health, finance, utilities and more, ranked by community upvotes and reviews.",
    intro:
      "iPhone and iPad apps from independent developers, ranked by the IndieShip community.",
    sections: [
      {
        h: "Finding great indie iOS apps",
        list: [
          "Read the maker's comment to see what problem it solves.",
          "Check in-app purchases and subscription prices before you install.",
          "Look at the privacy details: what data the app collects.",
          "See whether it syncs with iPad, Mac or Apple Watch.",
        ],
      },
      {
        h: "Launching an iOS app?",
        p: [
          "Write a strong App Store listing with the [app store description generator](/tools/app-store-description-generator), pick a name with the [app name generator](/tools/app-name-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "Are these apps on the App Store?",
        a: "Yes, iOS apps are installed from the App Store. Each product page links to the app.",
      },
      {
        q: "Do these apps work on iPad?",
        a: "Many do. Check the product page or App Store listing.",
      },
      {
        q: "How are iOS apps ranked here?",
        a: "By community upvotes and reviews on IndieShip, not App Store rankings.",
      },
      {
        q: "How do I launch my iOS app?",
        a: "[Submit it for free](/submit) and choose iOS as the platform.",
      },
    ],
  },
  android: {
    title: "Best Android apps from indie developers (2026)",
    description:
      "New Android apps from indie developers: productivity, utilities, finance, health and more, ranked by community upvotes and reviews on IndieShip.",
    intro:
      "Android apps from independent developers, ranked by the IndieShip community.",
    sections: [
      {
        h: "Choosing an Android app",
        list: [
          "Check the permissions it asks for, and whether they make sense.",
          "Look for in-app purchases and subscription prices.",
          "See which Android versions and devices it supports.",
          "Read the maker's comment and reviews from the community.",
        ],
      },
      {
        h: "Launching an Android app?",
        p: [
          "Get your listing right with the [app store description generator](/tools/app-store-description-generator), then [launch on IndieShip](/submit). If you also have an iOS version, list both on the same product page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I download these Android apps?",
        a: "Usually from Google Play. Each product page links to where you can get it.",
      },
      {
        q: "Are there free Android apps here?",
        a: "Yes. Check each product's price and in-app purchases.",
      },
      {
        q: "Are indie Android apps safe?",
        a: "Prefer apps from Google Play, check the permissions and read reviews before installing.",
      },
      {
        q: "How do I launch my Android app?",
        a: "[Submit it for free](/submit) and choose Android as the platform.",
      },
    ],
  },
  chrome: {
    title: "Best Chrome extensions from indie makers (2026)",
    description:
      "New Chrome extensions from indie makers: productivity, writing, SEO, privacy and developer extensions, ranked by community upvotes and reviews.",
    intro:
      "Browser extensions for Chrome and other Chromium browsers, from independent makers.",
    sections: [
      {
        h: "Before you install an extension",
        list: [
          'Check the permissions: an extension that can "read and change all your data on all websites" needs a good reason.',
          "Look at who makes it and how recently it was updated.",
          "Prefer extensions with a clear privacy policy.",
          "Remove extensions you no longer use.",
        ],
      },
      {
        h: "Launching an extension?",
        p: [
          "Explain exactly which permissions you need and why; it builds trust. Write your store listing with the [product description generator](/tools/product-description-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do Chrome extensions work in other browsers?",
        a: "Most work in Chromium-based browsers like Edge, Brave and Arc. Check each extension's store page.",
      },
      {
        q: "Are browser extensions safe?",
        a: "Many are, but they can see a lot. Check permissions, reviews and the developer before installing.",
      },
      {
        q: "Are these extensions free?",
        a: "Many are free or have free versions. Check each product page.",
      },
      {
        q: "How do I launch my extension?",
        a: "[Submit it for free](/submit) and choose Chrome extension as the platform.",
      },
    ],
  },
  windows: {
    title: "Best Windows apps from indie developers (2026)",
    description:
      "New Windows apps from indie developers: utilities, productivity, developer and creative software, ranked by community upvotes and reviews.",
    intro:
      "Utilities, productivity, developer and creative apps for Windows from independent developers.",
    sections: [
      {
        h: "What to check in a Windows app",
        list: [
          "Supported Windows versions, and ARM support if you use an ARM laptop.",
          "Where to download it: Microsoft Store or the maker's site.",
          "A signed installer and a clear uninstall.",
          "Price: one-time or subscription.",
        ],
      },
      {
        h: "Launching a Windows app?",
        p: [
          "Add clear screenshots and the download link, then [launch on IndieShip](/submit). Also on Mac? List both platforms on one product page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I get these Windows apps?",
        a: "From the Microsoft Store or the maker's website. Each product page links there.",
      },
      {
        q: "Are indie Windows apps safe to install?",
        a: "Download only from the maker's official site or the Microsoft Store, and prefer signed installers.",
      },
      {
        q: "Are there free Windows apps here?",
        a: "Yes, some are free or have free versions.",
      },
      {
        q: "How do I launch my Windows app?",
        a: "[Submit it for free](/submit) and choose Windows as the platform.",
      },
    ],
  },
};
