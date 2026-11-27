import type { ToolEntry } from "./types";

// SEO and AI-search tools
export const seo: ToolEntry[] = [
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "seo",
    icon: "search",
    summary:
      "Words, characters, sentences, paragraphs and reading time for any text.",
    seoTitle: "Free Word Counter with Reading Time",
    seoDescription:
      "Count words, characters, sentences and paragraphs, and see reading and speaking time. Free online word counter that works as you type.",
    intro:
      "Paste or type your text to count words, characters, sentences and paragraphs, with reading and speaking time.",
    steps: [
      "Paste your text into the box.",
      "See the counts update as you type.",
      "Use reading time for blog posts and speaking time for talks or videos.",
    ],
    sections: [
      {
        h: "How long should your content be?",
        list: [
          "Launch taglines: under 60 characters (check with the [character counter](/tools/character-counter)).",
          "Product descriptions: 300–600 characters for launch listings.",
          "Blog posts that rank: usually 1,000–2,000 words that fully answer the question.",
          "Landing pages: as long as it takes to answer every buyer question.",
        ],
      },
      {
        h: "Make your words count",
        p: [
          "Length isn't everything. Check how easy your text is to read with the [readability checker](/tools/readability-checker), and make sure your main topic shows up naturally with the [keyword density checker](/tools/keyword-density-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "How is reading time calculated?",
        a: "By dividing the word count by an average adult reading speed of about 238 words per minute. Speaking time uses about 150 words per minute.",
      },
      {
        q: "Does the word counter save my text?",
        a: "No. It runs in your browser, and nothing you type is sent to a server.",
      },
      {
        q: "Does it count numbers as words?",
        a: "Yes. Any group of letters or numbers separated by spaces counts as a word.",
      },
      {
        q: "Is there a word limit?",
        a: "No limit. You can paste long documents.",
      },
    ],
    related: [
      "character-counter",
      "readability-checker",
      "keyword-density-checker",
      "headline-analyzer",
    ],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    category: "seo",
    icon: "search",
    summary:
      "Count characters and see how much room you have left on Google, X, App Store and more.",
    seoTitle: "Free Character Counter with Platform Limits",
    seoDescription:
      "Count characters with and without spaces and check them against limits for page titles, meta descriptions, X posts, taglines and app stores. Free.",
    intro:
      "Type your text to count characters and check it against the limits of Google, X, launch directories and app stores.",
    steps: [
      "Type or paste your text.",
      "Check the table to see where it fits.",
      'Trim until every place you need shows "left".',
    ],
    sections: [
      {
        h: "Character limits to know",
        list: [
          "Google page title: about 60 characters before it's cut.",
          "Meta description: about 160 characters.",
          "X post: 280 characters.",
          "IndieShip tagline: 60 characters.",
          "App Store subtitle: 30 characters.",
        ],
      },
      {
        h: "Write to the limit",
        p: [
          "Writing a page title? The [title tag checker](/tools/title-tag-checker) previews it on Google. Need a description? Try the [meta description generator](/tools/meta-description-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do spaces count as characters?",
        a: "Yes, on almost every platform. The counter shows both totals.",
      },
      {
        q: "Do emojis count as one character?",
        a: "This counter counts each emoji as one. Some platforms count certain emojis as two.",
      },
      {
        q: "Why does Google cut my title before 60 characters?",
        a: "Google actually limits titles by pixel width. Wide letters like W and M take more room, so 60 characters is a safe guide.",
      },
      { q: "Is the character counter free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "word-counter",
      "title-tag-checker",
      "meta-description-generator",
      "launch-tweet-generator",
    ],
  },
  {
    slug: "keyword-density-checker",
    name: "Keyword Density Checker",
    category: "seo",
    icon: "search",
    summary:
      "See your most-used words and phrases, and how often your focus keyword appears.",
    seoTitle: "Free Keyword Density Checker for SEO",
    seoDescription:
      "Check keyword density in your page text: top keywords, two-word phrases and focus keyword percentage. Free SEO keyword density tool.",
    intro:
      "Paste your page text to see which words and phrases you use most, and how often your focus keyword appears.",
    steps: [
      "Paste the main text of your page.",
      "Enter your focus keyword.",
      "Check its density and your top words.",
    ],
    sections: [
      {
        h: "What keyword density tells you",
        p: [
          "Keyword density is how often a word appears compared with the total number of words. Search engines no longer reward repeating a keyword, but checking density helps you spot a page that never mentions its topic, or one that repeats it so often it reads badly.",
        ],
      },
      {
        h: "Better than stuffing keywords",
        list: [
          "Use your main keyword in the title, the H1 and the first paragraph.",
          "Cover related questions people ask. Find them with the [long-tail keyword generator](/tools/long-tail-keyword-generator).",
          "Structure your page with clear headings. Check them with the [heading checker](/tools/heading-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good keyword density?",
        a: "There's no magic number. Around 0.5–2% for your main keyword usually reads naturally. Write for readers first.",
      },
      {
        q: "Is keyword stuffing bad?",
        a: "Yes. Repeating keywords unnaturally can hurt your rankings and puts readers off.",
      },
      {
        q: "Does it ignore small words?",
        a: 'Yes. Common words like "the", "and" and "for" are left out of the top keywords.',
      },
      {
        q: "Can I check phrases?",
        a: "Yes. Enter a phrase as the focus keyword, and the table shows repeated two-word phrases too.",
      },
    ],
    related: [
      "word-counter",
      "readability-checker",
      "long-tail-keyword-generator",
      "title-tag-checker",
    ],
  },
  {
    slug: "readability-checker",
    name: "Readability Checker",
    category: "seo",
    icon: "search",
    summary:
      "Flesch reading ease, grade level and long sentences for any text.",
    seoTitle: "Free Readability Checker: Flesch Reading Ease Score",
    seoDescription:
      "Check how easy your text is to read with the Flesch reading ease score and grade level, and find long sentences. Free readability checker.",
    intro:
      "Paste your text to get a reading ease score, a grade level and a count of long sentences.",
    steps: [
      "Paste your text.",
      "Check the reading ease score: 60+ is plain English.",
      "Shorten long sentences and swap long words for short ones.",
    ],
    sections: [
      {
        h: "What the scores mean",
        list: [
          "80–100: very easy, like a conversation.",
          "60–80: plain English that most people read comfortably.",
          "50–60: fairly hard.",
          "Below 50: hard; best kept for specialist readers.",
        ],
      },
      {
        h: "Why readability matters for SEO and AI search",
        p: [
          "Clear writing keeps visitors reading, and AI assistants are more likely to quote short, direct answers. Check your page structure with the [AI search readiness checker](/tools/ai-search-readiness-checker) too.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is the Flesch reading ease score calculated?",
        a: "206.835 − 1.015 × (words per sentence) − 84.6 × (syllables per word). Shorter sentences and shorter words give higher scores.",
      },
      {
        q: "What score should a landing page have?",
        a: "Aim for 60 or above. Landing pages and launch posts work best in plain, everyday language.",
      },
      {
        q: "Does it work for languages other than English?",
        a: "The formula is designed for English, so scores for other languages are only a rough guide.",
      },
      {
        q: "Is the readability checker free?",
        a: "Yes, free with no sign-up.",
      },
    ],
    related: [
      "word-counter",
      "headline-analyzer",
      "ai-search-readiness-checker",
      "launch-copy-checker",
    ],
  },
  {
    slug: "title-tag-checker",
    name: "Title Tag Checker",
    category: "seo",
    icon: "search",
    summary:
      "Check your page title's length and keyword, and preview it on Google.",
    seoTitle: "Free Title Tag Checker with Google Preview",
    seoDescription:
      "Check your SEO title tag: length, keyword placement and repeats, with a Google search preview. Free title tag checker for any page.",
    intro:
      "Type your page title and main keyword to check the length, the keyword's position and how it looks on Google.",
    steps: [
      "Enter your page title.",
      "Enter the main keyword for the page.",
      "Fix any check marked ✗ and watch the preview.",
    ],
    sections: [
      {
        h: "What makes a good title tag",
        list: [
          "30–60 characters so Google shows it in full.",
          "Your main keyword near the start.",
          "A reason to click: a benefit, a number or the year.",
          "Your brand at the end, if there's room.",
        ],
      },
      {
        h: "Finish the snippet",
        p: [
          "Write the description under your title with the [meta description generator](/tools/meta-description-generator), then preview both together, plus social cards, in the [meta tag generator](/tools/meta-tag-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a title tag be?",
        a: "About 50–60 characters. Longer titles get cut off with an ellipsis in search results.",
      },
      {
        q: "Does Google always use my title?",
        a: "Not always. Google sometimes rewrites titles that are too long, stuffed with keywords or don't match the page.",
      },
      {
        q: "Should every page have a different title?",
        a: "Yes. Unique titles help search engines tell your pages apart.",
      },
      {
        q: "Is the title tag the same as the H1?",
        a: "No. The title tag shows in search results and browser tabs; the H1 is the main heading on the page. They can be similar.",
      },
    ],
    related: [
      "meta-description-generator",
      "meta-tag-generator",
      "character-counter",
      "slug-generator",
    ],
  },
  {
    slug: "meta-description-generator",
    name: "Meta Description Generator",
    category: "seo",
    icon: "search",
    summary:
      "Click-worthy meta descriptions from your product name, benefit and audience.",
    seoTitle: "Free Meta Description Generator for SEO",
    seoDescription:
      "Generate meta descriptions that get clicks, each checked against the 160-character limit. Free meta description generator for websites and SaaS.",
    intro:
      "Describe your page in a few words and get meta descriptions ready to paste, each with its length.",
    steps: [
      "Enter your product or page name.",
      "Say what it does and who it's for.",
      "Add a call to action.",
      "Pick a description and tweak it.",
    ],
    sections: [
      {
        h: "Writing descriptions that get clicks",
        list: [
          "120–160 characters.",
          "Say what the page offers and who it's for.",
          "Include your main keyword once. Google bolds it when it matches the search.",
          "End with a call to action.",
        ],
      },
      {
        h: "Put it on your page",
        p: [
          "Paste it into the meta tag generator to get the HTML and see social previews: try the [meta tag generator](/tools/meta-tag-generator). Check your title with the [title tag checker](/tools/title-tag-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do meta descriptions help rankings?",
        a: "Not directly, but a good description gets more people to click your result, which brings more visitors.",
      },
      {
        q: "How long should a meta description be?",
        a: "About 120–160 characters. Longer ones get cut off.",
      },
      {
        q: "Why does Google show different text?",
        a: "Google sometimes picks text from your page that better matches the search. A clear description makes that less likely.",
      },
      {
        q: "Is the generator free?",
        a: "Yes, free with no sign-up. It runs in your browser.",
      },
    ],
    related: [
      "title-tag-checker",
      "meta-tag-generator",
      "character-counter",
      "value-proposition-generator",
    ],
  },
  {
    slug: "slug-generator",
    name: "URL Slug Generator",
    category: "seo",
    icon: "search",
    summary: "Turn any title into a clean, SEO-friendly URL slug.",
    seoTitle: "Free URL Slug Generator (SEO-friendly)",
    seoDescription:
      "Convert titles into clean, lowercase, SEO-friendly URL slugs with hyphens. Removes symbols and accents, with an option to drop small words. Free.",
    intro:
      "Paste a page title and get a clean URL slug, with accents, symbols and extra words removed.",
    steps: [
      "Paste your title.",
      "Choose hyphens or underscores.",
      'Optionally remove small words like "the" and "to".',
      "Copy the slug.",
    ],
    sections: [
      {
        h: "Good URL slugs",
        list: [
          "Lowercase letters, numbers and hyphens only.",
          "Short: 3–6 words is plenty.",
          "Include the main keyword.",
          "No dates if the page will be updated over time.",
        ],
      },
      {
        h: "Don't break old links",
        p: [
          "Changing a live page's slug breaks links to it. If you must change it, add a redirect from the old address. Add the new page to your [sitemap](/tools/sitemap-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use hyphens or underscores in URLs?",
        a: "Hyphens. Google treats hyphens as spaces between words, but not underscores.",
      },
      {
        q: "Should I remove stop words from slugs?",
        a: 'Often, yes, if the slug still reads clearly. "how-to-launch" is fine; don\'t remove words that change the meaning.',
      },
      {
        q: "Do keywords in URLs help SEO?",
        a: "A little, and they help people see what a link is about before they click.",
      },
      {
        q: "Does it handle accents?",
        a: "Yes. Letters like é and ü become e and u.",
      },
    ],
    related: [
      "title-tag-checker",
      "sitemap-generator",
      "url-encoder",
      "utm-builder",
    ],
  },
  {
    slug: "robots-txt-generator",
    name: "Robots.txt Generator",
    category: "seo",
    icon: "search",
    summary:
      "Create a robots.txt with your sitemap and your choice of AI crawler rules.",
    seoTitle: "Free Robots.txt Generator (with AI crawler rules)",
    seoDescription:
      "Generate a robots.txt file: block private folders, add your sitemap and choose rules for AI crawlers like GPTBot and ClaudeBot. Free, instant download.",
    intro:
      "Choose what search engines and AI crawlers may visit, add your sitemap, and download a ready robots.txt.",
    steps: [
      "Enter your website address.",
      "List folders to keep out of search, like /admin.",
      "Choose how to treat AI crawlers.",
      "Download the file and upload it to your site's root.",
    ],
    sections: [
      {
        h: "What robots.txt does",
        p: [
          "robots.txt tells crawlers which parts of your site they may visit. It's a request, not a lock: anything private still needs a login. To keep a page out of search results, use a noindex tag instead.",
        ],
      },
      {
        h: "AI crawlers: search vs training",
        p: [
          "Some crawlers gather data to train AI models; others fetch pages to answer people's questions in AI search. Blocking training crawlers keeps your content out of future training data. Blocking search crawlers also keeps you out of AI answers, which can cost you visitors.",
          "To help AI assistants understand your site, add an [llms.txt file](/tools/llms-txt-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Where does robots.txt go?",
        a: "At the root of your domain, like example.com/robots.txt. Crawlers don't look for it anywhere else.",
      },
      {
        q: "Can robots.txt hide a page from Google?",
        a: "Not reliably. A blocked page can still appear in results if other sites link to it. Use a noindex tag to keep a page out.",
      },
      {
        q: "Should I block AI crawlers?",
        a: "It's your choice. Allowing AI search crawlers can bring visitors from AI answers; blocking training crawlers keeps your content out of training data.",
      },
      {
        q: "Do I need to list my sitemap?",
        a: "It's optional but helpful: it tells every crawler where to find all your pages.",
      },
    ],
    related: [
      "llms-txt-generator",
      "sitemap-generator",
      "ai-search-readiness-checker",
      "meta-tag-generator",
    ],
  },
  {
    slug: "faq-schema-generator",
    name: "FAQ Schema Generator",
    category: "seo",
    icon: "search",
    summary:
      "Turn your questions and answers into FAQPage JSON-LD structured data.",
    seoTitle: "Free FAQ Schema Generator (JSON-LD)",
    seoDescription:
      "Generate FAQPage schema markup in JSON-LD from your questions and answers. Free FAQ schema generator for SEO and AI search, ready to paste.",
    intro:
      "Type your questions and answers and get FAQPage structured data to paste into your page.",
    steps: [
      "Write a question on one line and its answer on the next.",
      "Leave a blank line between pairs.",
      "Copy the JSON-LD into your page's HTML.",
      "Test it with Google's Rich Results Test.",
    ],
    sections: [
      {
        h: "Why add FAQ schema",
        p: [
          "Structured data tells search engines and AI tools exactly which text is a question and which is its answer. It makes your answers easier to understand and to quote. Every tool on this site uses it, including this page.",
        ],
      },
      {
        h: "Writing good FAQs",
        list: [
          "Use the exact questions customers ask in emails and chats.",
          "Answer in the first sentence, then add detail.",
          "Keep answers short: two to four sentences.",
          "Show the same questions and answers on the page.",
        ],
      },
      {
        h: "More structured data",
        p: [
          "Describe your product with the [software schema generator](/tools/software-schema-generator) and your page's place in your site with the [breadcrumb schema generator](/tools/breadcrumb-schema-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Does FAQ schema still help SEO?",
        a: "Google shows FAQ rich results for fewer sites than before, but the markup still helps search engines and AI assistants understand your content.",
      },
      {
        q: "Where do I put the JSON-LD?",
        a: "Anywhere in your page's HTML, usually in the <head> or at the end of the <body>.",
      },
      {
        q: "Do the FAQs have to be visible?",
        a: "Yes. Structured data must match content people can see on the page.",
      },
      {
        q: "How many questions should I add?",
        a: "As many real questions as you can answer well. Four to ten is typical.",
      },
    ],
    related: [
      "software-schema-generator",
      "breadcrumb-schema-generator",
      "ai-search-readiness-checker",
      "llms-txt-generator",
    ],
  },
  {
    slug: "software-schema-generator",
    name: "SoftwareApplication Schema Generator",
    category: "seo",
    icon: "search",
    summary:
      "JSON-LD that describes your app: name, category, price and rating.",
    seoTitle: "Free SoftwareApplication Schema Generator (JSON-LD)",
    seoDescription:
      "Generate SoftwareApplication schema markup for your SaaS or app: name, category, operating system, price and rating. Free JSON-LD generator.",
    intro:
      "Fill in your app's details and get SoftwareApplication structured data for your homepage or product page.",
    steps: [
      "Enter your app's name, website and description.",
      "Choose a category and where it runs.",
      "Add your starting price, and a rating only if real reviews are on the page.",
      "Paste the code into your page.",
    ],
    sections: [
      {
        h: "Why describe your app with schema",
        p: [
          "SoftwareApplication markup tells search engines and AI assistants exactly what your product is, what it costs and where it runs. It's one of the clearest ways to make your product understandable to machines.",
          "Every product page on IndieShip includes this markup automatically. [Launch your product](/submit) and your page gets it for free.",
        ],
      },
      {
        h: "Add more context",
        p: [
          "Answer common questions with the [FAQ schema generator](/tools/faq-schema-generator), and check your whole page with the [AI search readiness checker](/tools/ai-search-readiness-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I add star ratings to my own site?",
        a: "Only for real reviews shown on that page. Made-up or self-written ratings break Google's guidelines.",
      },
      {
        q: "What if my app is free?",
        a: "Enter 0 as the price. That tells search engines it's free.",
      },
      {
        q: "Which category should I pick?",
        a: "The closest match to what your app does. It helps search engines group it with similar apps.",
      },
      {
        q: "Where should the code go?",
        a: "On your homepage or the main page about your app, in the HTML.",
      },
    ],
    related: [
      "faq-schema-generator",
      "breadcrumb-schema-generator",
      "meta-tag-generator",
      "app-store-description-generator",
    ],
  },
  {
    slug: "breadcrumb-schema-generator",
    name: "Breadcrumb Schema Generator",
    category: "seo",
    icon: "search",
    summary: "BreadcrumbList JSON-LD showing where a page sits in your site.",
    seoTitle: "Free Breadcrumb Schema Generator (JSON-LD)",
    seoDescription:
      "Generate BreadcrumbList structured data in JSON-LD to show a page's place in your site in search results. Free breadcrumb schema generator.",
    intro:
      "List the pages from your homepage down to the current page and get BreadcrumbList structured data.",
    steps: [
      "Write one page per line: name | address.",
      "Start with your homepage and end with the current page.",
      "Copy the code into your page.",
    ],
    sections: [
      {
        h: "What breadcrumbs do",
        p: [
          "Breadcrumbs show the path to a page, like Home › Blog › Post. With breadcrumb markup, Google can show that path in search results instead of a long URL, and it helps crawlers understand how your site is organised.",
        ],
      },
      {
        h: "Build a clear site structure",
        p: [
          "Group pages into sections and link them together. Internal links like these help search engines find every page. Then list them all in a [sitemap](/tools/sitemap-generator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need breadcrumbs on my homepage?",
        a: "No. Add breadcrumb markup to pages below the homepage.",
      },
      {
        q: "Should the breadcrumbs be visible?",
        a: "Yes. Show them on the page as links, and keep the markup matching.",
      },
      {
        q: "Can a page have more than one breadcrumb path?",
        a: "It can, but one clear path is easiest for people and search engines.",
      },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "faq-schema-generator",
      "software-schema-generator",
      "sitemap-generator",
      "heading-checker",
    ],
  },
  {
    slug: "utm-builder",
    name: "UTM Link Builder",
    category: "seo",
    icon: "search",
    summary:
      "Add campaign tracking to any link so you know which posts bring visitors.",
    seoTitle: "Free UTM Builder: Campaign URL Generator",
    seoDescription:
      "Build UTM tracking links with source, medium, campaign and content tags, cleaned to lowercase. Free campaign URL builder for launches and ads.",
    intro:
      "Add UTM tags to a link so your analytics show exactly which post, email or launch sent each visitor.",
    steps: [
      "Paste the page address.",
      "Fill in source, medium and campaign.",
      "Copy the tracking link and use it in that one place.",
    ],
    sections: [
      {
        h: "UTM tags explained",
        list: [
          "utm_source: where the link lives (newsletter, x, indieship).",
          "utm_medium: the type of channel (email, social, referral, cpc).",
          "utm_campaign: the push it belongs to (launch-day, black-friday).",
          "utm_content: optional, to tell two links in the same post apart.",
        ],
      },
      {
        h: "Tracking your launch",
        p: [
          "Use a different link for each place you share your launch. On IndieShip, Premium launches also get [launch analytics](/pricing) showing views, clicks and where visitors came from.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do UTM tags affect SEO?",
        a: "No. Search engines ignore them for ranking, though you shouldn't use UTM links for internal links on your own site.",
      },
      {
        q: "Should UTM values be lowercase?",
        a: 'Yes. Analytics tools treat "X" and "x" as different sources, so stick to lowercase.',
      },
      {
        q: "Can I shorten a UTM link?",
        a: "Yes. Link shorteners keep the tags when they redirect.",
      },
      { q: "Is the UTM builder free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "ad-cost-calculator",
      "url-encoder",
      "launch-tweet-generator",
      "conversion-rate-calculator",
    ],
  },
  {
    slug: "heading-checker",
    name: "Heading Structure Checker",
    category: "seo",
    icon: "search",
    summary:
      "Paste HTML to see your H1–H6 outline and spot missing or skipped headings.",
    seoTitle: "Free H1-H6 Heading Checker for SEO",
    seoDescription:
      "Check your page's heading structure: one H1, no skipped levels and a clear H1–H6 outline. Free heading checker for SEO and accessibility.",
    intro:
      "Paste your page's HTML to see its heading outline and catch missing H1s or skipped levels.",
    steps: [
      "Open your page and view its source.",
      "Paste the HTML here.",
      "Fix missing H1s and skipped levels shown in the outline.",
    ],
    sections: [
      {
        h: "A good heading structure",
        list: [
          "Exactly one H1 that names the page's topic.",
          "H2s for each main section.",
          "H3s under H2s for sub-points, without jumping from H2 to H4.",
          "Headings that make sense on their own.",
        ],
      },
      {
        h: "Headings help AI answers too",
        p: [
          "AI assistants use headings to find the part of a page that answers a question. Headings phrased as questions, answered right below, work especially well. Check your page with the [AI search readiness checker](/tools/ai-search-readiness-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a page have more than one H1?",
        a: "HTML allows it, but one H1 is clearest for readers, screen readers and search engines.",
      },
      {
        q: "Is skipping heading levels bad?",
        a: "It's confusing for screen reader users and makes the outline harder to follow. Go H2 → H3, not H2 → H4.",
      },
      {
        q: "Do headings affect SEO?",
        a: "Yes, they help search engines understand the topics on your page and how they relate.",
      },
      {
        q: "Does it check a live URL?",
        a: "No. Paste the HTML; the check runs in your browser.",
      },
    ],
    related: [
      "ai-search-readiness-checker",
      "title-tag-checker",
      "keyword-density-checker",
      "breadcrumb-schema-generator",
    ],
  },
  {
    slug: "long-tail-keyword-generator",
    name: "Long-Tail Keyword Generator",
    category: "seo",
    icon: "search",
    summary:
      "Turn one keyword into specific search phrases, grouped by intent.",
    seoTitle: "Free Long-Tail Keyword Generator",
    seoDescription:
      "Turn one seed keyword into long-tail keyword ideas: best, free, alternatives, vs, pricing and how-to phrases, grouped by search intent. Free.",
    intro:
      "Enter a keyword and get long-tail ideas people search for, labelled by what they want to do.",
    steps: [
      'Enter your main keyword, like "invoice app".',
      "Add your audience for more specific ideas.",
      'Click "More ideas" for new phrases.',
      "Turn the best ones into pages or sections.",
    ],
    sections: [
      {
        h: "Why long-tail keywords work",
        p: [
          'Long, specific searches like "invoice app for freelancers free" have fewer searches than "invoice app", but they\'re far easier to rank for, and the people searching know exactly what they want. Together, dozens of them can bring more visitors than one big keyword.',
        ],
      },
      {
        h: "Turning ideas into pages",
        list: [
          '"Alternatives" and "vs" phrases make great comparison pages. IndieShip creates them for every launch on [alternatives](/alternatives) and [compare](/compare) pages.',
          '"How to" phrases become blog posts or guides.',
          '"Free" and "pricing" phrases belong on your pricing page.',
        ],
      },
    ],
    faqs: [
      {
        q: "What is a long-tail keyword?",
        a: "A longer, more specific search phrase, usually three or more words, with fewer searches but clearer intent.",
      },
      {
        q: "Does this show search volumes?",
        a: "No. It suggests phrases. Check volumes in Google Search Console or a keyword tool.",
      },
      {
        q: "What does search intent mean?",
        a: "What the searcher wants: to learn, to compare options, or to buy. Match each page to one intent.",
      },
      {
        q: "Are these useful for AI search?",
        a: "Yes. Questions like these are what people ask AI assistants. Answer them clearly on your site.",
      },
    ],
    related: [
      "keyword-density-checker",
      "faq-schema-generator",
      "title-tag-checker",
      "slug-generator",
    ],
  },
  {
    slug: "sitemap-generator",
    name: "XML Sitemap Generator",
    category: "seo",
    icon: "search",
    summary: "Turn a list of page addresses into a valid sitemap.xml.",
    seoTitle: "Free XML Sitemap Generator",
    seoDescription:
      "Create a valid XML sitemap from a list of URLs, with last-modified dates and change frequency. Free sitemap.xml generator with download.",
    intro:
      "Paste your page addresses and download a sitemap.xml that search engines can read.",
    steps: [
      "Paste one full page address per line.",
      "Choose how often your pages change.",
      "Download sitemap.xml and upload it to your site's root.",
      "Submit it in Google Search Console.",
    ],
    sections: [
      {
        h: "Who needs a sitemap",
        p: [
          "Sitemaps help search engines find every page, especially on new sites with few links pointing to them. Most site builders and frameworks can create one automatically; this tool is handy for simple or hand-built sites.",
        ],
      },
      {
        h: "Get found faster",
        p: [
          "Add the sitemap to your [robots.txt](/tools/robots-txt-generator), and get links from other sites. Every [IndieShip launch](/submit) gives your site a backlink from its product page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I upload the sitemap?",
        a: "Usually at the root of your site, like example.com/sitemap.xml. Then submit it in Google Search Console and Bing Webmaster Tools.",
      },
      {
        q: "How many URLs can a sitemap have?",
        a: "Up to 50,000 URLs per file. Larger sites use several sitemaps.",
      },
      {
        q: "Does a sitemap improve rankings?",
        a: "Not directly. It helps search engines find and update your pages faster.",
      },
      {
        q: "Which pages should I include?",
        a: "Only pages you want in search results. Leave out login pages, duplicates and thank-you pages.",
      },
    ],
    related: [
      "robots-txt-generator",
      "llms-txt-generator",
      "slug-generator",
      "breadcrumb-schema-generator",
    ],
  },
  {
    slug: "llms-txt-generator",
    name: "llms.txt Generator",
    category: "seo",
    icon: "search",
    summary:
      "Create an llms.txt file that gives AI assistants a clean summary of your site.",
    seoTitle: "Free llms.txt Generator for AI Search",
    seoDescription:
      "Generate an llms.txt file: a plain summary of your site and its key pages for ChatGPT, Claude, Perplexity and other AI assistants. Free download.",
    intro:
      "Describe your site and list its key pages to create an llms.txt file for AI assistants.",
    steps: [
      "Enter your site's name and a one-sentence summary.",
      "List your most important pages: title | address | note.",
      "Add any details AI assistants should know.",
      "Download llms.txt and upload it to your site's root.",
    ],
    sections: [
      {
        h: "What is llms.txt?",
        p: [
          "llms.txt is a proposed standard: a short Markdown file at your site's root that tells AI tools what your site is and where the important pages are. Web pages are full of menus, scripts and ads; llms.txt gives AI a clean summary instead.",
          "IndieShip has one too: see [IndieShip's llms.txt](/llms.txt).",
        ],
      },
      {
        h: "Be AI-friendly",
        list: [
          "Allow AI search crawlers in your [robots.txt](/tools/robots-txt-generator).",
          "Answer questions clearly on your pages, with [FAQ schema](/tools/faq-schema-generator).",
          "Check pages with the [AI search readiness checker](/tools/ai-search-readiness-checker).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do AI assistants use llms.txt?",
        a: "Support is growing but not universal yet. It's quick to add and helps tools that do read it.",
      },
      {
        q: "What should I put in llms.txt?",
        a: "A one-line summary, a short description, and links to your most useful pages, each with a short note.",
      },
      {
        q: "Is llms.txt the same as robots.txt?",
        a: "No. robots.txt sets rules for crawlers; llms.txt is a summary to help AI understand your content.",
      },
      {
        q: "Where does the file go?",
        a: "At your site's root, like example.com/llms.txt.",
      },
    ],
    related: [
      "robots-txt-generator",
      "ai-search-readiness-checker",
      "faq-schema-generator",
      "sitemap-generator",
    ],
  },
  {
    slug: "ai-search-readiness-checker",
    name: "AI Search Readiness Checker",
    category: "seo",
    icon: "search",
    summary:
      "Score how easy your page is for ChatGPT, Claude and Perplexity to understand and quote.",
    seoTitle: "Free AI Search Readiness Checker (GEO / AEO)",
    seoDescription:
      "Check if your page is ready for AI search: headings, question answers, structured data, short paragraphs and more. Free GEO checker with fixes.",
    intro:
      "Paste your page's HTML to get a score out of 100 and a list of fixes that help AI assistants find and quote your page.",
    steps: [
      "Open your page and view its source.",
      "Paste the HTML here.",
      "Fix each item marked ✗, starting from the top.",
      "Check again until you score 80 or more.",
    ],
    sections: [
      {
        h: "How AI search picks pages",
        p: [
          "AI assistants like ChatGPT, Claude and Perplexity search the web, read pages and quote the clearest answers. This is often called generative engine optimisation (GEO) or answer engine optimisation (AEO). Pages that are easy to read, well structured and directly answer questions get cited more often.",
        ],
      },
      {
        h: "What this checker looks for",
        list: [
          "A clear title, description and a single H1.",
          "Sections with headings, some phrased as questions.",
          "Structured data, like [FAQ schema](/tools/faq-schema-generator) or [software schema](/tools/software-schema-generator).",
          "Short paragraphs, lists and tables that are easy to quote.",
          "Enough content to fully answer the topic.",
        ],
      },
      {
        h: "Get mentioned in AI answers",
        p: [
          "AI tools also look at what other sites say about you. Product pages on launch platforms help: every [IndieShip launch](/submit) is listed with structured data, an [llms.txt entry](/llms.txt) and an MCP server that AI assistants can search.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is AI search optimization?",
        a: "Making your pages easy for AI assistants to find, understand and quote. Often called GEO (generative engine optimization) or AEO (answer engine optimization).",
      },
      {
        q: "Is AI search optimization different from SEO?",
        a: "It builds on SEO. Clear structure, real answers and good content help with both. AI search rewards direct, quotable answers even more.",
      },
      {
        q: "Does the checker visit my site?",
        a: "No. You paste the HTML, and the check runs in your browser.",
      },
      {
        q: "What score should I aim for?",
        a: "80 or more. Fix the items marked ✗ in order: they're the most common reasons pages get skipped.",
      },
    ],
    related: [
      "llms-txt-generator",
      "faq-schema-generator",
      "heading-checker",
      "readability-checker",
      "robots-txt-generator",
    ],
  },
];
