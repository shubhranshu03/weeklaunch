import type { ToolEntry } from "./types";

// Marketing copy generators
const privacy = {
  q: "Is my product information saved?",
  a: "No. The generator runs in your browser and nothing you type is sent to a server.",
};

export const copy: ToolEntry[] = [
  {
    slug: "launch-tweet-generator",
    name: "Launch Tweet Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Ready-to-post launch announcements for X, each checked against 280 characters.",
    seoTitle: "Free Launch Tweet Generator for Product Launches",
    seoDescription:
      "Write your product launch post for X (Twitter) in seconds. Several styles, each under 280 characters, built from your product details. Free.",
    intro:
      "Enter your product details and get launch posts for X that fit in 280 characters.",
    steps: [
      "Enter your product name and what it does.",
      "Add who it's for and the main benefit.",
      "Paste your launch link.",
      'Pick a post, or click "More ideas" for new ones.',
    ],
    sections: [
      {
        h: "What makes a launch post work",
        list: [
          "Say what it is in the first line.",
          "Name who it's for, so the right people stop scrolling.",
          "Ask for one thing: feedback, an upvote or a try.",
          "Add a short video or screenshot; posts with media get more attention.",
        ],
      },
      {
        h: "Launch day plan",
        p: [
          "Post when your audience is awake, then reply to everyone for the first hour. Turn the story into a [launch thread](/tools/launch-thread-generator), and share on [LinkedIn](/tools/linkedin-post-generator) too. Follow the full [launch guide](/blog/how-to-launch-on-indieship).",
        ],
      },
    ],
    faqs: [
      {
        q: "When should I post my launch?",
        a: "When most of your audience is online, often weekday mornings in the US or Europe. Use the [launch time converter](/tools/launch-time-converter) to plan across time zones.",
      },
      {
        q: "Should I put the link in the post or a reply?",
        a: "Both work. Some people put the link in the first reply to keep the main post clean.",
      },
      {
        q: "How many times should I post about my launch?",
        a: "Post on launch day, then share updates: milestones, feedback and lessons over the next week.",
      },
      privacy,
    ],
    related: [
      "launch-thread-generator",
      "linkedin-post-generator",
      "reddit-post-generator",
      "maker-comment-generator",
      "tagline-generator",
    ],
  },
  {
    slug: "launch-thread-generator",
    name: "Launch Thread Generator",
    category: "copy",
    icon: "megaphone",
    summary: "A 6-post launch thread telling the story behind your product.",
    seoTitle: "Free Launch Thread Generator (X and Threads)",
    seoDescription:
      "Generate a 6-post product launch thread: hook, problem, solution, how it works, lessons and call to action. Free thread writer for makers.",
    intro:
      "Turn your product and the story behind it into a 6-post launch thread.",
    steps: [
      "Enter your product details.",
      "Add one line about why you built it.",
      "Edit post 4 with your real steps.",
      "Copy each post into your thread.",
    ],
    sections: [
      {
        h: "Why threads work for launches",
        p: [
          "A thread tells a story: the problem you had, what you built and what you learned. People share stories more than ads, and building in public brings early fans.",
        ],
      },
      {
        h: "Make it yours",
        list: [
          "Replace the general lines with real details and numbers.",
          "Add a screenshot to the first post and a demo video to the third.",
          "End with one clear ask and your link.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a launch thread be?",
        a: "5–8 posts. Long enough to tell the story, short enough that people reach the end.",
      },
      {
        q: "Can I use this for Threads or Bluesky?",
        a: "Yes. The posts are short enough for any platform that supports threads.",
      },
      {
        q: "Should every post include the link?",
        a: "No. Put it in the last post (and optionally the first) so the thread reads as a story.",
      },
      privacy,
    ],
    related: [
      "launch-tweet-generator",
      "linkedin-post-generator",
      "maker-comment-generator",
      "elevator-pitch-generator",
    ],
  },
  {
    slug: "linkedin-post-generator",
    name: "LinkedIn Launch Post Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "A professional launch announcement for LinkedIn, ready to edit and post.",
    seoTitle: "Free LinkedIn Launch Post Generator",
    seoDescription:
      "Write a LinkedIn post announcing your product launch, with a strong first line, lessons learned and a call to action. Free LinkedIn post generator.",
    intro:
      "Get a LinkedIn launch post with a strong opening, what you built and what you learned.",
    steps: [
      "Enter your product details.",
      'Pick the opening you like with "More ideas".',
      "Edit the lessons to match your own experience.",
      "Post it, and put the link in the first comment if you prefer.",
    ],
    sections: [
      {
        h: "LinkedIn post tips",
        list: [
          'The first two lines show before "see more": make them count.',
          "Short paragraphs and line breaks are easier to read on phones.",
          "Share what you learned, not just what you sell.",
          "Reply to every comment in the first hour.",
        ],
      },
      {
        h: "Reuse your launch story",
        p: [
          "Turn the same story into a [launch thread](/tools/launch-thread-generator) and a [launch email](/tools/launch-email-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does LinkedIn show fewer people posts with links?",
        a: "Many people believe links in the post reduce reach, so they put the link in the first comment. Test both.",
      },
      {
        q: "How long should a LinkedIn post be?",
        a: "Most launch posts work well at 100–250 words.",
      },
      {
        q: "Should I post from my personal profile or company page?",
        a: "Personal profiles usually reach many more people. Share from the company page too.",
      },
      privacy,
    ],
    related: [
      "launch-tweet-generator",
      "launch-email-generator",
      "press-release-generator",
      "elevator-pitch-generator",
    ],
  },
  {
    slug: "reddit-post-generator",
    name: "Reddit Launch Post Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "A story-first Reddit post that asks for feedback instead of selling.",
    seoTitle: "Free Reddit Post Generator for Product Launches",
    seoDescription:
      "Write a Reddit post for your product that tells your story and asks for honest feedback, not a sales pitch. Free generator with title ideas.",
    intro:
      "Get a Reddit title and post that share your story and ask for feedback, the way Reddit likes it.",
    steps: [
      "Enter your product and the problem you had.",
      "Pick a title.",
      "Read the subreddit's rules before posting.",
      "Reply to every comment, especially the critical ones.",
    ],
    sections: [
      {
        h: "How to post your product on Reddit",
        list: [
          "Find subreddits where your users already talk about the problem.",
          "Read the rules: many only allow promotion in weekly threads.",
          "Lead with the story and the question, not the product.",
          "Be honest that you built it.",
        ],
      },
      {
        h: "More places to launch",
        p: [
          "Reddit is one of many places to share your product. See [where to launch your startup](/blog/where-to-launch-your-startup), and [launch on IndieShip](/submit) for a lasting product page and backlink.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is self-promotion allowed on Reddit?",
        a: "It depends on the subreddit. Many allow it only on certain days or in specific threads. Always check the rules.",
      },
      {
        q: "Why ask for feedback instead of promoting?",
        a: "Redditors dislike ads but love helping makers. Asking for feedback gets more replies and fewer downvotes.",
      },
      {
        q: "Should I post in many subreddits at once?",
        a: "Post in a few relevant ones, with a post written for each. Copy-pasting the same post everywhere looks like spam.",
      },
      privacy,
    ],
    related: [
      "launch-tweet-generator",
      "maker-comment-generator",
      "linkedin-post-generator",
      "cold-email-generator",
    ],
  },
  {
    slug: "launch-email-generator",
    name: "Launch Announcement Email Generator",
    category: "copy",
    icon: "megaphone",
    summary: "Subject lines and an email announcing your launch to your list.",
    seoTitle: "Free Product Launch Email Generator",
    seoDescription:
      "Write your product launch announcement email with subject lines, a short body and a clear ask. Optional launch offer. Free email generator.",
    intro:
      "Get subject lines and a short launch email for your waitlist or newsletter, with an optional launch offer.",
    steps: [
      "Enter your product details.",
      "Add a launch offer if you have one.",
      "Pick a subject line.",
      "Replace the {placeholders} and send.",
    ],
    sections: [
      {
        h: "What to include in a launch email",
        list: [
          "A clear subject line with your product's name.",
          "One sentence on what it does and for whom.",
          "A thank-you for being early.",
          "One or two simple asks: try it, upvote it, share it.",
        ],
      },
      {
        h: "Make the offer work",
        p: [
          "Launch offers create urgency. Work out what a deal costs you with the [discount calculator](/tools/discount-calculator), and add it as a coupon to your [IndieShip launch](/submit) so it shows on the [deals page](/deals).",
        ],
      },
    ],
    faqs: [
      {
        q: "When should I send my launch email?",
        a: "Early on launch day, so your list can support you while it matters.",
      },
      {
        q: "How long should a launch email be?",
        a: "Short: under 150 words. People should understand it in a few seconds.",
      },
      {
        q: "Should I send a follow-up?",
        a: "One reminder near the end of launch day or later that week works well, especially if you have an offer.",
      },
      privacy,
    ],
    related: [
      "cold-email-generator",
      "testimonial-request-generator",
      "launch-tweet-generator",
      "discount-calculator",
    ],
  },
  {
    slug: "cold-email-generator",
    name: "Cold Email Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Short, polite outreach emails that lead with the customer's problem.",
    seoTitle: "Free Cold Email Generator for Startups",
    seoDescription:
      "Write short cold outreach emails that lead with the prospect's problem, add proof and ask for a small next step. Free cold email generator.",
    intro:
      "Get a short cold email that starts with the reader's problem and asks for a small next step.",
    steps: [
      "Enter your product details.",
      "Add who you're writing to.",
      "Add proof if you have it.",
      "Personalise the first line before sending.",
    ],
    sections: [
      {
        h: "Rules for cold email",
        list: [
          "Under 120 words.",
          "About them, not you.",
          "One small ask, like a 10-minute look.",
          "Send one at a time, with a real first line about them.",
          "Follow the email and anti-spam rules where you and they live.",
        ],
      },
      {
        h: "Warm leads beat cold ones",
        p: [
          "People who've already seen your product reply far more. Get seen first with a [launch](/submit) and posts like a [launch thread](/tools/launch-thread-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a cold email be?",
        a: "Under 120 words. If it doesn't fit on a phone screen, it's too long.",
      },
      {
        q: "How many follow-ups should I send?",
        a: "One or two, a few days apart. Stop if they ask you to.",
      },
      {
        q: "What's a good reply rate?",
        a: "It varies a lot. A well-targeted, personalised email can get far higher replies than a mass mailing.",
      },
      privacy,
    ],
    related: [
      "launch-email-generator",
      "elevator-pitch-generator",
      "value-proposition-generator",
      "testimonial-request-generator",
    ],
  },
  {
    slug: "press-release-generator",
    name: "Press Release Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "A launch press release in the standard format, with a founder quote.",
    seoTitle: "Free Press Release Generator for Product Launches",
    seoDescription:
      "Write a product launch press release in the standard format: headline, dateline, founder quote, pricing and boilerplate. Free generator.",
    intro:
      "Fill in a few details and get a launch press release in the format journalists expect.",
    steps: [
      "Enter your product details, city and founder name.",
      "Add a real quote from the founder.",
      "Add pricing.",
      "Fill in your email and send it with a screenshot.",
    ],
    sections: [
      {
        h: "Press release structure",
        list: [
          "FOR IMMEDIATE RELEASE at the top.",
          "A headline that says what happened.",
          "Dateline: city and date.",
          "The news in the first paragraph.",
          "A quote, pricing and availability.",
          'An "About" paragraph and contact details.',
        ],
      },
      {
        h: "Where to send it",
        p: [
          "Small, niche newsletters and blogs are more likely to cover an indie launch than big outlets. Pair it with launch platforms: see [where to launch your startup](/blog/where-to-launch-your-startup) or our [directory submission service](/directory-submission).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do startups still need press releases?",
        a: "Not always, but a short, clear release makes it easy for writers to cover you.",
      },
      {
        q: "How long should a press release be?",
        a: "One page, about 300–500 words.",
      },
      {
        q: "Should I add a media kit?",
        a: "Yes: your logo, a few screenshots and a founder photo, all in one link.",
      },
      privacy,
    ],
    related: [
      "elevator-pitch-generator",
      "linkedin-post-generator",
      "product-description-generator",
      "launch-email-generator",
    ],
  },
  {
    slug: "product-description-generator",
    name: "Product Description Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Short and full product descriptions for launch listings and landing pages.",
    seoTitle: "Free Product Description Generator for SaaS",
    seoDescription:
      "Generate a short one-liner and a full product description with features, for launch platforms, directories and landing pages. Free.",
    intro:
      "Get a one-line description and a full description with features, ready for launch listings.",
    steps: [
      "Enter what your product does and who it's for.",
      "List your key features.",
      "Pick the opening you like.",
      "Check the result with the launch copy checker.",
    ],
    sections: [
      {
        h: "Good product descriptions",
        list: [
          "Lead with what it does, in plain words.",
          "Say who it's for.",
          "List features as benefits.",
          'Avoid hype words like "revolutionary".',
        ],
      },
      {
        h: "Check it before you launch",
        p: [
          "Score your description with the [launch copy checker](/tools/launch-copy-checker), turn features into benefits with the [feature to benefit generator](/tools/feature-benefit-generator), then [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a product description be?",
        a: "For launch listings, 300–600 characters. Landing pages can go longer.",
      },
      {
        q: "Should I use the same description everywhere?",
        a: "Keep the message the same, but change the wording slightly for each directory to avoid duplicate content.",
      },
      {
        q: "Can I use it for an app store?",
        a: "Yes, or use the [app store description generator](/tools/app-store-description-generator) for store-specific fields.",
      },
      privacy,
    ],
    related: [
      "feature-benefit-generator",
      "launch-copy-checker",
      "app-store-description-generator",
      "tagline-generator",
    ],
  },
  {
    slug: "elevator-pitch-generator",
    name: "Elevator Pitch Generator",
    category: "copy",
    icon: "megaphone",
    summary: "A 30-second pitch and a one-liner for your startup.",
    seoTitle: "Free Elevator Pitch Generator for Startups",
    seoDescription:
      "Create a 30-second elevator pitch and a one-line description for your startup from the problem, solution and audience. Free pitch generator.",
    intro:
      "Describe the problem, your product and the alternative to get a 30-second pitch and a one-liner.",
    steps: [
      "Enter your product and who it's for.",
      "Describe the problem and what people use today.",
      "Pick a pitch and practice saying it out loud.",
    ],
    sections: [
      {
        h: "The elevator pitch formula",
        p: [
          "Problem → solution → who it's for → why it's different. Say it in about 30 seconds, without jargon. If a friend can repeat it back, it works.",
        ],
      },
      {
        h: "Use it everywhere",
        p: [
          "Your one-liner becomes your [tagline](/tools/tagline-generator), your social bio and the first line of your [product description](/tools/product-description-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is an elevator pitch?",
        a: "About 30 seconds, or 60–90 words.",
      },
      {
        q: "What's the difference between a pitch and a tagline?",
        a: "A tagline is one short line. A pitch adds the problem and why you're different.",
      },
      {
        q: "Should I mention competitors?",
        a: "Mention the alternative people use today (like spreadsheets) rather than naming a company.",
      },
      privacy,
    ],
    related: [
      "value-proposition-generator",
      "tagline-generator",
      "cold-email-generator",
      "press-release-generator",
    ],
  },
  {
    slug: "value-proposition-generator",
    name: "Value Proposition Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Landing page headlines, a subheadline and a value proposition canvas.",
    seoTitle: "Free Value Proposition Generator",
    seoDescription:
      "Generate value proposition headlines and a subheadline for your landing page, plus a simple value proposition canvas. Free tool for startups.",
    intro:
      "Get landing page headlines that say why your product matters, plus a simple value proposition canvas.",
    steps: [
      "Enter your product, audience and benefit.",
      "Add the frustration it removes.",
      "Pick a headline and pair it with the subheadline.",
    ],
    sections: [
      {
        h: "What a value proposition does",
        p: [
          "It answers the visitor's first question: \"What's in it for me?\" A good one names the result, the audience and what makes you different, in a few words.",
        ],
      },
      {
        h: "Test your headline",
        p: [
          "Score it with the [headline analyzer](/tools/headline-analyzer) and add a button from the [CTA generator](/tools/cta-generator). Track the effect with the [conversion rate calculator](/tools/conversion-rate-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What's a value proposition?",
        a: "A clear statement of the benefit your product gives, who it's for and why it's better than the alternative.",
      },
      {
        q: "Where does it go on my site?",
        a: "As the main headline at the top of your homepage, with a subheadline that explains how.",
      },
      {
        q: "How do I know if it works?",
        a: "Ask a few people from your audience what your product does after 5 seconds on the page.",
      },
      privacy,
    ],
    related: [
      "headline-analyzer",
      "cta-generator",
      "elevator-pitch-generator",
      "feature-benefit-generator",
    ],
  },
  {
    slug: "feature-benefit-generator",
    name: "Feature to Benefit Generator",
    category: "copy",
    icon: "megaphone",
    summary: "Turn a list of features into benefits customers care about.",
    seoTitle: "Free Feature to Benefit Converter",
    seoDescription:
      "Turn your product's features into customer benefits for landing pages and launch listings. Free feature to benefit generator with a table.",
    intro:
      "List your features and get a benefit for each, ready for your landing page.",
    steps: [
      "Enter who your product is for.",
      "List your features, one per line.",
      "Edit each benefit to match your product exactly.",
    ],
    sections: [
      {
        h: "Features tell, benefits sell",
        p: [
          'A feature is what your product does ("automatic reminders"). A benefit is why that matters ("never miss a payment"). Visitors care about benefits first, then check the features.',
        ],
      },
      {
        h: "Put it together",
        p: [
          "Use benefits in your [product description](/tools/product-description-generator) and [value proposition](/tools/value-proposition-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between a feature and a benefit?",
        a: "A feature is a fact about the product. A benefit is the result the customer gets from it.",
      },
      {
        q: "Should I list features at all?",
        a: "Yes, after the benefits. People want details once they're interested.",
      },
      {
        q: "How many benefits should a landing page show?",
        a: "Three to six main ones. Lead with the strongest.",
      },
      privacy,
    ],
    related: [
      "product-description-generator",
      "value-proposition-generator",
      "app-store-description-generator",
      "launch-copy-checker",
    ],
  },
  {
    slug: "headline-analyzer",
    name: "Headline Analyzer",
    category: "copy",
    icon: "megaphone",
    summary:
      "Score any headline out of 100 for length, clarity and click appeal.",
    seoTitle: "Free Headline Analyzer: Score Your Headline",
    seoDescription:
      "Score your headline or blog title out of 100: word count, length, strong words, numbers and format. Free headline analyzer with tips.",
    intro:
      "Type a headline to get a score out of 100 and simple ways to make it stronger.",
    steps: [
      "Type your headline.",
      "Read the checks.",
      "Rewrite and watch the score change.",
    ],
    sections: [
      {
        h: "What makes a headline clickable",
        list: [
          "6–12 words.",
          "Under 70 characters so it fits on Google.",
          "A number or a clear format (how-to, list, question).",
          "Words that speak to the reader: you, your, how, free.",
        ],
      },
      {
        h: "Headlines for every page",
        p: [
          "Use it for blog titles, landing page headlines and launch posts. Then check your page title with the [title tag checker](/tools/title-tag-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "How is the score calculated?",
        a: "From six checks: length in words and characters, strong words, numbers, a clear format and easy words.",
      },
      {
        q: "Is a high score always better?",
        a: "It's a guide. A clear headline that matches the page beats a clever one that doesn't.",
      },
      {
        q: "Does it work for email subject lines?",
        a: "Yes, though subject lines work best a bit shorter: under 50 characters.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "title-tag-checker",
      "value-proposition-generator",
      "readability-checker",
      "tagline-generator",
    ],
  },
  {
    slug: "cta-generator",
    name: "Call to Action Generator",
    category: "copy",
    icon: "megaphone",
    summary: "Button text ideas that tell people what happens when they click.",
    seoTitle: "Free CTA Generator: Call to Action Button Text",
    seoDescription:
      "Generate call to action button text for landing pages, emails and ads. Short, verb-first CTAs built from your action and benefit. Free.",
    intro:
      "Say what you want people to do and what they get, and get button text ideas.",
    steps: [
      'Enter the action, like "start a free trial".',
      "Enter what they get.",
      'Click "More ideas" for new options.',
    ],
    sections: [
      {
        h: "Good call to action text",
        list: [
          "2–5 words.",
          "Start with a verb.",
          "Say what happens next, or what they get.",
          'Remove worries: "no card needed", "free".',
        ],
      },
      {
        h: "Measure the change",
        p: [
          "Try two buttons and compare with the [conversion rate calculator](/tools/conversion-rate-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the best CTA text?",
        a: 'There\'s no single best. Clear, specific text like "Start free trial" usually beats vague text like "Submit".',
      },
      {
        q: "Should I have more than one CTA?",
        a: 'One main action per page, repeated as you scroll. A second, softer option (like "See demo") is fine.',
      },
      {
        q: "Does button color matter?",
        a: "Contrast matters more than color. Check it with the [color contrast checker](/tools/color-contrast-checker).",
      },
      privacy,
    ],
    related: [
      "value-proposition-generator",
      "headline-analyzer",
      "conversion-rate-calculator",
      "color-contrast-checker",
    ],
  },
  {
    slug: "changelog-generator",
    name: "Changelog Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Release notes in Markdown plus a short social post, from your list of changes.",
    seoTitle: "Free Changelog & Release Notes Generator",
    seoDescription:
      "Turn your list of changes into Markdown release notes (New, Improved, Fixed) and a short social post announcing the update. Free.",
    intro:
      "List what's new, improved and fixed to get Markdown release notes and a post to share.",
    steps: [
      "Enter your product name and version.",
      "List new features, improvements and fixes.",
      "Copy the Markdown to your changelog and share the post.",
    ],
    sections: [
      {
        h: "Why keep a changelog",
        p: [
          "A public changelog shows your product is alive and improving. It reassures new visitors, reminds existing customers of the value they get and gives you something to share every week.",
        ],
      },
      {
        h: "Write for users",
        list: [
          "Describe what changed for them, not the code.",
          "Group changes into New, Improved and Fixed.",
          "Share big updates as posts: try the [launch tweet generator](/tools/launch-tweet-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I update my changelog?",
        a: "Whenever you ship something users notice. Weekly or every two weeks is common for small products.",
      },
      {
        q: "What format is the changelog?",
        a: "Markdown, which works in GitHub, most docs tools and many websites.",
      },
      {
        q: "Should I include bug fixes?",
        a: "Yes, briefly. It shows you listen to reports.",
      },
      privacy,
    ],
    related: [
      "launch-tweet-generator",
      "launch-email-generator",
      "json-formatter",
    ],
  },
  {
    slug: "maker-comment-generator",
    name: "Maker Comment Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "The first comment to post on your launch: your story, what it does and what feedback you want.",
    seoTitle: "Free Maker Comment Generator for Product Launches",
    seoDescription:
      "Write the first maker comment for your product launch: who you are, why you built it, what it does and what feedback you want. Free.",
    intro:
      "Get the first comment to post on your launch page: a friendly intro, your story and a clear ask.",
    steps: [
      "Enter your product details and why you built it.",
      "Say what feedback you want.",
      "Replace the feature placeholders.",
      "Post it as soon as your launch is live.",
    ],
    sections: [
      {
        h: "Why the first comment matters",
        p: [
          "Visitors read the maker's comment to understand who built the product and why. A warm, honest comment gets more replies, and conversations help your launch get noticed.",
        ],
      },
      {
        h: "Launch day checklist",
        p: [
          "Post your comment, share your launch with a [launch post](/tools/launch-tweet-generator) and reply to every comment. Get the full plan in the [launch checklist](/tools/launch-checklist) and [launch on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a maker comment be?",
        a: "100–200 words: enough to tell the story without a wall of text.",
      },
      {
        q: "Should I offer a discount in the comment?",
        a: "If you have one, yes. On IndieShip you can also add it as a deal on your launch.",
      },
      {
        q: "What feedback should I ask for?",
        a: "Something specific, like what's confusing in the first two minutes. Specific questions get better answers.",
      },
      privacy,
    ],
    related: [
      "launch-tweet-generator",
      "reddit-post-generator",
      "launch-checklist",
      "elevator-pitch-generator",
    ],
  },
  {
    slug: "app-store-description-generator",
    name: "App Store Description Generator",
    category: "copy",
    icon: "megaphone",
    summary:
      "Subtitle, promotional text and a full description for your app listing.",
    seoTitle: "Free App Store Description Generator",
    seoDescription:
      "Write your App Store or Google Play listing: a 30-character subtitle, promotional text and a full description with features. Free generator.",
    intro:
      "Get a subtitle, promotional text and full description for your app store listing.",
    steps: [
      "Enter your app's details.",
      "List its features.",
      "Edit the lines under WHY YOU'LL LOVE IT.",
      "Paste each part into the matching store field.",
    ],
    sections: [
      {
        h: "App store listing tips",
        list: [
          "Subtitle: 30 characters with your main keyword.",
          'The first three lines of the description show before "more".',
          "Use short feature lines that are easy to scan.",
          "Update it with each big release.",
        ],
      },
      {
        h: "Launch your app",
        p: [
          "Got an iOS, Android or Mac app? Launch it on IndieShip and it appears under its [platform](/platforms). Add [app schema](/tools/software-schema-generator) to its website too.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long can an App Store description be?",
        a: "Up to 4,000 characters, but most people only read the first few lines.",
      },
      {
        q: "Does the description affect App Store search?",
        a: "On Apple's App Store the keyword field and title matter more; on Google Play the description is used for search.",
      },
      {
        q: "What is promotional text?",
        a: "A 170-character line at the top of an App Store listing that you can change without a new release.",
      },
      privacy,
    ],
    related: [
      "product-description-generator",
      "feature-benefit-generator",
      "app-name-generator",
      "software-schema-generator",
    ],
  },
  {
    slug: "testimonial-request-generator",
    name: "Testimonial Request Email Generator",
    category: "copy",
    icon: "megaphone",
    summary: "A friendly email asking a happy customer for a testimonial.",
    seoTitle: "Free Testimonial Request Email Generator",
    seoDescription:
      "Write a short, friendly email asking customers for a testimonial or review, with prompts that make it easy to answer. Free generator.",
    intro:
      "Get a friendly email that makes it easy for a happy customer to write you a testimonial.",
    steps: [
      "Enter your product and the customer's first name.",
      "Add the result they got, if you know it.",
      "Send it to customers who've been happy for a while.",
    ],
    sections: [
      {
        h: "When to ask",
        p: [
          "Right after a customer has a win: they reach a goal, renew, or tell you they love it. Customers who scored you 9 or 10 in an [NPS survey](/tools/nps-calculator) are great people to ask.",
        ],
      },
      {
        h: "Use testimonials everywhere",
        list: [
          "On your homepage near the main button.",
          "On your pricing page.",
          "In reviews on your IndieShip launch page.",
          "In your launch posts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I ask for a testimonial without being pushy?",
        a: "Make it optional, make it easy with a few prompts, and thank them either way.",
      },
      {
        q: "Can I edit a customer's testimonial?",
        a: "Only fix typos or shorten it, and show them the final version before you publish.",
      },
      {
        q: "Should I offer something in return?",
        a: "A thank-you is fine. Paying for positive reviews can break platform rules and laws.",
      },
      privacy,
    ],
    related: [
      "nps-calculator",
      "launch-email-generator",
      "cold-email-generator",
    ],
  },
];
