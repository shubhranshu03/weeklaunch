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
  // A free Unsplash photo (loaded from Unsplash and credited on the page),
  // or our own image under /images/ (no author or handle, no credit line)
  cover: {
    src: string;
    alt: string;
    author?: string;
    // Unsplash profile handle, like "karishea"
    handle?: string;
  };
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "where-to-promote-your-side-project",
    title: "Where to Promote Your Side Project: 12 Free Places (2026)",
    description:
      "Where to promote your side project for free: 12 places checked in December 2026, with wait times, link types, places to skip and a simple 7-day plan.",
    date: "2026-12-25",
    author: "IndieShip team",
    readMinutes: 9,
    cover: {
      src: "/images/where-to-promote-your-side-project/cover.jpg",
      alt: "Where to share what you built: communities, launch sites and directories for side projects",
    },
    body: [
      {
        type: "p",
        text: "The best place to promote your side project depends on who should use it. If people can try it right now, start with r/SideProject on Reddit and Show HN on Hacker News. If it's a developer project, write a Show DEV post. Then add one free launch site and two directories, so people can still find it next month. All 12 places below have a free option.",
      },
      {
        type: "callout",
        title: "Short answer",
        text: "**Feedback today:** r/SideProject, Show HN or Show DEV. **A free launch in about a week:** Peerlist Launchpad or IndieShip (ours). **A page that stays up:** SideProjectors, Launching Next and SaaSHub. **Biggest crowd, hardest day:** Product Hunt. Checked December 25, 2026.",
      },
      {
        type: "p",
        text: "This list is for small projects: no company, no budget and no audience yet. If you're launching a business, read [where to launch your startup](/blog/where-to-launch-your-startup) instead.",
      },
      { type: "h2", text: "Is your side project ready to share?" },
      {
        type: "p",
        text: "It doesn't need to be finished. It needs to work for a stranger. Take 5 minutes and check these first:",
      },
      {
        type: "list",
        items: [
          "**It opens on a phone and a laptop,** without you there to explain it.",
          "**The first line says what it does.** \"Split a bill from a photo\" is better than \"The future of payments\". Our free [launch copy checker](/tools/launch-copy-checker) can help.",
          "**People can try it without an account,** or with one click. Show HN asks for this too.",
          "**There's one way to reach you,** like an email address or a feedback link.",
          "**You can count visits.** Without that, you won't know which place worked.",
        ],
      },
      { type: "h2", text: "12 free places to promote your side project" },
      {
        type: "table",
        head: ["Place", "Free wait", "Link type", "Best for"],
        rows: [
          ["[r/SideProject](https://www.reddit.com/r/SideProject/)", "None", "Not checked", "Quick feedback on almost anything"],
          ["[Show HN](https://news.ycombinator.com/showhn.html)", "None", "Nofollow until your post does well", "Technical projects people can try"],
          ["[Show DEV](https://dev.to/t/showdev)", "None", "Not checked", "Developer projects with a story"],
          ["[Indie Hackers](https://www.indiehackers.com/)", "None", "Nofollow (per HackerNoon)", "Projects you want to earn from"],
          ["[Peerlist Launchpad](https://help.peerlist.io/individual/launchpad/introduction)", "Next Monday", "Link for the weekly top 5 only", "Code, design and small digital products"],
          ["[IndieShip](/submit) (ours)", "7 days", "Nofollow; dofollow with our badge", "A first launch with no audience"],
          ["[Fazier](https://fazier.com/submit)", "Within 30 days", "Dofollow (6 of 6 we checked)", "A free link, if you add their badge"],
          ["[StartupBase](https://startupbase.io/pricing)", "No fixed date", "Dofollow for the daily top 3", "Makers who can wait"],
          ["[Product Hunt](https://www.producthunt.com/)", "You pick the day", "ugc (per HackerNoon)", "Polished projects ready for a crowd"],
          ["[SideProjectors](https://www.sideprojectors.com/)", "Reviewed first", "Nofollow (ugc)", "Showing, selling or finding a co-founder"],
          ["[Launching Next](https://www.launchingnext.com/submit/)", "Not stated", "Nofollow (3 of 3 we checked)", "A quick extra listing"],
          ["[SaaSHub](https://www.saashub.com/submit)", "Not stated", "Mixed", "Tools that replace a known app"],
        ],
        note: "Waits checked December 25, 2026 on each site, except Product Hunt (December 19 to 22) and Reddit, which we couldn't open. Link types come from our own checks of real listings on December 19 to 22, or from the source named.",
      },
      {
        type: "p",
        text: "A dofollow link can help your site in Google. A nofollow or ugc link mostly brings visitors. For a side project, visitors and feedback matter more at first. The details are in our [dofollow check of 25 platforms](/blog/launch-platforms-dofollow-backlinks).",
      },
      { type: "h2", text: "Communities: the fastest feedback" },
      { type: "h3", text: "1. r/SideProject" },
      {
        type: "p",
        text: "This subreddit exists for sharing side projects and getting feedback. The Hive Index lists it at roughly [923,000 members](https://thehiveindex.com/communities/r-sideproject/). Read the rules in the sidebar on the day you post, because we couldn't check the current ones and other guides disagree about them.",
      },
      {
        type: "p",
        text: "Say what you built, why, and what you want to know. End with one real question. Our [Reddit post generator](/tools/reddit-post-generator) can write a first draft.",
      },
      {
        type: "proscons",
        pros: ["Made for side projects, so sharing one is normal", "No wait and no cost", "You can post early, rough work"],
        cons: ["Most readers are makers too, so they may not be your users", "A post drops off the page quickly", "Rules can change, and posts can be removed"],
        bestFor: "Your very first post, when you need to hear what's confusing.",
      },
      { type: "h3", text: "2. Show HN" },
      {
        type: "image",
        src: "/images/launch-platforms-dofollow-backlinks/hacker-news-show.jpg",
        alt: "Hacker News Show HN page listing projects with their points and comment counts",
        width: 1440,
        height: 900,
        caption: "Hacker News Show page, December 2026",
      },
      {
        type: "p",
        text: "Show HN is the part of Hacker News for things you made. Early work is fine, but people must be able to try it. The [rules](https://news.ycombinator.com/showhn.html) say no to landing pages, sign-up pages, newsletters and lists. They also turn away quick, generated one-offs, so explain what you learned or solved.",
      },
      {
        type: "proscons",
        pros: ["Free, with no queue", "Detailed answers from technical people", "A post that does well gets a plain, followed link"],
        cons: ["Asking friends to upvote is against the rules", "Comments can be blunt", "Many posts get only a few points"],
        bestFor: "Apps, tools and games people can open right away.",
      },
      { type: "h3", text: "3. Show DEV" },
      {
        type: "image",
        src: "/images/where-to-promote-your-side-project/showdev.jpg",
        alt: "The Show DEV tag page on DEV with its submission guidelines and recent project posts",
        width: 1440,
        height: 900,
        caption: "The #showdev tag on DEV, December 2026",
      },
      {
        type: "p",
        text: "DEV is a blogging community for developers. The [#showdev tag](https://dev.to/t/showdev) is for showing off projects and launching products. Its guidelines ask you not to sound too corporate or salesy. Write a short story: the problem, one hard part and how you fixed it.",
      },
      {
        type: "proscons",
        pros: ["You publish it yourself, with no launch queue", "Your post is an article people can find later", "Room for code and screenshots"],
        cons: ["A bare link won't get far; you need to write", "Readers are developers only"],
        bestFor: "Open source, developer tools and anything with an interesting build story.",
      },
      { type: "h3", text: "4. Indie Hackers" },
      {
        type: "p",
        text: "Indie Hackers is a community of founders. When we looked on December 25, the newest posts were stories with real numbers, like what happened one week after a launch. Share a result or a question instead of an advert.",
      },
      {
        type: "proscons",
        pros: ["Founders share real numbers and lessons", "Good for questions about pricing and first users"],
        cons: ["Readers are founders, not always your users", "A plain announcement is easy to ignore"],
        bestFor: "Side projects you hope will earn money.",
      },
      { type: "h2", text: "Free launch sites" },
      { type: "h3", text: "5. Peerlist Launchpad" },
      {
        type: "p",
        text: "Peerlist is a professional network. Its Launchpad opens every Monday, and each launch runs for a week. It takes code, design files, templates and ebooks, so it suits projects other sites refuse. You need a [verified personal profile](https://help.peerlist.io/individual/launchpad/frequently-asked-questions-about-spotlight-by-peerlist.md), not a company one.",
      },
      {
        type: "proscons",
        pros: ["A full week, not one day", "Projects show in random order on Monday and Tuesday, so new makers get seen", "Accepts more than software"],
        cons: ["Verification comes first, and can ask for a government ID", "Only the weekly top 5 get a backlink"],
        bestFor: "Developers and designers building a portfolio.",
      },
      { type: "h3", text: "6. IndieShip (our own site)" },
      {
        type: "p",
        text: "This is our platform, so weigh this one yourself. You paste your link, check the listing we draft, and go live free 7 days later. At most 10 products launch a day. [Our badge](/badges) puts a free launch on the home page and makes your link dofollow.",
      },
      {
        type: "proscons",
        pros: ["A free launch day in 7 days", "At most 10 launches a day", "No votes needed to stay listed"],
        cons: ["A small, new audience: expect a few visitors, not a flood", "Without our badge, your link is nofollow and you stay off the home page", "One free product per account"],
        bestFor: "A calm first launch. [Submit your project](/submit), or see what [Premium for $9](/pricing) adds.",
      },
      { type: "h3", text: "7. Fazier" },
      {
        type: "p",
        text: "Fazier lists free products within 30 days of review. In return, you add its badge or a link to your home page or footer. A home page spot isn't promised on the free plan. Paid plans start at $29 on sale.",
      },
      { type: "h3", text: "8. StartupBase" },
      {
        type: "p",
        text: "StartupBase has published launches since 2017 and says it gets 70,000 visitors a month. A free launch waits in a queue with no fixed date, and you hear the day before. Its badge moves you to the front. Paying $19 gets you a day in 10 to 14 days.",
      },
      { type: "h3", text: "9. Product Hunt" },
      {
        type: "p",
        text: "Product Hunt is free and has the biggest crowd, but its team chooses what to feature. Its [guidelines](https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines) say it doesn't feature directories, lists, templates, courses, books or waitlists with no instant access. If your side project is one of those, use your time elsewhere.",
      },
      {
        type: "p",
        text: "For a polished app, save Product Hunt until you've fixed the first round of feedback. Our [Product Hunt alternatives](/alternatives/product-hunt) page has 15 more options.",
      },
      { type: "h2", text: "Directories that keep your project findable" },
      { type: "h3", text: "10. SideProjectors" },
      {
        type: "image",
        src: "/images/where-to-promote-your-side-project/sideprojectors-home.jpg",
        alt: "SideProjectors home page with filters for projects that are for sale, seeking a co-founder or in the showcase",
        width: 1440,
        height: 520,
        caption: "SideProjectors home page, December 2026",
      },
      {
        type: "p",
        text: "SideProjectors is a marketplace for side projects. You can show one, sell one or look for a co-founder. Its home page says it has zero fees and is completely free. Most listings we saw were for sale, so choose **Showcase** if you only want attention.",
      },
      {
        type: "proscons",
        pros: ["The only site here where you can also sell your project", "A showcase listing needs no price"],
        cons: ["Visitors often come to buy projects, not to use them", "Links are nofollow, and the pages carry a lot of ads"],
        bestFor: "A project you may want to sell or share with a co-founder one day.",
      },
      { type: "h3", text: "11. Launching Next" },
      {
        type: "p",
        text: "Launching Next has a \"side project\" choice right in its form. Submitting is free, and it says it reviews submissions every day. Skip the $99 upgrade: it only buys a decision within 1 business day, and the links we checked were nofollow.",
      },
      { type: "h3", text: "12. SaaSHub" },
      {
        type: "p",
        text: "SaaSHub helps people find alternatives to software they know. It fits if your project replaces a known app, because you can be listed next to it. It also keeps its own list of other places to submit.",
      },
      {
        type: "p",
        text: "Want more? Our [startup directories list](/blog/startup-directories) has 40, with the price and wait for each.",
      },
      { type: "h2", text: "Places to skip in 2026" },
      {
        type: "p",
        text: "Many older lists still send you to places that closed or changed. This is what we found when we opened them on December 25, 2026:",
      },
      {
        type: "table",
        head: ["Name", "What happens now"],
        rows: [
          ["YourStack", "Shows a page saying it's offline"],
          ["Makerlog (getmakerlog.com)", "Opens a personal blog"],
          ["BetaPage", "Opens PitchWall, a general product directory"],
          ["KillerStartups", "Now mostly finance and business articles"],
          ["Crazy About Startups", "Says the site is being rebuilt"],
          ["Uneed, free line", "Works, but a project added now gets November 11, 2027"],
          ["Smol Launch, free plan", "Works, but the next free week is May 24, 2027"],
          ["OpenHunts, free queue", "Works, but about 60 weeks unless you add its badge"],
          ["BetaList and Microlaunch", "Good sites, but we found no free plan on either one"],
        ],
        note: "Opened December 25, 2026. The Uneed date is from its own page, read December 24.",
      },
      {
        type: "p",
        text: "The three long queues still cost nothing to join. Join them today if you like, then forget about them. If you'd pay for a date, compare the prices in our [Uneed alternatives](/alternatives/uneed) and [Microlaunch alternatives](/alternatives/microlaunch).",
      },
      { type: "h2", text: "Should you post everywhere at once?" },
      {
        type: "proscons",
        pros: ["You're done in a day", "You find out quickly which place sends visitors"],
        cons: ["You can't answer comments in five places at once", "The same bug or confusing headline hurts every post", "The same text pasted everywhere looks like spam"],
        bestFor: "Directories only. Post in communities one at a time.",
      },
      { type: "h2", text: "A 7-day plan, one hour a day" },
      {
        type: "steps",
        items: [
          { title: "Day 1: get ready", text: "Run the 5-minute check above. Write one line, one paragraph and take 3 screenshots. You'll reuse them everywhere." },
          { title: "Day 2: start the slow ones", text: "Submit to SideProjectors, Launching Next, SaaSHub and one launch site. Their waiting starts now." },
          { title: "Day 3: ask r/SideProject", text: "Post with one clear question. Reply to every comment." },
          { title: "Day 4: fix one thing", text: "Fix the problem most people mentioned. Tell them you did." },
          { title: "Day 5: post a Show HN or Show DEV", text: "Pick the one that fits. Stay around for the first few hours to answer." },
          { title: "Day 6: go where your users are", text: "Find one group about the problem you solve. Help someone first, then mention your project if the rules allow it." },
          { title: "Day 7: look at the numbers", text: "Which place sent people who stayed? Go back there next month with something new." },
        ],
      },
      { type: "h2", text: "What to write in your post" },
      {
        type: "code",
        text: "I built [name], a [what it is] for [who]\n\nI kept having this problem: [one sentence].\nSo I made [name]. It [does one thing].\n\nTry it here, no account needed: [link]\n\nIt's a side project, so some parts are rough. [One thing you know is missing.]\n\nMy question: [one thing you want to know]",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          { q: "Where can I promote my side project for free?", a: "Start with r/SideProject, Show HN or Show DEV for quick feedback. Then add a free launch on Peerlist Launchpad or IndieShip (our own site), and free listings on SideProjectors, Launching Next and SaaSHub." },
          { q: "Can I promote an unfinished side project?", a: "Yes, if people can try the main part. Show HN welcomes early work but not landing pages. Say clearly what's missing, so nobody feels tricked." },
          { q: "How do I share my project without getting banned?", a: "Read the group's rules on the day you post. Take part before and after you share, ask a real question, and never paste the same text in many groups. Don't ask friends to upvote." },
          { q: "Do I need my own domain?", a: "Not for communities. A free address like yourapp.vercel.app is fine on Reddit or in a Show HN. Some sites do ask for your own domain, such as BetaList, and it makes people trust your project more." },
          { q: "Should I launch a side project on Product Hunt?", a: "Yes, if it's polished, works today and isn't a directory, template or course. It's free. Do it after you've fixed the first feedback, because launch day takes most of a day." },
          { q: "How many places should I post in?", a: "Four to six is enough for the first month: two communities, one or two launch sites and two directories. After that, go back to the one that sent real users." },
        ],
      },
      { type: "h2", text: "Your next step" },
      {
        type: "p",
        text: "Pick one community for today and one launch site for next week. If you want a simple start, [submit your side project to IndieShip](/submit) for free. It goes live 7 days later. If filling in forms is the part you hate, our [directory submission service](/directory-submission) does 30+ by hand for $49, but try the free places first.",
      },
      {
        type: "related",
        title: "Keep reading",
        links: [
          { href: "/blog/where-to-find-beta-testers", label: "Where to find beta testers", text: "10 places compared, with message templates." },
          { href: "/blog/startup-directories", label: "40 startup directories", text: "Price, wait time and link type for each." },
          { href: "/alternatives/microlaunch", label: "Microlaunch alternatives", text: "13 launch sites compared on price and wait." },
          { href: "/tools/launch-checklist", label: "Launch checklist", text: "Everything to prepare before launch day." },
        ],
      },
    ],
  },
  {
    slug: "where-to-find-beta-testers",
    title: "Where to Find Beta Testers in 2026: 10 Places Compared",
    description:
      "Where to find beta testers for your app or SaaS: 10 free and paid places compared, with prices checked December 2026, message templates and a 2-week plan.",
    date: "2026-12-23",
    author: "IndieShip team",
    readMinutes: 11,
    cover: {
      src: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42",
      alt: "A person in a white shirt trying an app on a white phone",
      author: "NordWood Themes",
      handle: "nordwood",
    },
    body: [
      {
        "type": "p",
        "text": "Where to find beta testers depends on what you built. For an iPhone or Mac app, post your TestFlight link on Departures. For Android, swap tests with other developers in the free Testers Community app. For a web app or SaaS, start with people you already know, then Reddit's beta groups and Show HN. None of them list a fee for this. Paid testers start at about $15 for a full Android test, or $19 per written report."
      },
      {
        "type": "callout",
        "title": "Short answer",
        "text": "**Free, any product:** r/alphaandbetausers, r/betatests, Betabound. **Free, developer tools:** Show HN. **iOS and Mac:** Departures (no price shown). **Free, Android:** the Testers Community app. **Paid waitlist boost:** BetaList. **Paid written reports:** Beta Family, $19 each. Prices checked December 23, 2026."
      },
      {
        "type": "h2",
        "text": "Where to find beta testers: 10 places compared"
      },
      {
        "type": "p",
        "text": "We opened each site's own pages on December 23, 2026. The table shows what each one costs and who it suits."
      },
      {
        "type": "table",
        "head": [
          "Place",
          "Price",
          "Works for",
          "What you get"
        ],
        "rows": [
          [
            "[r/alphaandbetausers](https://www.reddit.com/r/alphaandbetausers/)",
            "Free",
            "Any product",
            "A post to about 55,000 members"
          ],
          [
            "[r/betatests](https://www.reddit.com/r/betatests/)",
            "Free",
            "Any product",
            "A post to about 20,000 members"
          ],
          [
            "[Betabound](https://betabound.com/)",
            "Free, after review",
            "Finished betas with wide appeal",
            "A post that links to your sign-up page"
          ],
          [
            "[Show HN](https://news.ycombinator.com/showhn.html)",
            "Free",
            "Developer and technical products",
            "Direct, public feedback"
          ],
          [
            "[Departures](https://departures.to/)",
            "No price shown",
            "iPhone, iPad and Mac apps on TestFlight",
            "A listing with your public TestFlight link"
          ],
          [
            "[Testers Community app](https://www.testerscommunity.com/)",
            "Free with credits",
            "Android apps",
            "12 testers for 14 days, if you test other apps first"
          ],
          [
            "[PitchWall](https://pitchwall.co/submit) (once BetaPage)",
            "Free, or $49 and $99",
            "Working products",
            "A directory listing. The free wait is at least 30 days"
          ],
          [
            "[BetaList](https://betalist.com/)",
            "Paid. Price shown after sign-up",
            "Waitlists, betas and new startups",
            "Sign-ups from early adopters"
          ],
          [
            "[Beta Family](https://betafamily.com/pricing)",
            "$19 per report",
            "iOS and Android apps",
            "Written reports from testers you filter"
          ],
          [
            "[BetaTesting](https://betatesting.com/pricing)",
            "$23 to $39 per credit",
            "Teams with a budget",
            "Recruited testers, surveys and videos"
          ]
        ],
        "note": "Checked December 23, 2026 on each site. Reddit member counts come from the Hive Index and are rounded."
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Two names to skip in older guides",
        "text": "Many lists still send you to **BetaPage** and **PreApps**. BetaPage's address now opens PitchWall, a general product directory. PreApps is now a marketing agency for apps. Neither is a place where testers wait for new betas."
      },
      {
        "type": "h2",
        "text": "How many beta testers do you need?"
      },
      {
        "type": "p",
        "text": "Fewer than you think, but you must invite far more. Centercode, a beta testing company, says most tests need [30 to 120 testers](https://www.centercode.com/blog/how-many-beta-testers). For a solo maker with one main feature, 10 people who really use it can already show you the biggest problems."
      },
      {
        "type": "p",
        "text": "The hard part is that most people you invite never finish. BetaTesting published its own [estimates per 1,000 email invites](https://help.betatesting.com/en/articles/16055183-building-your-own-community-how-many-responses-will-you-actually-get):"
      },
      {
        "type": "table",
        "head": [
          "Who you invite",
          "Type of test",
          "People who finish",
          "Invites for 20 finished tests"
        ],
        "rows": [
          [
            "An engaged list",
            "Quick or rewarding",
            "15% to 30%",
            "About 70 to 135"
          ],
          [
            "An average list",
            "Quick or rewarding",
            "5% to 10%",
            "200 to 400"
          ],
          [
            "An engaged list",
            "Long, no reward",
            "2% to 5%",
            "400 to 1,000"
          ],
          [
            "An average list",
            "Long, no reward",
            "1% to 2%",
            "1,000 to 2,000"
          ]
        ],
        "note": "Finish rates are BetaTesting's estimates. The last column is our own math from those rates."
      },
      {
        "type": "p",
        "text": "The lesson is simple. Keep the test short and give people a reason to help. That can change your result more than finding a bigger list."
      },
      {
        "type": "h2",
        "text": "Free places to find beta testers"
      },
      {
        "type": "h3",
        "text": "1. People you already know"
      },
      {
        "type": "p",
        "text": "Start here, even if the list is small. Write to old customers, people who follow your project, and friends who have the problem you solve. Ask each one for one more name. Skip friends who don't have the problem. They'll be kind, and kind feedback doesn't help you."
      },
      {
        "type": "h3",
        "text": "2. Reddit"
      },
      {
        "type": "p",
        "text": "Two subreddits exist for this exact job. [r/alphaandbetausers](https://www.reddit.com/r/alphaandbetausers/) has roughly [55,000 members](https://thehiveindex.com/communities/r-alpha-and-beta-users/) and [r/betatests](https://www.reddit.com/r/betatests/) roughly [20,000](https://thehiveindex.com/communities/r-beta-tests/). Both grew a lot in 2026."
      },
      {
        "type": "p",
        "text": "Many people there are makers too, so they may not be your real users. For better testers, also look for the subreddit where your users talk about their problem. Read the rules in the sidebar before you post, because many groups limit self-promotion. Our free [Reddit post generator](/tools/reddit-post-generator) can help with a first draft."
      },
      {
        "type": "proscons",
        "pros": [
          "Free, and open to any type of product",
          "You can reach a very specific group",
          "Comments show how people describe the problem in their own words"
        ],
        "cons": [
          "Posts can be removed if you miss a rule",
          "Beta subreddits are full of other makers",
          "A post gets attention for a day or two, then it's gone"
        ],
        "bestFor": "Web apps and SaaS with a clear, narrow audience."
      },
      {
        "type": "h3",
        "text": "3. Betabound"
      },
      {
        "type": "image",
        "src": "/images/where-to-find-beta-testers/betabound-home.jpg",
        "alt": "Betabound home page listing featured beta tests, with a Submit a Beta button",
        "width": 1440,
        "height": 900,
        "caption": "Betabound home page, December 2026"
      },
      {
        "type": "p",
        "text": "Betabound is a community run by Centercode. It says it has over 250,000 registered members, and [any company can announce a beta for free](https://betabound.com/product-developer-faq/). A person reviews each request, and accepted posts go up within a few business days."
      },
      {
        "type": "p",
        "text": "Not every beta gets in. Your page must say the product is in beta, explain what it is, and tell testers how to join and send feedback. The product must be complete, and you can't charge for access."
      },
      {
        "type": "proscons",
        "pros": [
          "Free, with no paid tier to push you",
          "Members join because they like testing",
          "Your post links to your own sign-up page"
        ],
        "cons": [
          "Not every request is accepted",
          "It doesn't promise any number of testers",
          "Not a fit for a very small niche"
        ],
        "bestFor": "A working beta that many kinds of people could use."
      },
      {
        "type": "h3",
        "text": "4. Show HN"
      },
      {
        "type": "p",
        "text": "Show HN is the part of Hacker News for things you made. Its [rules](https://news.ycombinator.com/showhn.html) say people must be able to try it, ideally without signing up. Landing pages and waitlists are not allowed. Early, rough work is fine."
      },
      {
        "type": "p",
        "text": "Don't ask friends to upvote or comment. That's against the rules. Stay around to answer questions, because the comments are the reason to post."
      },
      {
        "type": "proscons",
        "pros": [
          "Free and instant",
          "Technical people who explain what's wrong",
          "Rough, early versions are welcome"
        ],
        "cons": [
          "No waitlists or sign-up pages",
          "Feedback is public and can be blunt",
          "Many posts get little attention"
        ],
        "bestFor": "Developer tools and technical products people can open right away."
      },
      {
        "type": "h3",
        "text": "5. Launch platforms"
      },
      {
        "type": "p",
        "text": "If people can already open and use your product, an early launch can bring first users too. [IndieShip](/submit), our own platform, lists a product free, 7 days after you submit it. It's new and its audience is still small, so don't count on it alone for testers. [PitchWall](https://pitchwall.co/submit) also has a free plan, with a wait of at least 30 days."
      },
      {
        "type": "p",
        "text": "See our [BetaList alternatives](/alternatives/betalist) for 14 options, and check which ones accept betas and waitlists."
      },
      {
        "type": "h2",
        "text": "Beta testers for iPhone and Mac apps"
      },
      {
        "type": "p",
        "text": "Apple's own tool is TestFlight. It lets you invite [up to 100 people from your team and up to 10,000 outside testers](https://developer.apple.com/testflight/). You can invite them by email or with one public link. Apple reviews your first build before outside testers can join."
      },
      {
        "type": "p",
        "text": "TestFlight manages testers, but it doesn't find them for you. For that, share your public link on [Departures](https://departures.to/about)."
      },
      {
        "type": "image",
        "src": "/images/where-to-find-beta-testers/departures-home.jpg",
        "alt": "Departures home page listing today's TestFlight apps, posted a few hours ago",
        "width": 1440,
        "height": 900,
        "caption": "Departures home page, December 2026"
      },
      {
        "type": "p",
        "text": "Departures lists TestFlight apps by category and shows when a beta is full or closed. When we checked, the newest apps were posted 6 to 11 hours earlier, so the site is active. To list yours, enter your email, open the link it sends and add your TestFlight link."
      },
      {
        "type": "p",
        "text": "One more tip: limit your public link by device or iOS version if you need specific testers. TestFlight has this option built in."
      },
      {
        "type": "h2",
        "text": "Beta testers for Android apps"
      },
      {
        "type": "p",
        "text": "Android has a rule you need to plan for. If you have a personal developer account created after November 13, 2023, Google asks for a [closed test with at least 12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) before you can publish."
      },
      {
        "type": "p",
        "text": "Invite more than 12, because the testers must stay opted in for the full 14 days. You have three ways to get them:"
      },
      {
        "type": "list",
        "items": [
          "**Ask people you know.** Free, but remind them not to leave the test.",
          "**Swap tests with other developers.** In the free [Testers Community app](https://www.testerscommunity.com/), you test other apps to earn credits. Then you post your own app to get 12 testers for 14 days. It says earning the credits takes 15 to 20 minutes.",
          "**Pay a service.** Testers Community advertises plans from $15 per app, with 15 testers. Beta Family charges [$49 for 12 testers, or $79 with 5 written reports](https://betafamily.com/google-play-12-testers)."
        ]
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Passing the rule is not the same as real feedback",
        "text": "Swapped and paid testers can help you meet the 12-person rule. They are rarely your future customers. Google also asks questions about your test before it approves the app, so find a few real users as well."
      },
      {
        "type": "h2",
        "text": "Beta testers for Chrome extensions"
      },
      {
        "type": "p",
        "text": "The Chrome Web Store has two hidden modes that work well for a beta. [Private](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution) lets only the people or Google Groups you choose install it. Unlisted lets anyone with the link install it. Both go through the same review as a public extension, so leave time for that."
      },
      {
        "type": "h2",
        "text": "Paid ways to find beta testers"
      },
      {
        "type": "h3",
        "text": "BetaList: sign-ups for your waitlist"
      },
      {
        "type": "p",
        "text": "BetaList shows new startups to early adopters. It accepts waitlists, betas and new products that few people know yet. It's paid only, and you see the price after you sign up. You need your own landing page on your own domain, since its [criteria](https://betalist.com/criteria) turn down free addresses like yourapp.vercel.app and links straight to an app store."
      },
      {
        "type": "p",
        "text": "BetaList gives you sign-ups, not finished tests. You still have to write to those people and ask them to try it. See [IndieShip vs BetaList](/vs/betalist) for more detail."
      },
      {
        "type": "h3",
        "text": "Beta Family: written reports for $19 each"
      },
      {
        "type": "image",
        "src": "/images/where-to-find-beta-testers/betafamily-pricing.jpg",
        "alt": "Beta Family pricing page showing $0 for your own testers, $19 per test report and $49 a month for Pro",
        "width": 1440,
        "height": 690,
        "caption": "Beta Family pricing, December 2026"
      },
      {
        "type": "p",
        "text": "Beta Family tests iOS and Android apps. You pick testers by age, gender, country and device, and pay $19 for each written report. Ten reports cost $190. You can also invite your own testers at no cost."
      },
      {
        "type": "proscons",
        "pros": [
          "A clear price: $19 per report",
          "You can filter testers by country and device",
          "Free if you bring your own testers"
        ],
        "cons": [
          "Mobile apps only",
          "Paid testers may not have the problem you solve",
          "The Pro plan with only top testers adds $49 a month"
        ],
        "bestFor": "A mobile app that needs 5 to 10 detailed reports this week."
      },
      {
        "type": "h3",
        "text": "BetaTesting: for teams with a budget"
      },
      {
        "type": "p",
        "text": "BetaTesting recruits people and runs surveys, videos and longer tests. Project credits cost [$23 to $39 each](https://betatesting.com/pricing), depending on how many you buy. The Teams plan is $3,588 a year with 225 credits. That's a lot for a solo maker, so try the free places first."
      },
      {
        "type": "h2",
        "text": "What to write when you ask for testers"
      },
      {
        "type": "p",
        "text": "Say who it's for, what to do, how long it takes and what they get. Keep it under 100 words. Here's a post you can copy:"
      },
      {
        "type": "code",
        "text": "Looking for 10 testers: [app], for [type of person] who [has this problem]\n\nHi! I built [app]. It helps you [do one thing].\n\nWhat I need: 10 minutes to try [one task], then answer 3 questions.\nWorks on: [iPhone, iOS 17+ / any browser]\nYou get: [free access for a year / your name in the credits]\n\nTry it here: [link]\n\nIt's an early version, so please tell me what's confusing. I reply to everyone."
      },
      {
        "type": "p",
        "text": "And a short message for one person:"
      },
      {
        "type": "code",
        "text": "Hi [name], I saw your post about [problem]. I'm building a small tool for exactly that.\n\nWould you try it for 10 minutes and tell me where you get stuck? It's free, and I won't try to sell you anything.\n\n[link]"
      },
      {
        "type": "p",
        "text": "Then ask these 3 questions. They're quick to answer and hard to answer with just \"looks nice\":"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "What did you expect to happen that didn't?",
          "Where did you stop or feel confused?",
          "Would you be sad if this went away? Why, or why not?"
        ]
      },
      {
        "type": "h2",
        "text": "A simple 2-week plan"
      },
      {
        "type": "steps",
        "items": [
          {
            "title": "Days 1 to 2: get ready",
            "text": "Pick one task to test. Write your 3 questions. Set up your TestFlight link, closed test or web login."
          },
          {
            "title": "Days 3 to 4: ask people you know",
            "text": "Send 20 personal messages. Watch the first 3 people use it on a call if you can, and fix what blocks them."
          },
          {
            "title": "Days 5 to 7: post in one community",
            "text": "Pick the subreddit or site that fits best. Reply to every comment the same day."
          },
          {
            "title": "Days 8 to 11: add a second place",
            "text": "Post on Departures, Betabound or Show HN. Send one reminder to people who joined but didn't finish."
          },
          {
            "title": "Days 12 to 14: thank, fix and launch",
            "text": "Tell testers what you changed because of them. Ask the happy ones if you may quote them. Then use our [launch checklist](/tools/launch-checklist) to get ready."
          }
        ]
      },
      {
        "type": "h2",
        "text": "Turn beta testers into first customers"
      },
      {
        "type": "list",
        "items": [
          "**Say the beta will end.** Give a date and the price after it, so nobody is surprised.",
          "**Offer a real thank-you.** A lower price for early testers is common. Only promise what you'll keep.",
          "**Ask before you quote them.** Use their exact words, with permission.",
          "**Tell them on launch day.** They already know the product, so they give the most useful comments."
        ]
      },
      {
        "type": "h2",
        "text": "Questions about finding beta testers"
      },
      {
        "type": "faq",
        "items": [
          {
            "q": "Where can I find beta testers for free?",
            "a": "Start with people you know, then post in r/alphaandbetausers and r/betatests. Betabound announces betas for free after a review. For TestFlight apps, try Departures, which shows no price for a listing. For Android, use the Testers Community app, where you test other apps in return."
          },
          {
            "q": "How many beta testers do I need?",
            "a": "Centercode says most beta tests need 30 to 120 testers. A solo maker testing one feature can learn a lot from about 10 active people. Invite many more than you need, since most won't finish."
          },
          {
            "q": "Should I pay beta testers?",
            "a": "Not for a short test with people who have the problem you solve. Pay or give a reward when the test is long, needs a video, or targets a rare group. BetaTesting says $15 to $25 is typical for a 10 to 20 minute screen recording."
          },
          {
            "q": "How long should a beta test last?",
            "a": "Two weeks is enough for most small products. Android apps on new personal accounts need at least 14 days in a row with 12 testers, so plan for about three weeks there."
          },
          {
            "q": "Is BetaList still worth it?",
            "a": "It can be, if you want waitlist sign-ups and have your own landing page. It's paid only now. If you need detailed feedback on a working app, a community post or a paid report will tell you more."
          },
          {
            "q": "How do I find beta testers for a SaaS product?",
            "a": "Look where your users already talk about the problem, such as a subreddit or a Slack group for their job. Send personal messages to people who described the problem. For developer tools, post a Show HN with a version people can try without signing up."
          }
        ]
      },
      {
        "type": "h2",
        "text": "When your beta is ready to launch"
      },
      {
        "type": "p",
        "text": "Once your testers finish the main task without help, you're ready. [Launch on IndieShip](/submit) for free and go live in 7 days, or see [where to launch your startup](/blog/where-to-launch-your-startup) to plan more than one launch."
      },
      {
        "type": "related",
        "title": "Keep reading",
        "links": [
          {
            "href": "/blog/where-to-launch-your-startup",
            "label": "Where to launch your startup",
            "text": "Pick the right launch sites for your product."
          },
          {
            "href": "/alternatives/betalist",
            "label": "BetaList alternatives",
            "text": "14 places for waitlists, betas and new products, compared."
          },
          {
            "href": "/blog/startup-directories",
            "label": "40 startup directories",
            "text": "Price, wait time and link type for each."
          },
          {
            "href": "/platforms/ios",
            "label": "iOS apps on IndieShip",
            "text": "New iPhone and iPad apps from indie makers."
          },
          {
            "href": "/tools/reddit-post-generator",
            "label": "Reddit post generator",
            "text": "Write a first draft that doesn't sound like an ad."
          },
          {
            "href": "/tools/launch-checklist",
            "label": "Launch checklist",
            "text": "Everything to prepare before launch day."
          }
        ]
      }
    ],
  },
  {
    slug: "directory-submission-cost",
    title: "How Much Does Directory Submission Cost in 2026?",
    description:
      "How much does directory submission cost? DIY hours vs 9 paid options from $29 to $983, cost per directory, hidden fees and red flags. Prices checked Dec 2026.",
    date: "2026-12-22",
    author: "IndieShip team",
    readMinutes: 13,
    cover: {
      src: "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec",
      alt: "A calculator on printed charts on a desk, with a laptop and keyboard behind it",
      author: "Jakub Żerdzicki",
      handle: "jakubzerdzicki",
    },
    body: [
      {
        "type": "p",
        "text": "How much does directory submission cost? Doing it yourself costs $0 in money but about 8 to 42 hours of work for 100 directories. Paid services cost $29 to $983 one time, and most charge $49 to $299. Below are 9 paid options we checked on their own pages on December 22, 2026, with the cost per directory, the hidden fees and a simple way to decide."
      },
      {
        "type": "callout",
        "title": "Short answer: directory submission prices in December 2026",
        "text": "**Do it yourself:** $0, plus about 2.5 to 12.5 hours for 30 directories or 8 to 42 hours for 100 (our estimate, explained below). Optional fast-track fees on single sites are often $19 to $49 each. **Budget services:** $29 to $79 for 30 to 110 directories. **Mid-range services:** $99 to $299 for 30 to 100+ directories. **Premium and agency packages:** $449 to $983 or more, often with express delivery or a rating promise."
      },
      {
        "type": "callout",
        "title": "We sell one of these services",
        "text": "IndieShip, the site you're reading, is our own launch platform. We also sell a [directory submission service](/directory-submission) at $49, $99 and $149. It's in the table below with its real limits, next to 8 other paid options and the free route. Every other price comes from each service's own page, checked today."
      },
      {
        "type": "h2",
        "text": "Directory submission cost at a glance"
      },
      {
        "type": "p",
        "text": "Here are the four price levels, with real examples. A \"directory\" here means a website that lists products, like a launch site, a software directory or an AI tool list."
      },
      {
        "type": "table",
        "head": ["Option", "Typical price", "What you get", "Examples"],
        "rows": [
          ["Do it yourself", "$0, plus any listing fees", "You choose every site and fill every form", "A free list, like the 40 sites in our [startup directories guide](/blog/startup-directories)"],
          ["Budget service", "$29 to $79", "30 to 110 directories, often automated, often free sites only", "Submitator, SubmitSaaS, IndieShip Starter"],
          ["Mid-range service", "$99 to $299", "30 to 100+ directories, mostly by hand, with a report", "LaunchIt, IndieShip Growth and Pro, Uneed, ListingBott, Gappsy (50)"],
          ["Premium or agency", "$449 to $983+", "100 directories, express delivery, or a rating promise", "Gappsy (100 and Launch package), Submitjuice Premium Plus"]
        ],
        "note": "Prices checked December 22, 2026 on each service's own page. All are one-time payments."
      },
      {
        "type": "p",
        "text": "Our price levels match what others found. SaaSCity, which reviewed 18 active services on November 24, 2026, says their prices run from $29 to $649 one time ([SaaSCity](https://saascity.io/best-directory-submission-services))."
      },
      {
        "type": "h2",
        "text": "What you actually pay for"
      },
      {
        "type": "p",
        "text": "Whether you pay in hours or in dollars, the work is the same. Each directory needs these steps:"
      },
      {
        "type": "list",
        "items": [
          "**Finding live directories.** Lists go stale fast. SaaSCity keeps a skip list of 376 dead domains in its own catalog.",
          "**Creating accounts.** Many sites ask you to sign up and confirm an email first. Gappsy says 45% of the 1,608 directories it reviewed need an account before you can submit ([Gappsy](https://www.gappsy.com/guides/directory-submission-cost-2027/)).",
          "**Writing the listing.** A tagline, a short description, a long description, categories and pricing. Each site wants a slightly different length.",
          "**Uploading images.** A logo, screenshots and sometimes a cover image, each in a different size.",
          "**Tracking.** Which sites approved you, which rejected you and which link is live. Without a sheet, you lose track after 20 sites.",
          "**Paid listings inside directories.** Some sites are free but slow. Others charge to skip the line or to list you at all. This is money on top of any service fee."
        ]
      },
      {
        "type": "p",
        "text": "A service does the first five for you. The sixth one depends on the package. Most budget plans skip paid directories. SubmitSaaS, for example, says paid directories are not included in any of its plans."
      },
      {
        "type": "h2",
        "text": "DIY directory submission: time and hidden costs"
      },
      {
        "type": "h3",
        "text": "How long it takes"
      },
      {
        "type": "p",
        "text": "Two public sources timed this work. Graham Mann found about 20 minutes per directory without preparation and about 5 minutes with a ready \"asset doc\" (one file with all your text and images) ([DEV Community](https://dev.to/grahamkmann/the-saas-directory-submission-guide-that-doesnt-charge-you-300-1b85)). Gappsy estimates 12 to 25 minutes per directory by hand, plus 2 to 3 hours once to write your listing ([Gappsy](https://www.gappsy.com/guides/directory-submission-cost-2027/))."
      },
      {
        "type": "p",
        "text": "Using a range of 5 to 25 minutes per directory, here's our estimate. It counts form time only, not the days you wait for approval."
      },
      {
        "type": "table",
        "head": ["Directories", "Fast (5 min each)", "Slow (25 min each)", "Plus one-time setup"],
        "rows": [
          ["30", "2.5 hours", "12.5 hours", "1 to 3 hours to write your listing"],
          ["50", "about 4 hours", "about 21 hours", "1 to 3 hours"],
          ["100", "about 8 hours", "about 42 hours", "1 to 3 hours"]
        ],
        "note": "An estimate from the per-directory times above, not a measured average. Big review sites take longer: Mann's full G2 profile took 25 to 30 minutes."
      },
      {
        "type": "p",
        "text": "From our own checks this month, the slow part is rarely the form itself. It's the dead sites, the surprise paywalls at the end of a form, and the sites that want a business email or a phone number. Your first 10 directories will be slower than your last 10."
      },
      {
        "type": "h3",
        "text": "Hidden costs: paid fast-tracks"
      },
      {
        "type": "p",
        "text": "Many launch sites are free, but the free queue is long. To go live sooner, or to get a sure dofollow link (a normal link that can pass ranking value to your site), you pay. These are prices we saw on the sites' own pages between December 19 and 22, 2026:"
      },
      {
        "type": "list",
        "items": [
          "[Uneed](https://www.uneed.best/): $19.99 to fast-track (about 14 days) or $39.99 to skip the line and pick your date. The free queue was 309 days on December 21, per Uneed. More in our [Uneed alternatives](/alternatives/uneed) page.",
          "[SaaSCity](https://saascity.io/): Basic $19.99, Premium $29.99, Max $49.99 for a listing within 24 hours. The free pool takes 4 to 8 weeks after approval.",
          "[Microlaunch](https://microlaunch.net/): $49, or $39 with its discount code. We saw no free plan on its submit page.",
          "[Fazier](https://fazier.com/): Lite $29 or Premium $49 (sale prices), or free with its badge.",
          "[DevHunt](https://devhunt.org/): a $49 launch week. The free listing has no launch week.",
          "[TinyLaunch](https://www.tinylaunch.com/): Premium $39. [PeerPush](https://peerpush.com/): Standard $45.",
          "[Startup Stash](https://startupstash.com/): Growth $299 or Premium $599, next to a free application that can take a few weeks."
        ]
      },
      {
        "type": "p",
        "text": "These add up fast. Skipping just five queues (Uneed $39.99, Microlaunch $39, Fazier $29, PeerPush $45 and DevHunt $49) costs $201.99. That's more than most budget services charge for 50 directories. Gappsy found the same pattern on a bigger scale: across 725 paid directories, the median lowest price was $19, and 63% started under $25."
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Paying a directory is not the same as paying a service",
        "text": "A $39.99 fast-track buys one listing on one site. A $49 to $299 service buys the form work on 30 to 100+ sites, but usually only the free ones. Read what a package includes before you compare prices. LaunchIt, for example, says its two bigger plans save you $111 and $223 in listing fees, so they include some paid sites."
      },
      {
        "type": "h3",
        "text": "What your hours are worth"
      },
      {
        "type": "p",
        "text": "To compare DIY with a service, put a price on your time. Take 50 directories at a middle speed of about 12 minutes each. That's about 10 hours."
      },
      {
        "type": "list",
        "items": [
          "At $25 an hour, those 10 hours are worth $250.",
          "At $50 an hour, they're worth $500.",
          "At $100 an hour, they're worth $1,000."
        ]
      },
      {
        "type": "p",
        "text": "If a service costs less than your hours, and its list is good, paying makes sense. If you have more time than money, or you only need 15 to 20 sites, do it yourself. Either way, a ready asset doc cuts the time a lot. Our [launch checklist](/tools/launch-checklist) lists what to put in it."
      },
      {
        "type": "h2",
        "text": "Directory submission service prices compared"
      },
      {
        "type": "p",
        "text": "We checked each service on its own pricing page on December 22, 2026. We didn't buy them, so this compares facts only: price, size, speed, proof and refunds. It doesn't rate their results."
      },
      {
        "type": "table",
        "head": ["Service", "Price (one time)", "Directories", "Cost per directory", "Delivery", "Proof you get", "Refund or promise"],
        "rows": [
          ["Do it yourself", "$0, plus listing fees", "You choose", "$0", "8 to 42 hours per 100 (estimate)", "Your own sheet", "None needed"],
          ["[Submitator](https://submitator.com/)", "$29 / $49 / $79 / $149", "40 / 70 / 110 / all (220 listed)", "about $0.70 to $0.73", "Most in 24 to 48 hours; up to 21 days at peak", "Report with links and screenshots, live dashboard", "30-day window; partial refund if late; a new credit per rejection"],
          ["[SubmitSaaS](https://submitsaas.com/)", "$60 / $100 / $140", "60+ / 100+ / 140+", "about $1.00", "48 hours", "Submission report", "Not stated; paid directories not included"],
          ["[IndieShip](/directory-submission) (our own)", "$49 / $99 / $149", "30+ / 50+ / 100+", "about $1.63 / $1.98 / $1.49", "7 / 10 / 14 working days; starts within 2", "Report with every live link", "Full refund before we start; no DR promise"],
          ["[LaunchIt](https://launchit.fast/submission-service)", "$99 / $149 / $199 (20% holiday sale today: from $79.20)", "30+ / 60+ / 100+", "about $3.30 / $2.48 / $1.99", "3 to 5 business days; starts within 1", "Sheet with every URL, status and login", "No service refund terms found; says acceptance is above 85% on average"],
          ["[Uneed Auto-Submit](https://www.uneed.best/auto-submit)", "$249", "100+", "up to $2.49", "Review in 48 hours, then \"usually a few days\"", "Report per directory: link, DR, visits, link type, date", "Not stated on the page; includes a $39.99 Uneed skip-the-line"],
          ["[ListingBott](https://listingbott.com/)", "$299 (shown as down from $499)", "100", "about $2.99", "Up to 5 weeks; indexing up to 2 months", "Reports during the work and a final report", "Promises DR 0 to 15 within 2 months, or more work or a refund"],
          ["[Gappsy](https://www.gappsy.com/directory-submission/)", "$249 / $449; express +$149", "Up to 50 / up to 100", "about $4.98 / $4.49", "7 days; 3 with express", "Progress page with live links, full report", "Money back if late; approvals not guaranteed"],
          ["[Submitjuice](https://submitjuice.com/)", "$197 / $297 (shown as down from $297 / $397)", "20 / 50", "about $9.85 / $5.94", "Within 1 week", "Submission report", "\"DA 20+\" promise; refund wording on Premium only"],
          ["[SaaSCity Skill](https://saascity.io/directory-submission-service)", "$29.99", "1,464 sites in its catalog", "n/a (you run it)", "Instant download", "Local logs on your computer", "Refund within 14 days if not downloaded"]
        ],
        "note": "Prices checked December 22, 2026 on each service's own page. Sale prices can end at any time. Cost per directory is price divided by the stated count, at regular prices. \"DA\" is Domain Authority, a 1 to 100 score from the SEO tool Moz."
      },
      {
        "type": "p",
        "text": "A few notes the table can't hold:"
      },
      {
        "type": "list",
        "items": [
          "**Submitator** says on its home page that submissions are automated. Its top plan covers every directory in its catalog, plus future ones.",
          "**SaaSCity** no longer submits for you. Its own page says it retired its done-for-you service on November 16, 2026. The $29.99 kit lets your own AI coding agent fill the forms on your computer. It's sold as-is.",
          "**ListingBott** also sells 20 listings for $99. Its page calls it monthly, but the payment link shows one $99 charge.",
          "**Gappsy** also sells a $749 Launch package (100 directories in 3 days) and agency credits from $329 per client.",
          "**Submitjuice** sells Premium Plus at $983 (shown as down from $1,083). It keeps submitting until your DA reaches 40+, or you get a full refund, subject to its terms.",
          "**Couldn't check today:** ListingSaaS returned a server error on December 22. GetMoreBacklinks ($379 to $779) showed \"New orders are currently unavailable.\""
        ]
      },
      {
        "type": "p",
        "text": "Budget below these? Freelance gigs exist too. Gappsy found Fiverr gigs under $50, with 300+ directory packages often at $200 to $400. Quality varies a lot, and you rarely see the site list first."
      },
      {
        "type": "image",
        "src": "/images/directory-submission-cost/submitator-home.jpg",
        "alt": "Submitator home page with the headline Ship Faster, a Start submitting from $29 button and a note about a 30-day refund policy",
        "width": 1440,
        "height": 900,
        "caption": "Submitator home page, December 2026"
      },
      {
        "type": "image",
        "src": "/images/directory-submission-cost/submitsaas-home.jpg",
        "alt": "SubmitSaaS home page with the headline We Submit Your SaaS to 140+ Directories and a table of directories with DR, pricing and link type",
        "width": 1440,
        "height": 900,
        "caption": "SubmitSaaS home page, December 2026"
      },
      {
        "type": "image",
        "src": "/images/directory-submission-cost/uneed-auto-submit.jpg",
        "alt": "Uneed directory submission service page showing $249 one-time, 100+ directories, a free Skip the line worth $39.99 and a full report",
        "width": 1440,
        "height": 740,
        "caption": "Uneed Auto-Submit page, December 2026"
      },
      {
        "type": "image",
        "src": "/images/directory-submission-cost/gappsy-directory-submission.jpg",
        "alt": "Gappsy directory submission page with an example progress page for 100 directories and the line From $249, one-time, money-back guarantee",
        "width": 1440,
        "height": 900,
        "caption": "Gappsy directory submission page, December 2026"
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
        "type": "h2",
        "text": "Cost per directory: useful, but not the whole story"
      },
      {
        "type": "p",
        "text": "In our table, the cost per directory runs from about $0.70 (Submitator) to about $9.85 (Submitjuice Classic). That's a 14x gap. It's a quick way to compare, but it hides what matters most: which sites you get."
      },
      {
        "type": "list",
        "items": [
          "**One good site beats ten dead ones.** A listing on a directory that real buyers browse can send visitors and get read by AI assistants. A listing on a site nobody visits only gives you a link, if that.",
          "**Counts include rejections.** Directories review listings themselves. Services can't force an approval, and most say so. LaunchIt states an average acceptance rate above 85%.",
          "**Free-only lists are cheaper to run.** Plans that skip paid directories cost less per site, but they miss sites like Microlaunch that have no free plan.",
          "**Link type varies.** Some directories use `nofollow` links, which pass little ranking value. Our [dofollow check of 25 launch platforms](/blog/launch-platforms-dofollow-backlinks) shows which ones don't."
        ]
      },
      {
        "type": "p",
        "text": "So ask for the site list before you pay. Then compare the price against the sites you actually want, not the headline number."
      },
      {
        "type": "h2",
        "text": "Red flags: when a cheap price costs you more"
      },
      {
        "type": "p",
        "text": "Most services do real work. Some sell link spam behind a nice page. Watch for these signs:"
      },
      {
        "type": "list",
        "items": [
          "**Huge counts for tiny prices.** Offers like \"1,000 directories for $29\" usually mean junk sites or bots. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name \"low-quality directory or bookmark site links\" as link spam.",
          "**Guaranteed rankings.** No one controls Google's results. A promise of page-one rankings is a reason to walk away.",
          "**A DR or DA promise with no site list.** Domain Rating (DR) is a 0 to 100 score from Ahrefs, and DA is a similar score from Moz. Neither is used by Google, and both are easy to push up with weak links. Some honest services do offer a rating promise with a refund. Still, ask which sites the links come from.",
          "**No report.** You should get the live URL of every listing. Without one, you can't check the work.",
          "**Private blog networks (PBNs).** These are groups of sites built only to sell links. If the \"directories\" all look alike, have no real listings or no visitors, skip them.",
          "**Pressure tactics.** Countdown timers with no end date and \"prices go up this week\" banners. We saw both on service pages today. Take your time."
        ]
      },
      {
        "type": "h2",
        "text": "Is paid directory submission worth it? What to pay for and what to skip"
      },
      {
        "type": "p",
        "text": "Paid directory submission is worth it when the fee is less than your hours and the site list is good. Here's how the three routes compare. For the bigger question of whether directories help at all, read [are directory submissions worth it](/blog/are-directory-submissions-worth-it)."
      },
      {
        "type": "h3",
        "text": "Doing it yourself"
      },
      {
        "type": "proscons",
        "pros": [
          "$0 in service fees",
          "You choose every site and write every listing",
          "You own every account and login from day one",
          "You learn which sites your buyers really use"
        ],
        "cons": [
          "About 8 to 42 hours for 100 directories (our estimate)",
          "Dead sites and surprise paywalls waste time",
          "Paid fast-tracks cost $19.99 to $49 per site on the ones we checked",
          "Easy to stop halfway when the product needs you"
        ],
        "bestFor": "Founders with more time than money, or who only need 15 to 20 sites that really fit."
      },
      {
        "type": "h3",
        "text": "Budget service ($29 to $79)"
      },
      {
        "type": "proscons",
        "pros": [
          "About $0.70 to $1.63 per directory in our table",
          "Fast: Submitator says most go out in 24 to 48 hours, SubmitSaaS says 48 hours",
          "A report or dashboard to check the work",
          "Saves most of the form hours"
        ],
        "cons": [
          "Often automated, so the same text may go everywhere",
          "Often free directories only (SubmitSaaS states this)",
          "Refund terms are thin or missing on some pages",
          "You may not see the full site list before you pay"
        ],
        "bestFor": "A new product that wants a broad first round of listings for under $80."
      },
      {
        "type": "h3",
        "text": "Mid-range or premium service ($99 to $983)"
      },
      {
        "type": "proscons",
        "pros": [
          "Mostly done by hand, with a report of live links",
          "Some include paid directories (LaunchIt's two bigger plans)",
          "Some add extras: a Uneed skip-the-line, express delivery, or a rating promise",
          "Clearer refund terms at some, like Gappsy's money back if late"
        ],
        "cons": [
          "$99 to $983, while DIY is free",
          "Up to $9.85 per directory in our table",
          "Still no control over each directory's approval",
          "A rating promise is not a traffic or sales promise"
        ],
        "bestFor": "Funded or busy founders who want strong sites done well this month."
      },
      {
        "type": "p",
        "text": "Our own [service](/directory-submission) sits between budget and mid-range: $49 for 30+, $99 for 50+ and $149 for 100+, done by hand, strongest sites first. Its real limits: it's slower than LaunchIt (7 to 14 working days against 3 to 5 business days), and we don't promise a DR number. All our prices, including launches, are on our [pricing page](/pricing)."
      },
      {
        "type": "h2",
        "text": "How to decide: a simple plan by stage and budget"
      },
      {
        "type": "steps",
        "items": [
          {
            "title": "Before launch, budget $0",
            "text": "Write your asset doc and submit to 15 to 20 free sites yourself. Start with the slow reviews like G2, AlternativeTo and SaaSHub. Our [startup directories list](/blog/startup-directories) has 40 to pick from."
          },
          {
            "title": "Launch week, budget under $50",
            "text": "Plan one or two launch days, not ten. [Launch free on IndieShip](/submit) (live in 7 days), and add our [badge](/badges) for a dofollow link. Pay for one fast-track only if a site fits you well. Our guide on [where to launch your startup](/blog/where-to-launch-your-startup) helps you pick."
          },
          {
            "title": "First month, budget $49 to $150",
            "text": "If you still have few backlinks and no time, buy one budget or mid-range package. Ask for the site list first, and remove sites you already did yourself."
          },
          {
            "title": "Growing, budget $250 or more",
            "text": "Only now do premium packages and paid listings make sense. Pick sites your buyers really visit, like review sites and niche directories, and skip bulk counts."
          },
          {
            "title": "Every stage: track what goes live",
            "text": "Keep a sheet with the date, the live URL and the link type. Check the service report against it. Do it once, and don't buy a second bulk package for the same product."
          }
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
            "q": "Is directory submission still worth it in 2026?",
            "a": "Yes, in small, careful doses. A few dozen real directories help a new site get found and get its first backlinks. Hundreds of junk sites don't help, and no service can promise rankings."
          },
          {
            "q": "How much does it cost to submit to 100 directories?",
            "a": "In our check, 100+ directories cost $100 to $449 at done-for-you services: SubmitSaaS $100, IndieShip $149, LaunchIt $199, Uneed $249, ListingBott $299 and Gappsy $449. Submitator does 110 for $79, and says its submissions are automated. Doing it yourself costs $0 and about 8 to 42 hours."
          },
          {
            "q": "How long until I see results?",
            "a": "Listings go live over days or weeks, since each directory reviews them. Backlink tools often take 1 to 4 weeks more to notice a link, and ListingBott says indexing can take up to 2 months. Any ranking effect comes slowly, over months."
          },
          {
            "q": "Can directory submission hurt my SEO?",
            "a": "A few listings on real, active directories won't hurt. The risk is hundreds of low-quality links built only to move rankings, which Google's spam policies call link spam. Pick sites that real people use."
          },
          {
            "q": "How many directories should I submit to?",
            "a": "There's no official number. For most products, 20 to 60 good directories is plenty, and Graham Mann suggests 40 to 60. Add more only when a site fits your niche."
          },
          {
            "q": "Is directory submission a one-time or monthly cost?",
            "a": "Every done-for-you service in our table charges once, not monthly. ListingBott's smaller $99 plan is described as monthly, but its payment link shows a single charge, so check before you buy. Fast-track fees on single directories are also one-time."
          },
          {
            "q": "Can I get a refund if directories reject my product?",
            "a": "It depends on the service. Submitator adds a new credit for each rejection, Gappsy refunds if it misses its deadline, and IndieShip refunds in full before we start. No service we checked refunds you because a directory said no, since each directory decides for itself."
          }
        ]
      },
      {
        "type": "h2",
        "text": "Pick your route"
      },
      {
        "type": "p",
        "text": "Want to spend $0? Use our [list of 40 startup directories](/blog/startup-directories) and [launch on IndieShip](/submit) as one of your launch days. Free launches go live in 7 days."
      },
      {
        "type": "p",
        "text": "Rather pay than fill forms? Our [directory submission service](/directory-submission) does 30+ directories by hand for $49, with a report of every live link. Compare it with the others above, and pick what fits your budget."
      },
      {
        "type": "related",
        "title": "Keep reading",
        "links": [
          {
            "href": "/blog/are-directory-submissions-worth-it",
            "label": "Are directory submissions worth it?",
            "text": "What directory links do, what they don't, and a 20-site starter list."
          },
          {
            "href": "/blog/startup-directories",
            "label": "40 startup directories",
            "text": "Price, wait time and link type for each, checked December 2026."
          },
          {
            "href": "/blog/launch-platforms-dofollow-backlinks",
            "label": "Launch platforms with dofollow backlinks",
            "text": "We read the link code on 25 launch platforms."
          },
          {
            "href": "/directory-submission",
            "label": "Directory submission service",
            "text": "We submit your product to 30 to 100+ directories by hand."
          },
          {
            "href": "/alternatives/uneed",
            "label": "Uneed alternatives",
            "text": "Other launch sites if the Uneed queue is too long."
          },
          {
            "href": "/tools/launch-checklist",
            "label": "Launch checklist",
            "text": "Everything to prepare before your launch day."
          }
        ]
      }
    ],
  },
  {
    slug: "startup-directories",
    title: "Startup directories: 40 places to list your startup in 2026",
    description:
      "40 startup directories checked in December 2026: price, wait time, link type and who each suits. Plus the dead ones to skip and the order to submit in.",
    date: "2026-12-22",
    author: "IndieShip team",
    readMinutes: 17,
    cover: {
      src: "/images/startup-directories/cover.jpg",
      alt: "Illustration of a rocket app icon linked by dotted lines to website cards, most marked with a green check and a few greyed out with an X",
    },
    body: [
      {
        "type": "p",
        "text": "The best startup directories in 2026 are the ones real buyers still visit: Product Hunt, Hacker News, G2, SaaSHub and a group of smaller launch sites like Uneed and Fazier. Below are 40 startup directories we checked between December 19 and 22, 2026, with the price, the wait, the link type and who each one suits. We also list 9 names that older lists still carry but that are dead or broken today."
      },
      {
        "type": "callout",
        "title": "IndieShip is our own platform",
        "text": "You're reading this on IndieShip, a daily launch site we run. It's in the table with its real limits: a smaller audience than the big sites, free launches that wait 7 days, and a free link that is only dofollow with [our badge](/badges) on your site. We also sell a [directory submission service](/directory-submission). Every other fact comes from each directory's own pages or a source we name."
      },
      {
        "type": "h2",
        "text": "What a startup directory is (and how it differs from a launch platform)"
      },
      {
        "type": "p",
        "text": "A startup directory is a website that lists new products in categories, so people can browse and find them. Your listing stays up for months or years. It usually has a short description, a logo, screenshots and a link to your site."
      },
      {
        "type": "p",
        "text": "A launch platform is a special kind of directory with a daily or weekly race. Your product is on the home page for one day or one week, and people upvote it. After that, your page stays in the archive like a normal listing. Product Hunt, Uneed and IndieShip work like this."
      },
      {
        "type": "list",
        "items": [
          "**Directories** (SaaSHub, AlternativeTo, Startup Stash): steady, slow traffic from search and browsing. Little work after you submit.",
          "**Launch platforms** (Product Hunt, Uneed, Fazier): a burst of visitors on launch day. You need to share your launch and answer comments.",
          "**Review sites** (G2, Capterra): buyers compare tools and read reviews. Most useful once you have paying customers."
        ]
      },
      {
        "type": "p",
        "text": "Most makers use all three. This list mixes them, and the \"Best for\" column says which is which."
      },
      {
        "type": "h2",
        "text": "How we checked each directory"
      },
      {
        "type": "p",
        "text": "Many top-ranking lists are old. One popular list of 50 directories says 2026 in its title but was last updated on April 8, 2024. So we checked every site ourselves. Here's what we did:"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "On December 22, 2026, we loaded each site's home page and its submit or pricing page.",
          "\"Live\" means the site loads, still shows new listings and has a submit page or a clear way to apply.",
          "We read prices and wait times on the directory's own pages, not on other lists.",
          "For the link type, we used our [dofollow check of 25 launch platforms](/blog/launch-platforms-dofollow-backlinks) from December 19, 2026. There, we opened real listings and read the link code. For 3 new directories, we did the same thing today.",
          "Some sites showed a bot check to our browser. We did not try to get past it. Those rows say \"Couldn't check\"."
        ]
      },
      {
        "type": "p",
        "text": "The result: 12 directories checked on their own pages today, 22 reused from our checks on December 19 and 20 (every one of them still loaded today), and 6 we couldn't check because of a bot wall. A bot wall doesn't mean the site is dead. It means we can't confirm the details, so we don't guess."
      },
      {
        "type": "p",
        "text": "Two terms you'll see a lot. **Dofollow** means a normal link with no `nofollow` label, which can pass ranking value to your site. **Domain Rating (DR)** is a 0 to 100 score from the SEO tool Ahrefs that estimates how strong a site's backlinks are. When we show a DR, it's the number the directory states about itself."
      },
      {
        "type": "h2",
        "text": "The startup directory list: 40 sites compared"
      },
      {
        "type": "p",
        "text": "Sorted by type: big sites first, then communities, launch platforms, directories and AI tool directories. \"Link type\" says what we saw on real listings or what the site states."
      },
      {
        "type": "table",
        "head": [
          "Directory",
          "Price",
          "Wait to go live",
          "Link type",
          "Audience (what we could see)",
          "Best for"
        ],
        "rows": [
          ["[Product Hunt](https://www.producthunt.com/)", "Free", "You pick a day, 1 to 30 days ahead", "Not verified (HackerNoon found ugc)", "The largest launch community; it says millions visit daily", "One big launch day with your own community"],
          ["[Hacker News (Show HN)](https://news.ycombinator.com/show)", "Free", "Instant", "Mixed: plain link on posts with about 15+ points", "Developers and technical founders", "Developer tools and technical products"],
          ["[G2](https://www.g2.com/)", "Free profile", "3 to 5 business days, then 1 to 3 to claim", "Not verified", "B2B software buyers", "B2B SaaS that wants reviews"],
          ["[Capterra](https://www.capterra.com/)", "Couldn't check (bot wall)", "Couldn't check", "Couldn't check", "Couldn't check", "B2B software once you have customers"],
          ["[AlternativeTo](https://alternativeto.net/)", "Free; paid priority review", "Couldn't check today", "Nofollow (per its FAQ)", "People replacing an app they know", "Apps with a well-known rival"],
          ["[SaaSHub](https://www.saashub.com/)", "Free", "Not stated", "Mixed", "Buyers comparing software alternatives", "Being listed next to bigger tools"],
          ["[Crunchbase](https://www.crunchbase.com/)", "Couldn't check (bot wall)", "Couldn't check", "Couldn't check", "Couldn't check", "A company profile for investors and press"],
          ["[DEV Community](https://dev.to/) (#showdev post)", "Free", "Instant", "Dofollow (plain links in the posts we checked)", "Developers", "A build story written for developers"],
          ["[Indie Hackers](https://www.indiehackers.com/)", "Couldn't check (bot wall)", "Couldn't check", "Not verified (HackerNoon found nofollow)", "Indie founders", "Sharing your story and numbers"],
          ["[Peerlist Launchpad](https://peerlist.io/launchpad)", "Couldn't check (bot wall)", "Couldn't check", "Couldn't check", "Couldn't check", "Makers already on Peerlist"],
          ["[IndieShip](/submit) (our own)", "Free; Premium $9 (listed $29)", "Free: 7 days. Premium: today", "Mixed: dofollow with our badge or Premium", "118 launches in the last 30 days", "A launch this week and a cheap guaranteed link"],
          ["[Uneed](https://www.uneed.best/)", "Free; $19.99 or $39.99 to skip", "Free: 50+ days. $19.99: about 14 days", "Mixed: upvote score or plan", "About 137,900 visits that month (its home page)", "Makers who can bring upvotes"],
          ["[Fazier](https://fazier.com/)", "Free with its badge; Lite $29, Premium $49 (sale)", "Free: within 30 days", "Dofollow", "States DR 86+ for paid tiers", "A launch day with reviews and a leaderboard"],
          ["[LaunchIt](https://launchit.fast/)", "Free with a link back; Premium $19.99 (sale)", "Free: about 2 months. Premium: from tomorrow", "Dofollow", "Not stated; young domain (October 2025)", "A permanent listing if you can wait"],
          ["[DevHunt](https://devhunt.org/)", "Free listing; $49 launch", "Free listing has no launch week", "Mixed: the paid launch is dofollow", "Developers; DR 71 (Ahrefs)", "Developer tools"],
          ["[Microlaunch](https://microlaunch.net/)", "Paid: $49, or $39 with its code", "No free plan on its submit page", "Dofollow", "States DR 65+", "A paid launch with a guaranteed link"],
          ["[TinyLaunch](https://www.tinylaunch.com/)", "Free; Premium $39", "Not stated", "Mixed: top 3 or Premium", "Not stated", "Makers who can rally support on launch day"],
          ["[PeerPush](https://peerpush.com/)", "Free queue; Standard $45", "Free: long, not stated. $45: right away", "Dofollow", "Not stated", "A launch without a top 3 race"],
          ["[OpenHunts](https://openhunts.com/)", "Free; Premium $14.90", "Free: about 60 weeks (badge skips it)", "Mixed: top 3 or Premium", "Not stated", "A cheap guaranteed link"],
          ["[LaunchIgniter](https://launchigniter.com/)", "Free (top 3 of the week + badge); Basic $12", "Not fixed", "Dofollow", "States DR 76", "The cheapest guaranteed paid link we found"],
          ["[Firsto](https://firsto.co/)", "Free; Premium $19.90", "Free: about 180 days", "Mixed: top 3 + badge, or Premium", "States DR 58", "The paid launch, not the free queue"],
          ["[Aura++](https://auraplusplus.com/)", "Free (5 slots a day); Premium $29", "Not stated", "Mixed: top 3 + badge, or Premium", "States DR 74", "Makers who can win a top 3 spot"],
          ["[FoundrList](https://www.foundrlist.com/)", "Free; Basic $9; Standard $39", "Free: at least 4 weeks", "Mixed: Standard ($39) and up", "States DR 74", "A paid listing that stays while live"],
          ["[ShipBoost](https://shipboost.io/)", "Free with its badge; Premium $19", "Not stated", "Mixed: Premium is guaranteed", "Not stated", "A cheap paid launch"],
          ["[StartupBase](https://startupbase.io/)", "Free, or skip the queue from $19", "Not stated (badge shortens it)", "Nofollow (2 of 2 listings we checked)", "States DR 77 and 60K+ visitors a month", "Visitors more than links"],
          ["[Tiny Startups](https://www.tinystartups.com/)", "Free to submit; £69 to list a tool", "Hand-approved; time not stated", "Mixed: mostly nofollow (9 of 11)", "Newsletter of 25k+ founders (its claim)", "Startups with revenue to show"],
          ["[PitchWall](https://pitchwall.co/) (was BetaPage)", "Pro $49; Premium $99", "30+ days", "Mixed: 3 of 10 dofollow", "States 500,000+ visitors a month and DR 70", "AI products"],
          ["[BetaList](https://betalist.com/)", "Paid only; refund if not picked", "Depends on plan", "Redirect through betalist.com", "Early adopters", "Pre-launch and waitlist products"],
          ["[SaaSCity](https://saascity.io/)", "Free editorial pool; Basic $19.99, Premium $29.99, Max $49.99", "Free: 4 to 8 weeks after approval. Paid: within 24 hours", "Not verified (page says \"public link\")", "91.6K visits a month (Similarweb estimate it shows); states DR 73", "A guaranteed listing within a day"],
          ["[Turbo0](https://turbo0.com/)", "Free if your DR is above 10 and you link back; $29.90", "Within 2 weeks", "Dofollow", "Not stated", "A quick permanent tool listing"],
          ["[Twelve Tools](https://twelve.tools/)", "Free with a link back; Pro $36", "Within 72 hours", "Dofollow", "Not stated", "A free tool listing reviewed in 72 hours"],
          ["[Launching Next](https://www.launchingnext.com/)", "Free; $99 for a review within 1 business day", "Reviewed daily; email if published", "Nofollow (3 of 3)", "Not stated", "One more free listing"],
          ["[Startup Stash](https://startupstash.com/)", "Free application; Growth $299, Premium $599", "Free: can take a few weeks", "Dofollow (3 of 3 tool pages we checked)", "States 80,000+ monthly search visits", "Startup tools with a budget"],
          ["[Startup Buffer](https://startupbuffer.com/)", "Free; relaunch $9.50 every 60 days", "Free review is slower; time not stated", "Dofollow (3 of 3 listings we checked)", "181 listings verified in 30 days (its home page)", "A free listing you refresh every 90 days"],
          ["[SideProjectors](https://www.sideprojectors.com/)", "Free basic listing", "Reviewed", "Nofollow (ugc)", "Buyers and makers of side projects", "Showing or selling a side project"],
          ["[10words](https://10words.io/)", "Free", "Not stated", "Couldn't check", "Not stated", "A one-line listing in 10 words"],
          ["[There's An AI For That](https://theresanaiforthat.com/)", "Couldn't check (bot wall)", "Couldn't check", "Couldn't check", "Couldn't check", "AI tools"],
          ["[Toolify](https://www.toolify.ai/)", "Couldn't check (bot wall)", "Couldn't check", "Couldn't check", "Couldn't check", "AI tools"],
          ["[Future Tools](https://www.futuretools.io/)", "Free form; no fee shown", "Not stated", "Couldn't check", "Newsletter of 250,000+ (its sign-up box)", "AI tools"],
          ["[SaaS AI Tools](https://saasaitools.com/)", "Free (needs a free account)", "Not stated", "Couldn't check", "Not stated", "AI SaaS products"]
        ],
        "note": "Prices checked December 2026 (December 19 to 22) on each directory's own pages. Sale prices can end at any time. \"States DR\" is the directory's own claim, not our measurement."
      },
      {
        "type": "h2",
        "text": "Best free startup directories"
      },
      {
        "type": "p",
        "text": "Free doesn't always mean no strings. Many free plans ask for a link back to them, a badge on your site or a long wait. Here are the free options that give the most for the least."
      },
      {
        "type": "h3",
        "text": "Free with no catch"
      },
      {
        "type": "list",
        "items": [
          "**Hacker News (Show HN):** free and instant. Best for developer tools. Posts with about 15 or more points had a plain link in our check.",
          "**DEV Community:** write a #showdev post about how you built your product. The posts we checked had plain links. Write for developers, not as an ad.",
          "**SaaSHub and AlternativeTo:** free listings next to bigger tools. AlternativeTo's links are nofollow, but people use it to find replacements for apps they know.",
          "**G2:** a free profile that B2B buyers trust. It takes 3 to 5 business days to review, plus 1 to 3 to claim, so start early.",
          "**Startup Buffer:** a free listing with plain links on all 3 listings we checked. You need a business email, and you should refresh your listing every 90 days to keep it on the board."
        ]
      },
      {
        "type": "image",
        "src": "/images/startup-directories/startupbuffer-submit.jpg",
        "alt": "Startup Buffer Submit Your Startup page with a three-step form asking for startup name, website URL and business email",
        "width": 1440,
        "height": 900,
        "caption": "Startup Buffer submit page, December 2026"
      },
      {
        "type": "h3",
        "text": "Free if you link back or add a badge"
      },
      {
        "type": "list",
        "items": [
          "**LaunchIt:** dofollow on every listing we checked. The free plan needs a link to LaunchIt on your site, and the wait is about 2 months.",
          "**Fazier:** dofollow on every listing we checked. Free launches need Fazier's badge and are listed within 30 days.",
          "**Twelve Tools:** free with a link back, reviewed within 72 hours.",
          "**Turbo0:** free if your site's DR is above 10 and you link back. Reviewed within 2 weeks.",
          "**IndieShip (our own):** free launches go live 7 days after you submit. The link is nofollow unless our [badge](/badges) is on your site; with it, the link turns dofollow."
        ]
      },
      {
        "type": "callout",
        "tone": "warn",
        "title": "Don't swap links with dozens of sites at once",
        "text": "A badge or link back is a link swap. A few are normal. Fifty in one week looks like a link scheme, which Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) warn against. Pick the 3 to 5 that fit your product best."
      },
      {
        "type": "h3",
        "text": "Free, but expect a long wait"
      },
      {
        "type": "p",
        "text": "Uneed (50+ days), OpenHunts (about 60 weeks), Firsto (about 180 days) and SaaSCity's free pool (4 to 8 weeks, and most aren't picked) all have free plans. Submit early if you want the free route. Or treat these as paid options, which is what their free queues push you toward."
      },
      {
        "type": "image",
        "src": "/images/startup-directories/launchingnext-submit.jpg",
        "alt": "Launching Next Submit Your Project page saying submitting is free, with a $99 upgrade for a review within 1 business day",
        "width": 1440,
        "height": 900,
        "caption": "Launching Next submit page, December 2026. Free to submit, with a $99 fast review."
      },
      {
        "type": "h2",
        "text": "Best paid startup directories worth the money"
      },
      {
        "type": "p",
        "text": "Paying makes sense when it buys you something clear: a fixed date, a guaranteed listing or a guaranteed dofollow link. These 6 do that at a fair price. We picked them on price, speed and how clearly they state what you get."
      },
      {
        "type": "h3",
        "text": "IndieShip Premium ($9, our own)"
      },
      {
        "type": "p",
        "text": "IndieShip is a daily launch site for indie makers. Premium goes live today or any day in the next 30, with 7 days featured on the home page."
      },
      {
        "type": "proscons",
        "pros": [
          "$9 one time (listed $29) for a permanent dofollow link",
          "Live today, with no top 3 or upvote rule for the link",
          "Free launches go live in 7 days, one of the shorter free waits here",
          "Our submit page states DR 35+"
        ],
        "cons": [
          "Much smaller audience than Product Hunt: 118 launches in the last 30 days",
          "Newer site with a shorter track record",
          "Free launches are nofollow unless you add our badge",
          "At most 10 launches a day, so busy days can fill up"
        ],
        "bestFor": "Makers who want a cheap, guaranteed dofollow link and a launch this week. See [pricing](/pricing) or [how a launch works](/blog/how-to-launch-on-indieship)."
      },
      {
        "type": "h3",
        "text": "Uneed Skip the line ($39.99)"
      },
      {
        "type": "p",
        "text": "Uneed is a daily launch platform with a big indie audience. Its paid plans skip the free queue."
      },
      {
        "type": "image",
        "src": "/images/launch-platforms-dofollow-backlinks/uneed-home.jpg",
        "alt": "Uneed home page with a launch countdown and today's best products",
        "width": 1440,
        "height": 900,
        "caption": "Uneed home page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "Its home page showed about 137,900 visits that month",
          "Skip the line ($39.99) lets you pick your date and guarantees a dofollow link",
          "Clear public rules for when the link is dofollow",
          "Fast-track ($19.99) gets a slot in about 14 days"
        ],
        "cons": [
          "Free launches wait at least 50 days",
          "Free dofollow needs an upvote score of 20",
          "Fast-track still needs a score of 10 for a dofollow link"
        ],
        "bestFor": "Makers with a community who want a big indie launch day on a date they choose."
      },
      {
        "type": "h3",
        "text": "SaaSCity Basic ($19.99)"
      },
      {
        "type": "p",
        "text": "SaaSCity is a weekly launch site and directory. Each launch round runs 7 days, starting Monday."
      },
      {
        "type": "image",
        "src": "/images/startup-directories/saascity-pricing.jpg",
        "alt": "SaaSCity pricing page with four plans: Editorial Pool at $0, Basic at $19.99, Premium at $29.99 and Max at $49.99",
        "width": 1440,
        "height": 670,
        "caption": "SaaSCity pricing page, December 2026"
      },
      {
        "type": "proscons",
        "pros": [
          "Basic ($19.99) is guaranteed live within 24 hours if you meet its rules",
          "Full refund if it doesn't approve you",
          "A whole week of visibility instead of one day",
          "Shows a Similarweb estimate of 91.6K visits a month and a DR of 73"
        ],
        "cons": [
          "The free pool is selective: its page says most projects aren't picked",
          "Free listings go live 4 to 8 weeks after approval",
          "We didn't verify the link type on a real listing"
        ],
        "bestFor": "Makers who want a guaranteed listing within a day for under $20."
      },
      {
        "type": "h3",
        "text": "Microlaunch (from $39)"
      },
      {
        "type": "p",
        "text": "Microlaunch is a paid launch platform for tech products. All 14 listings we checked had dofollow links."
      },
      {
        "type": "proscons",
        "pros": [
          "Dofollow on 14 of 14 listings we checked",
          "States DR 65+",
          "Launch Pro is $39 with its discount code ($49 regular)"
        ],
        "cons": [
          "No free plan on its submit page",
          "Costs 4 times as much as the cheapest guaranteed links here",
          "Doesn't publish traffic numbers"
        ],
        "bestFor": "Makers who want a sure dofollow link from a site with a higher stated DR."
      },
      {
        "type": "h3",
        "text": "DevHunt ($49 launch)"
      },
      {
        "type": "p",
        "text": "DevHunt is a weekly launch site for developer tools. Listing is free, but only the paid launch gets a dofollow link."
      },
      {
        "type": "proscons",
        "pros": [
          "Audience of developers, if you build for them",
          "DevHunt says the paid dofollow link is permanent",
          "DR 71, per Ahrefs"
        ],
        "cons": [
          "Free listings are nofollow and get no launch week",
          "$49 is high for a single listing",
          "Only fits developer tools"
        ],
        "bestFor": "Developer tools that want a launch week in front of other developers."
      },
      {
        "type": "h3",
        "text": "LaunchIgniter Basic ($12)"
      },
      {
        "type": "p",
        "text": "LaunchIgniter is a weekly launch platform. Both listings we checked had dofollow links."
      },
      {
        "type": "proscons",
        "pros": [
          "$12 Basic is a guaranteed dofollow link",
          "Free path too: top 3 of the week plus its badge",
          "States DR 76",
          "Says paid links are lifetime"
        ],
        "cons": [
          "We only checked 2 listings",
          "No fixed free wait time",
          "Doesn't publish traffic numbers"
        ],
        "bestFor": "Makers on a tight budget who want one more guaranteed link."
      },
      {
        "type": "image",
        "src": "/images/startup-directories/tinystartups-submit.jpg",
        "alt": "Tiny Startups launch page with the headline Launch your startup. Earn a DR 71 backlink, and a five-step submit form",
        "width": 1440,
        "height": 900,
        "caption": "Tiny Startups submit page, December 2026. It promises a DR 71+ dofollow link, but 9 of the 11 listings we checked were nofollow."
      },
      {
        "type": "h2",
        "text": "Startup directories to skip"
      },
      {
        "type": "p",
        "text": "Older lists still send makers to sites that are gone. Here are the ones we found broken on December 22, 2026. Don't waste a form on them."
      },
      {
        "type": "table",
        "head": [
          "Name",
          "What we found",
          "Why skip it"
        ],
        "rows": [
          ["AI Tool Hunt (aitoolhunt.com)", "The domain redirects to an APK download site", "No longer a directory; the redirect is a spam sign"],
          ["StartupLift (startuplift.com)", "A domain broker page on Sedo", "The directory is gone; still on lists last updated in 2024"],
          ["StartupLister (startuplister.com)", "Hosting error: the domain isn't connected", "No site to submit to"],
          ["AllStartups (allstartups.info)", "No response", "Still on older lists; nothing loads"],
          ["Erlibird (erlibird.com)", "No response", "Nothing loads"],
          ["Launched (launched.io)", "No response", "Nothing loads"],
          ["Starticorn (starticorn.com)", "No response", "Still recommended in free-directory posts; nothing loads"],
          ["Betafy (betafy.co)", "No response", "Nothing loads"],
          ["Feedmyapp (feedmyapp.com)", "Redirects to itself in a loop", "The page never opens"]
        ],
        "note": "Checked December 22, 2026. A site that doesn't load for us might come back, so check it yourself before you remove it from your own list."
      },
      {
        "type": "image",
        "src": "/images/startup-directories/startuplift.jpg",
        "alt": "Sedo domain broker page for startuplift.com saying the domain is already taken and offering a broker",
        "width": 1440,
        "height": 900,
        "caption": "startuplift.com, December 2026. Older startup directory lists still link here."
      },
      {
        "type": "h3",
        "text": "Also watch out for"
      },
      {
        "type": "list",
        "items": [
          "**Sites with no public submit page.** Futurepedia's home page had no submit link when we checked. Gappsy found the same on December 10, 2026. Don't pay anyone who claims to sell a Futurepedia listing.",
          "**Renamed sites.** BetaPage now redirects to PitchWall. The listing still works, but the rules changed: PitchWall's pricing page says every plan is dofollow, yet 7 of the 10 listings we opened were nofollow.",
          "**Promises that don't match the code.** Tiny Startups promises a DR 71+ dofollow link, but 9 of the 11 listings we checked were nofollow. Always check your own listing once it's live.",
          "**Big prices for a listing.** Startup Stash's paid plans cost $299 and $599. That buys editor review, a verified badge and category pages, which can be worth it for a startup tool with a budget. It's a lot for a first listing, and the free application is still there.",
          "**Pay for a faster \"consideration\".** Launching Next charges $99 to consider your listing within 1 business day. Its links were nofollow on the 3 listings we checked, so the free route is enough for most makers."
        ]
      },
      {
        "type": "image",
        "src": "/images/startup-directories/startupstash-get-listed.jpg",
        "alt": "Startup Stash Get listed page with the headline Get found where people pick their tools and a box to enter your site URL",
        "width": 1440,
        "height": 900,
        "caption": "Startup Stash Get listed page, December 2026"
      },
      {
        "type": "h2",
        "text": "How many startup directories you need, and in what order"
      },
      {
        "type": "p",
        "text": "There's no magic number. For most new products, 20 to 40 good directories is plenty. That's a few big sites, a few launch days and a group of quick listings. More than that only helps if the extra sites fit your niche."
      },
      {
        "type": "p",
        "text": "The order matters more than the count. Slow reviews should start first, and launch days need space between them so you can give each one your full attention."
      },
      {
        "type": "steps",
        "items": [
          {
            "title": "Write one asset doc (about 1 hour)",
            "text": "Product name, URL, a tagline under 60 characters, a short and a long description, logo, 3 screenshots, pricing and a business email on your own domain. Our [launch checklist](/tools/launch-checklist) lists everything."
          },
          {
            "title": "Week 1: start the slow ones",
            "text": "Submit to G2, AlternativeTo and SaaSHub, and join the free queues you want (Uneed, LaunchIt, Fazier). Their clocks start now."
          },
          {
            "title": "Week 1 to 2: quick directories",
            "text": "Fill in Twelve Tools, Turbo0, Startup Buffer, Launching Next and similar sites. With your asset doc open, each takes about 5 minutes."
          },
          {
            "title": "Weeks 2 to 6: one launch day a week",
            "text": "Spread out launches like IndieShip, Show HN, a paid Uneed slot and Product Hunt. Save Product Hunt for when you have users who can support you. Our [launch date planner](/tools/launch-date-planner) helps you pick the days."
          },
          {
            "title": "Every week: log live links",
            "text": "Keep a sheet with the date, the live URL and the link type. To check a link, right-click the \"Visit website\" button, pick Inspect and look for `nofollow` in the `rel` value."
          }
        ]
      },
      {
        "type": "p",
        "text": "For a fuller plan, see [where to launch your startup](/blog/where-to-launch-your-startup). If you're choosing between the big names, our pages on [Product Hunt alternatives](/alternatives/product-hunt) and [BetaList alternatives](/alternatives/betalist) compare them side by side."
      },
      {
        "type": "h2",
        "text": "Do it yourself or pay a submission service?"
      },
      {
        "type": "p",
        "text": "Doing it yourself costs $0 but takes time. Graham Mann, who wrote a well-known guide on this ([DEV Community](https://dev.to/grahamkmann/the-saas-directory-submission-guide-that-doesnt-charge-you-300-1b85)), timed about 20 minutes per directory without preparation and about 5 minutes with an asset doc. For 30 directories, that's 2.5 to 10 hours of forms. Our guide [are directory submissions worth it](/blog/are-directory-submissions-worth-it) compares 5 paid services on price and speed."
      },
      {
        "type": "h3",
        "text": "Doing it yourself"
      },
      {
        "type": "proscons",
        "pros": [
          "Costs $0, apart from any paid listings you choose",
          "You pick every site and write every listing",
          "You own every account from day one",
          "This page gives you a checked list to start from"
        ],
        "cons": [
          "About 2.5 to 10 hours of forms per 30 directories",
          "Dead sites, bot walls and hidden paywalls waste time",
          "Some sites want a business email or phone check",
          "Easy to stop halfway when the product needs you"
        ],
        "bestFor": "Makers with more time than money, or with fewer than 20 directories that fit their product."
      },
      {
        "type": "h3",
        "text": "Paying a service, including ours"
      },
      {
        "type": "p",
        "text": "IndieShip's [directory submission service](/directory-submission) does the forms by hand, strongest sites first. It costs $49 for 30+ directories (done within 7 working days), $99 for 50+ (10 working days) and $149 for 100+ (14 working days). You get a report with every live link."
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
        "type": "proscons",
        "pros": [
          "Saves the 2.5 to 10 hours of forms",
          "Submitted by hand, not by a bot",
          "A report with every live link, so you can check the work",
          "Full refund if we haven't started yet"
        ],
        "cons": [
          "Costs $49 to $149, while doing it yourself is free",
          "Takes 7 to 14 working days, and some directories review slowly after that",
          "Some directories use nofollow links, and we don't promise a DR number",
          "You may still need to click confirmation emails yourself"
        ],
        "bestFor": "Makers who would rather build than fill forms, and want 30 or more listings done this month."
      },
      {
        "type": "h2",
        "text": "FAQ"
      },
      {
        "type": "faq",
        "items": [
          {
            "q": "Do startup directories still help SEO in 2026?",
            "a": "Yes, a little, when you pick real sites. They help Google find a new site, add a few backlinks and give AI assistants more pages that describe your product. They won't rank you for hard keywords on their own, and hundreds of junk directories don't help."
          },
          {
            "q": "Are free startup directories safe?",
            "a": "Free directories that real people use are safe. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name \"low-quality directory or bookmark site links\" as link spam, so the risk is mass submission to junk sites. Skip sites that redirect somewhere strange, like AI Tool Hunt now does."
          },
          {
            "q": "How long until directory links show up?",
            "a": "Listings go live anywhere from instantly (Show HN) to 180 days later (Firsto's free queue). After that, backlink tools often take 1 to 4 weeks to notice a new link. Any effect on rankings comes slowly, over months."
          },
          {
            "q": "Should I list on G2 and Capterra or on indie directories?",
            "a": "Both, for different reasons. G2 and Capterra reach B2B buyers who read reviews, so they matter most once you have paying customers who can review you. Indie directories and launch sites bring early users, feedback and some dofollow links while you're still small."
          },
          {
            "q": "How many startup directories should I submit to?",
            "a": "For most products, 20 to 40 good ones is plenty. Mann's guide suggests 40 to 60. Add more only when a site fits your niche, not to reach a number."
          },
          {
            "q": "Where should I submit my startup first?",
            "a": "Start with the slow reviews (G2, AlternativeTo, SaaSHub) and the free queues you want to join. Then add quick directories, and plan one launch day a week. Keep Product Hunt for when you have users who can support you."
          },
          {
            "q": "Do I have to pay to get a dofollow link?",
            "a": "No. In our checks, LaunchIt, Fazier, Turbo0, Twelve Tools and Startup Buffer gave dofollow links on free listings, though most want a link back. IndieShip's free launch turns dofollow with our badge. Paid plans just make the link certain."
          }
        ]
      },
      {
        "type": "h2",
        "text": "Start your list today"
      },
      {
        "type": "p",
        "text": "Want to start free? Pick 20 sites from the table and [launch on IndieShip](/submit) as one of your launch days: free launches go live in 7 days, and adding our [badge](/badges) makes the link dofollow."
      },
      {
        "type": "p",
        "text": "Rather skip the forms? Our [directory submission service](/directory-submission) submits to 30+ directories by hand for $49, with a report of every live link."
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
            "href": "/blog/are-directory-submissions-worth-it",
            "label": "Are directory submissions worth it?",
            "text": "What directory links do, what DIY costs, and paid services compared."
          },
          {
            "href": "/blog/where-to-launch-your-startup",
            "label": "Where to launch your startup",
            "text": "The launch sites worth your time, and in what order."
          },
          {
            "href": "/alternatives/product-hunt",
            "label": "Product Hunt alternatives",
            "text": "15 places to launch, with prices and link types."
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
          }
        ]
      }
    ],
  },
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
            "Free (live in 7 days); Premium $9",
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
            "Free (long queue); $14.90",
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
        "text": "Want to start free? Use the 20-directory list above, and [launch on IndieShip](/submit) as one of your launch days: free launches go live in 7 days, and adding our [badge](/badges) makes the link dofollow."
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
            "7 days",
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
            "Premium $14.90",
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
          "**Free launch:** goes live 7 days after you submit. The link is nofollow unless our [launch badge](/badges) is on your site. With the badge, it becomes dofollow and you're approved instantly.",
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
          "Free launch is live in 7 days, one of the shorter free waits in the table",
          "$9 Premium is among the cheapest guaranteed dofollow options we found",
          "No top 3 or upvote rule for the dofollow link"
        ],
        "cons": [
          "Newer platform with a smaller audience: 104 launches in the last 30 days, per our home page",
          "Free launches are nofollow unless you add the badge",
          "DR 35+ is still modest next to the big launch sites"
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
          "**OpenHunts:** free queue about 60 weeks (badge skips it). Premium $14.90 guarantees dofollow.",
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
          "Cheap paid options ($12 to $39)"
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
        "text": "If you want a dofollow link this week, without a top 3 race or a 2-month queue, [launch on IndieShip](/submit). Free launches go live in 7 days (dofollow with our badge), and Premium is $9 for a permanent dofollow link and 7 days on the home page."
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
        text: "Free launches go live 7 days after you submit, and are approved instantly once our badge is on your site. Premium launches go live today or on any day you pick in the next 30, and are featured at the top for 7 days. Pick a day when you can be around to reply to comments.",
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
// Our own images (paths starting with "/") are served as they are
export const coverUrl = (src: string, width: number) =>
  src.startsWith("/") ? src : `${src}?auto=format&fit=crop&w=${width}&q=75`;

// Credit links back to Unsplash, as their guidelines ask
const utm = "utm_source=indieship&utm_medium=referral";
export const creditLinks = (handle: string) => ({
  author: `https://unsplash.com/@${handle}?${utm}`,
  unsplash: `https://unsplash.com/?${utm}`,
});
