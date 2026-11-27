import type { ToolEntry } from "./types";

// SaaS metrics and startup money calculators
export const calculators: ToolEntry[] = [
  {
    slug: "mrr-calculator",
    name: "MRR Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Work out monthly and annual recurring revenue from your monthly and yearly plans.",
    seoTitle: "Free MRR Calculator: MRR, ARR and ARPU",
    seoDescription:
      "Free MRR calculator for SaaS. Add your monthly and yearly plan customers to get MRR, ARR and average revenue per user, with the formulas explained.",
    intro:
      "Add your customers on monthly and yearly plans and see your MRR, ARR and revenue per customer instantly.",
    steps: [
      "Enter how many customers pay monthly and their average price.",
      "Add customers on yearly plans and the average yearly price.",
      "Read your MRR, ARR and ARPU on the right. They update as you type.",
    ],
    sections: [
      {
        h: "What is MRR?",
        p: [
          "Monthly recurring revenue (MRR) is the predictable revenue your subscriptions bring in every month. It's the number SaaS founders, buyers and investors look at first, because it shows the size and health of the business at a glance.",
          "The formula is simple: MRR = customers on monthly plans × average monthly price + yearly plan revenue ÷ 12. ARR (annual recurring revenue) is MRR × 12.",
        ],
      },
      {
        h: "What to leave out of MRR",
        list: [
          "One-time setup fees, consulting and custom work.",
          "Free trials and free plans, until they pay.",
          "Discounts beyond what customers actually pay: always use the real price.",
          "Refunded or failed payments.",
        ],
      },
      {
        h: "Grow your MRR",
        p: [
          "MRR grows from new customers, upgrades and lower churn. Track how many customers you lose with the [churn rate calculator](/tools/churn-rate-calculator), see where you could be in a year with the [SaaS growth calculator](/tools/saas-growth-calculator), and reach new customers by [launching on IndieShip](/submit).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate MRR?",
        a: "Multiply your monthly customers by their average monthly price, then add the monthly value of yearly plans (yearly price ÷ 12). The total is your MRR.",
      },
      {
        q: "What's the difference between MRR and ARR?",
        a: "MRR is recurring revenue per month. ARR is the same thing per year, so ARR = MRR × 12. Small SaaS companies usually talk in MRR; larger ones in ARR.",
      },
      {
        q: "Do yearly plans count in MRR?",
        a: "Yes, but spread out: a $120 yearly plan adds $10 to MRR each month, not $120 in the month it's paid.",
      },
      {
        q: "Is this MRR calculator free?",
        a: "Yes. It's free, needs no sign-up, and runs in your browser, so your numbers aren't sent anywhere.",
      },
    ],
    related: [
      "churn-rate-calculator",
      "saas-growth-calculator",
      "ltv-calculator",
      "startup-valuation-calculator",
      "runway-calculator",
    ],
  },
  {
    slug: "churn-rate-calculator",
    name: "Churn Rate Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Customer churn, revenue churn, retention and average customer lifetime in one place.",
    seoTitle: "Free Churn Rate Calculator for SaaS (customer and MRR)",
    seoDescription:
      "Calculate monthly customer churn, revenue churn, retention, yearly churn and average customer lifetime. Free SaaS churn rate calculator with benchmarks.",
    intro:
      "See what share of your customers and revenue you lose each month, what that means over a year, and how long a customer stays on average.",
    steps: [
      "Enter your paying customers at the start of the month.",
      "Enter how many cancelled during the month.",
      "Optionally add MRR at the start and MRR lost to cancellations and downgrades.",
      "Read your churn, retention and average lifetime.",
    ],
    sections: [
      {
        h: "How churn rate is calculated",
        p: [
          "Customer churn rate = customers who cancelled during the month ÷ customers at the start of the month × 100. Revenue churn uses MRR instead of customer counts, so losing a big customer counts for more.",
          "Monthly churn adds up fast: 5% a month means losing about 46% of customers over a year. That's why small improvements matter so much.",
        ],
      },
      {
        h: "How to reduce churn",
        list: [
          "Get new users to their first success quickly, ideally in the first session.",
          "Ask people why they cancel, and fix the top reason first.",
          "Offer yearly plans: they churn far less than monthly ones.",
          "Retry failed card payments and email customers before cards expire.",
        ],
      },
      {
        h: "Churn and lifetime value",
        p: [
          "Your average customer lifetime is 1 ÷ monthly churn. Plug your churn into the [LTV calculator](/tools/ltv-calculator) to see what a customer is worth, then compare it with your [customer acquisition cost](/tools/cac-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good churn rate for SaaS?",
        a: "For SaaS sold to small businesses, 3–7% monthly churn is common, and under 3% is strong. Products sold to larger companies often aim for under 1% a month.",
      },
      {
        q: "What's the difference between customer churn and revenue churn?",
        a: "Customer churn counts people who left. Revenue churn counts the MRR you lost, including downgrades. If big customers stay and small ones leave, revenue churn is lower than customer churn.",
      },
      {
        q: "Should I count free users who stop using the product?",
        a: "No. Churn rate normally counts paying customers only. Track free-user activity separately.",
      },
      {
        q: "How do I turn monthly churn into yearly churn?",
        a: "Yearly churn = 1 − (1 − monthly churn)¹². This calculator does it for you.",
      },
    ],
    related: [
      "ltv-calculator",
      "mrr-calculator",
      "nps-calculator",
      "saas-growth-calculator",
      "cac-calculator",
    ],
  },
  {
    slug: "ltv-calculator",
    name: "Customer Lifetime Value (LTV) Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "What a customer is worth over their lifetime, from revenue, margin and churn.",
    seoTitle: "Free LTV Calculator: Customer Lifetime Value for SaaS",
    seoDescription:
      "Calculate customer lifetime value (LTV/CLV) from average revenue per user, gross margin and churn. Free SaaS LTV calculator with formula and tips.",
    intro:
      "Find out how much gross profit an average customer brings over the whole time they stay with you.",
    steps: [
      "Enter your average revenue per customer per month (ARPU).",
      "Enter your gross margin, the share of revenue left after hosting and direct costs.",
      "Enter your monthly churn rate.",
      "Read your LTV and the average customer lifetime.",
    ],
    sections: [
      {
        h: "The LTV formula",
        p: [
          "LTV = ARPU × gross margin ÷ monthly churn rate. For example, $29 a month at 80% margin with 4% churn gives $29 × 0.8 ÷ 0.04 = $580.",
          "Using gross margin instead of revenue matters: it shows what a customer really leaves you after the cost of serving them.",
        ],
      },
      {
        h: "Why LTV matters",
        p: [
          "LTV tells you how much you can afford to spend to win a customer. Compare it with your [CAC](/tools/cac-calculator) using the [LTV:CAC ratio calculator](/tools/ltv-cac-ratio-calculator). A ratio of 3:1 or better is the usual goal.",
        ],
      },
      {
        h: "Ways to raise LTV",
        list: [
          "Lower churn with better onboarding.",
          "Add a higher plan for power users.",
          "Offer yearly billing with a small discount.",
          "Charge for usage that grows with the customer.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do you calculate customer lifetime value?",
        a: "Multiply average monthly revenue per customer by your gross margin, then divide by monthly churn. That gives the gross profit an average customer generates.",
      },
      {
        q: "What if my churn is very low?",
        a: "Very low churn makes LTV huge on paper. Many founders cap the lifetime at 3–5 years to stay realistic.",
      },
      {
        q: "What's a good LTV?",
        a: "It depends on your costs. What matters most is LTV compared with acquisition cost: aim for LTV at least three times CAC.",
      },
      {
        q: "Is LTV the same as CLV?",
        a: "Yes. LTV, CLV and CLTV all mean customer lifetime value.",
      },
    ],
    related: [
      "ltv-cac-ratio-calculator",
      "cac-calculator",
      "churn-rate-calculator",
      "mrr-calculator",
      "profit-margin-calculator",
    ],
  },
  {
    slug: "cac-calculator",
    name: "Customer Acquisition Cost (CAC) Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "What it costs to win one customer, and how many months until they pay it back.",
    seoTitle: "Free CAC Calculator: Customer Acquisition Cost and Payback",
    seoDescription:
      "Calculate customer acquisition cost (CAC) from marketing and sales spend, plus your CAC payback period. Free calculator for startups and SaaS.",
    intro:
      "Add up what you spent on marketing and sales, divide by the customers it brought in, and see how long each one takes to pay back.",
    steps: [
      "Enter your marketing spend for a period, like last month.",
      "Add sales costs for the same period: salaries, tools, commissions.",
      "Enter the new paying customers you won in that period.",
      "Add revenue per customer and margin to see the payback period.",
    ],
    sections: [
      {
        h: "How to calculate CAC",
        p: [
          "CAC = (marketing spend + sales spend) ÷ new customers, for the same period. Include ads, tools, freelancers and the share of salaries spent on getting customers.",
        ],
      },
      {
        h: "CAC payback period",
        p: [
          "Payback period = CAC ÷ (monthly revenue per customer × gross margin). It's how many months a customer needs to stay before they've paid back what it cost to win them. Under 12 months is a common target for SaaS.",
        ],
      },
      {
        h: "Lower your CAC",
        list: [
          "Free channels: [launch platforms](/blog/where-to-launch-your-startup), communities and content.",
          "SEO pages and [free tools](/tools) that keep bringing visitors for years.",
          "A clearer landing page that converts more of the visitors you already get (try the [conversion rate calculator](/tools/conversion-rate-calculator)).",
          "Referrals from happy customers.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should be included in CAC?",
        a: "Everything you spend to win customers: ads, marketing tools, content, freelancers, sales salaries and commissions. Use the same time period for costs and customers.",
      },
      {
        q: "What is a good CAC?",
        a: "A good CAC is one your customers pay back quickly: under 12 months for most SaaS, and at most a third of their lifetime value.",
      },
      {
        q: "Should I count organic customers?",
        a: "Blended CAC includes all new customers; paid CAC only counts customers from paid channels. Both are useful, so track them separately.",
      },
      {
        q: "How is CAC different from cost per acquisition (CPA)?",
        a: "CPA often means the cost of any conversion, like a sign-up. CAC means the cost of a paying customer.",
      },
    ],
    related: [
      "ltv-cac-ratio-calculator",
      "ltv-calculator",
      "ad-cost-calculator",
      "roi-calculator",
      "conversion-rate-calculator",
    ],
  },
  {
    slug: "ltv-cac-ratio-calculator",
    name: "LTV:CAC Ratio Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Check whether you earn enough from each customer to cover what it costs to win them.",
    seoTitle: "Free LTV to CAC Ratio Calculator (with 3:1 benchmark)",
    seoDescription:
      "Calculate your LTV:CAC ratio and see if your growth is healthy. Free calculator with the 3:1 SaaS benchmark and what to do if you're below it.",
    intro:
      "Divide lifetime value by acquisition cost to see if your growth makes money.",
    steps: [
      "Enter your customer lifetime value (LTV).",
      "Enter your customer acquisition cost (CAC).",
      "Read the ratio and what it means for your business.",
    ],
    sections: [
      {
        h: "What the ratio means",
        list: [
          "Below 1:1: you lose money on every new customer.",
          "1:1 to 3:1: profitable, but there's little room for mistakes.",
          "3:1 or more: healthy growth.",
          "Above 5:1: you could probably spend more to grow faster.",
        ],
      },
      {
        h: "Don't have the numbers yet?",
        p: [
          "Work out LTV with the [LTV calculator](/tools/ltv-calculator) and CAC with the [CAC calculator](/tools/cac-calculator). Both take about a minute.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good LTV:CAC ratio?",
        a: "3:1 is the common benchmark for SaaS: each customer brings three times what it cost to win them.",
      },
      {
        q: "Can the ratio be too high?",
        a: "Yes. A very high ratio can mean you're under-investing in growth and leaving customers to competitors.",
      },
      {
        q: "How do I improve my LTV:CAC ratio?",
        a: "Raise LTV (lower churn, higher prices, upgrades) or lower CAC (cheaper channels, better conversion). Lowering churn usually helps most.",
      },
      {
        q: "How often should I check it?",
        a: "Monthly or quarterly is enough for most startups. Look at the trend, not one month.",
      },
    ],
    related: [
      "ltv-calculator",
      "cac-calculator",
      "churn-rate-calculator",
      "roi-calculator",
    ],
  },
  {
    slug: "runway-calculator",
    name: "Startup Runway Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "How many months your cash lasts, including revenue growth, and when you break even.",
    seoTitle: "Free Startup Runway & Burn Rate Calculator",
    seoDescription:
      "Calculate your startup's burn rate and cash runway in months, including revenue growth. See when cash runs out or when you become profitable. Free.",
    intro:
      "Enter your cash, costs and revenue to see how many months you have left, or whether you'll reach profit first.",
    steps: [
      "Enter the cash you have in the bank.",
      "Enter your total monthly costs.",
      "Enter your monthly revenue and how fast it grows.",
      "Read your burn, runway and the month cash runs out.",
    ],
    sections: [
      {
        h: "Burn rate and runway",
        p: [
          "Net burn rate = monthly costs − monthly revenue. Runway = cash ÷ net burn. If revenue grows, your burn falls every month, so the real runway is longer than the simple version. This calculator models that growth month by month.",
        ],
      },
      {
        h: "How much runway is enough?",
        p: [
          "Most founders try to keep 12–18 months of runway. Fundraising often takes 3–6 months, so start well before you're down to six.",
        ],
      },
      {
        h: "Stretch your runway",
        list: [
          "Cut tools and subscriptions you don't use.",
          "Offer yearly plans to bring cash in earlier.",
          "Focus on the cheapest customer channels, like [launch platforms](/blog/where-to-launch-your-startup) and SEO.",
          "Check what each sale really leaves you with the [break-even calculator](/tools/break-even-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate runway?",
        a: "Divide your cash by your net monthly burn (costs minus revenue). With growing revenue, burn falls over time, which this calculator includes.",
      },
      {
        q: "What is a good runway for a startup?",
        a: "12–18 months is a common target, and at least 6 months before you need to raise money or cut costs.",
      },
      {
        q: "What's the difference between gross and net burn?",
        a: "Gross burn is everything you spend each month. Net burn subtracts your revenue. Runway uses net burn.",
      },
      {
        q: "Is my data saved?",
        a: "No. The calculator runs in your browser and nothing you type is sent to a server.",
      },
    ],
    related: [
      "break-even-calculator",
      "saas-growth-calculator",
      "mrr-calculator",
      "startup-valuation-calculator",
      "equity-dilution-calculator",
    ],
  },
  {
    slug: "break-even-calculator",
    name: "Break-Even Calculator",
    category: "calculators",
    icon: "calculator",
    summary: "How many sales a month you need to cover your costs.",
    seoTitle: "Free Break-Even Point Calculator for Startups",
    seoDescription:
      "Find your break-even point: the sales and revenue you need each month to cover fixed costs. Free break-even calculator with contribution margin.",
    intro:
      "Enter your fixed costs, price and cost per sale to see exactly how many sales you need each month to stop losing money.",
    steps: [
      "Enter your fixed monthly costs.",
      "Enter your price per sale or per subscription.",
      "Enter the variable cost of each sale.",
      "Read the sales and revenue you need to break even.",
    ],
    sections: [
      {
        h: "The break-even formula",
        p: [
          "Break-even sales = fixed costs ÷ (price − variable cost per sale). The part in brackets is your contribution margin: what each sale adds toward your fixed costs.",
        ],
      },
      {
        h: "Using it for pricing",
        p: [
          "Try different prices: a small price increase can cut the sales you need a lot. Pair it with the [profit margin calculator](/tools/profit-margin-calculator) and the [payment fee calculator](/tools/payment-fee-calculator) to get your real cost per sale.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are fixed costs?",
        a: "Costs that don't change with sales: salaries, rent, most software, insurance.",
      },
      {
        q: "What are variable costs for a SaaS?",
        a: "Payment fees, hosting that grows with usage, support time and any per-customer third-party costs.",
      },
      {
        q: "What if my price is lower than my variable cost?",
        a: "Then each sale loses money and you can never break even by selling more. Raise the price or lower the cost per sale.",
      },
      {
        q: "Does this work for one-time products?",
        a: "Yes. Use the price and costs per unit sold.",
      },
    ],
    related: [
      "profit-margin-calculator",
      "runway-calculator",
      "payment-fee-calculator",
      "discount-calculator",
    ],
  },
  {
    slug: "conversion-rate-calculator",
    name: "Conversion Rate Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Your conversion rate, and how many conversions you'd get at a target rate.",
    seoTitle: "Free Conversion Rate Calculator for Landing Pages",
    seoDescription:
      "Calculate your website or landing page conversion rate, and see how many more sign-ups or sales a better rate would bring. Free, instant.",
    intro:
      "Enter visitors and conversions to get your conversion rate, and see what reaching a target rate would mean.",
    steps: [
      "Enter the number of visitors for a period.",
      "Enter conversions: sign-ups, trials or sales.",
      "Set a target rate to see the gap.",
    ],
    sections: [
      {
        h: "How to calculate conversion rate",
        p: [
          "Conversion rate = conversions ÷ visitors × 100. Measure the same period for both, and decide what counts as a conversion before you start.",
        ],
      },
      {
        h: "Quick ways to convert more visitors",
        list: [
          "A headline that says what you do and for whom. Score yours with the [headline analyzer](/tools/headline-analyzer).",
          "One clear call to action. Get ideas from the [CTA generator](/tools/cta-generator).",
          "Social proof: reviews, logos, launch awards.",
          "Fewer form fields.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good conversion rate?",
        a: "For landing pages, 1–5% of visitors signing up is common. Pages for very specific audiences can do much better.",
      },
      {
        q: "Should I count unique visitors or visits?",
        a: "Unique visitors is usually clearer. Whichever you use, be consistent over time.",
      },
      {
        q: "How many visitors do I need before trusting the rate?",
        a: "A few hundred visitors and at least 20–30 conversions gives a rough picture. Small numbers swing a lot.",
      },
      { q: "Is this calculator free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "ad-cost-calculator",
      "roi-calculator",
      "cac-calculator",
      "headline-analyzer",
      "cta-generator",
    ],
  },
  {
    slug: "roi-calculator",
    name: "Marketing ROI Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Return on investment and profit for any campaign, ad or sponsorship.",
    seoTitle: "Free ROI Calculator for Marketing Campaigns",
    seoDescription:
      "Calculate return on investment (ROI), profit and return per dollar for ads, sponsorships and campaigns. Free marketing ROI calculator.",
    intro:
      "Enter what you spent and what it brought in to see your ROI, profit and return on every dollar.",
    steps: [
      "Enter what the campaign cost.",
      "Enter the revenue it brought in.",
      "Read ROI, profit and return per dollar.",
    ],
    sections: [
      {
        h: "The ROI formula",
        p: [
          "ROI = (revenue − cost) ÷ cost × 100. An ROI of 100% means you doubled your money.",
        ],
      },
      {
        h: "Count the full value of a customer",
        p: [
          "For subscriptions, one month of revenue undersells a campaign. Use lifetime value from the [LTV calculator](/tools/ltv-calculator) to see the real return. Comparing places to promote? Look at [IndieShip's advertising options](/pricing#ads) too.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good marketing ROI?",
        a: "Any positive ROI makes money, but most teams want at least 2–5× return to cover overheads and risk.",
      },
      {
        q: "What's the difference between ROI and ROAS?",
        a: "ROAS is revenue ÷ ad spend (like 3.4×). ROI subtracts the cost first and shows profit as a percentage.",
      },
      {
        q: "Should I include my time?",
        a: "If a campaign took a lot of your time, add a fair hourly cost so you compare campaigns honestly.",
      },
      {
        q: "Can ROI be negative?",
        a: "Yes: a negative ROI means the campaign cost more than it brought in.",
      },
    ],
    related: [
      "ad-cost-calculator",
      "cac-calculator",
      "conversion-rate-calculator",
      "ltv-calculator",
    ],
  },
  {
    slug: "startup-valuation-calculator",
    name: "SaaS Valuation Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "A quick revenue-multiple estimate of what your SaaS might be worth.",
    seoTitle: "Free SaaS Valuation Calculator (ARR multiple)",
    seoDescription:
      "Estimate your SaaS or startup valuation from ARR and growth rate using revenue multiples. Free calculator with a low and high range.",
    intro:
      "Enter your annual recurring revenue and growth to get a rough valuation range based on revenue multiples.",
    steps: [
      "Enter your ARR (MRR × 12).",
      "Pick your yearly growth rate.",
      "Read the estimate and its range.",
    ],
    sections: [
      {
        h: "How SaaS businesses are valued",
        p: [
          "Software businesses are usually valued as a multiple of revenue. Faster growth, low churn and high margins earn higher multiples. Small bootstrapped SaaS businesses that sell on marketplaces often go for roughly 3–5× ARR, or a multiple of yearly profit.",
          "This is a rough estimate, not an offer. Real deals depend on churn, how much the business depends on the founder, the market and the buyer.",
        ],
      },
      {
        h: "Raise your valuation",
        list: [
          "Lower churn (see the [churn rate calculator](/tools/churn-rate-calculator)).",
          "Grow MRR steadily: buyers love predictable growth.",
          "Document how everything runs, so it doesn't depend on you.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I find my ARR?",
        a: "Multiply your MRR by 12. The [MRR calculator](/tools/mrr-calculator) works it out from your plans.",
      },
      {
        q: "Why do growth rates change the multiple so much?",
        a: "Buyers pay for future revenue. A business doubling every year will be worth much more next year, so it earns a higher multiple today.",
      },
      {
        q: "Is profit or revenue used?",
        a: "Venture-backed startups are usually valued on revenue; small profitable businesses are often valued on yearly profit instead.",
      },
      {
        q: "Is this a real valuation?",
        a: "No. It's a quick estimate to give you a ballpark. Talk to brokers or investors for a real valuation.",
      },
    ],
    related: [
      "mrr-calculator",
      "equity-dilution-calculator",
      "saas-growth-calculator",
      "runway-calculator",
    ],
  },
  {
    slug: "equity-dilution-calculator",
    name: "Equity Dilution Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "See how much of your company you keep after raising money and adding an option pool.",
    seoTitle: "Free Startup Equity Dilution Calculator",
    seoDescription:
      "See how a funding round dilutes founders: post-money valuation, investor share and the ownership you keep after an option pool. Free calculator.",
    intro:
      "Enter your ownership, valuation and raise to see what investors get and what you keep.",
    steps: [
      "Enter the share of the company you own today.",
      "Enter the pre-money valuation.",
      "Enter how much you're raising.",
      "Add a new option pool if the round creates one.",
    ],
    sections: [
      {
        h: "How dilution works",
        p: [
          "Post-money valuation = pre-money valuation + amount raised. Investors own amount raised ÷ post-money. Everyone else's share shrinks by that much, and again by any new option pool created in the round.",
        ],
      },
      {
        h: "Before you raise",
        p: [
          "Check how long your money lasts with the [runway calculator](/tools/runway-calculator) and get a rough valuation with the [SaaS valuation calculator](/tools/startup-valuation-calculator). Many indie makers grow without raising at all.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is pre-money and post-money valuation?",
        a: "Pre-money is what the company is worth before new money comes in. Post-money is pre-money plus the money raised.",
      },
      {
        q: "How much equity do founders usually give up in a seed round?",
        a: "Commonly 10–25% per round, though it varies a lot.",
      },
      {
        q: "What is an option pool?",
        a: "Shares set aside for future employees. If it's created in the round, it usually dilutes the founders, not the new investors.",
      },
      {
        q: "Does this cover SAFEs and convertible notes?",
        a: "Not exactly. Those convert later with their own terms. Use this for a priced round, or as a rough guide.",
      },
    ],
    related: [
      "startup-valuation-calculator",
      "runway-calculator",
      "mrr-calculator",
    ],
  },
  {
    slug: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "calculators",
    icon: "calculator",
    summary: "Profit, margin and markup from revenue and cost.",
    seoTitle: "Free Profit Margin & Markup Calculator",
    seoDescription:
      "Calculate profit, profit margin and markup from your price and cost. Free calculator that explains the difference between margin and markup.",
    intro:
      "Enter your revenue (or price) and cost to get your profit, margin and markup.",
    steps: [
      "Enter your revenue or selling price.",
      "Enter your cost.",
      "Read profit, margin and markup.",
    ],
    sections: [
      {
        h: "Margin vs markup",
        p: [
          "Margin = profit ÷ revenue. Markup = profit ÷ cost. They describe the same profit differently: selling at $100 something that cost $50 is a 50% margin but a 100% markup.",
        ],
      },
      {
        h: "Typical SaaS margins",
        p: [
          "Software usually has high gross margins, often 70–90%, because serving one more customer costs little. Use your margin in the [LTV calculator](/tools/ltv-calculator) and the [CAC calculator](/tools/cac-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate profit margin?",
        a: "Subtract cost from revenue to get profit, then divide profit by revenue and multiply by 100.",
      },
      {
        q: "What's the difference between gross and net margin?",
        a: "Gross margin only subtracts the direct cost of what you sell. Net margin subtracts every cost, including salaries and marketing.",
      },
      {
        q: "How do I set a price for a target margin?",
        a: "Price = cost ÷ (1 − target margin). For a 60% margin on a $20 cost: $20 ÷ 0.4 = $50.",
      },
      { q: "Is this free to use?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "break-even-calculator",
      "payment-fee-calculator",
      "discount-calculator",
      "ltv-calculator",
    ],
  },
  {
    slug: "payment-fee-calculator",
    name: "Payment Processing Fee Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "What card fees cost you, and what to charge to receive an exact amount.",
    seoTitle: "Free Payment Processing Fee Calculator",
    seoDescription:
      "Calculate card payment fees (percentage plus fixed fee), what you receive, and what to charge to get an exact amount. Works with any provider's rates.",
    intro:
      "Enter an amount and your provider's fees to see what you keep, and what to charge to receive a set amount.",
    steps: [
      "Enter the amount you charge.",
      "Enter your provider's percentage fee.",
      "Enter the fixed fee per payment.",
      "Read the fee, what you receive and what to charge.",
    ],
    sections: [
      {
        h: "How card fees work",
        p: [
          "Most payment providers charge a percentage of each payment plus a small fixed fee. With 2.9% + $0.30, a $49 payment costs $1.72 in fees. Small payments feel the fixed fee most: on $5, it's over 8%.",
          "To receive an exact amount, charge (amount + fixed fee) ÷ (1 − percentage).",
        ],
      },
      {
        h: "Keep fees in your numbers",
        p: [
          "Fees are a variable cost: include them in the [break-even calculator](/tools/break-even-calculator) and your [profit margin](/tools/profit-margin-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is the fee higher on small payments?",
        a: "The fixed part of the fee is the same on every payment, so it's a bigger share of a small one.",
      },
      {
        q: "Are there extra fees for international cards?",
        a: "Often, yes: many providers add a percentage for international cards and currency conversion. Check your provider's pricing page.",
      },
      {
        q: "Can I pass fees on to customers?",
        a: "In some countries and card networks surcharging is restricted. Many businesses build fees into their price instead.",
      },
      {
        q: "Is this tied to a specific provider?",
        a: "No. Enter any provider's percentage and fixed fee.",
      },
    ],
    related: [
      "profit-margin-calculator",
      "break-even-calculator",
      "discount-calculator",
      "mrr-calculator",
    ],
  },
  {
    slug: "ad-cost-calculator",
    name: "CPM, CPC & CTR Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "CPM, CPC, CTR, cost per conversion and conversion rate for any ad campaign.",
    seoTitle: "Free CPM, CPC & CTR Calculator for Ads",
    seoDescription:
      "Calculate CPM, CPC, CTR, cost per conversion and conversion rate from ad spend, impressions, clicks and conversions. Free ad metrics calculator.",
    intro:
      "Enter your spend, impressions, clicks and conversions to get every key ad metric at once.",
    steps: [
      "Enter what you spent.",
      "Enter impressions and clicks from your ad dashboard.",
      "Enter conversions to see cost per conversion.",
    ],
    sections: [
      {
        h: "The formulas",
        list: [
          "CPM (cost per 1,000 impressions) = spend ÷ impressions × 1,000",
          "CPC (cost per click) = spend ÷ clicks",
          "CTR (click-through rate) = clicks ÷ impressions × 100",
          "Cost per conversion = spend ÷ conversions",
        ],
      },
      {
        h: "Compare channels fairly",
        p: [
          "Cost per conversion is the number that matters most. Compare it with what a customer is worth using the [LTV calculator](/tools/ltv-calculator), and check overall return with the [ROI calculator](/tools/roi-calculator). Looking for a niche audience of makers? See [advertising on IndieShip](/pricing#ads).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good CTR?",
        a: "It varies a lot by platform and format. Search ads often get 2–5%; display and social ads often under 1%.",
      },
      {
        q: "What's the difference between CPM and CPC?",
        a: "CPM is what you pay for 1,000 views; CPC is what you pay for each click. Sponsorships are usually priced by time or CPM.",
      },
      {
        q: "Which metric should I optimize?",
        a: "Cost per conversion, or better, cost per paying customer. Cheap clicks that never convert don't help.",
      },
      {
        q: "Is my data stored?",
        a: "No. Everything is calculated in your browser.",
      },
    ],
    related: [
      "roi-calculator",
      "conversion-rate-calculator",
      "cac-calculator",
      "utm-builder",
    ],
  },
  {
    slug: "nps-calculator",
    name: "NPS Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "Net Promoter Score from your survey answers, with promoters and detractors.",
    seoTitle: "Free NPS Calculator: Net Promoter Score",
    seoDescription:
      "Calculate your Net Promoter Score from promoters, passives and detractors. Free NPS calculator with what scores mean and how to improve.",
    intro:
      "Enter how many people scored you 9–10, 7–8 and 0–6 to get your Net Promoter Score.",
    steps: [
      "Count answers of 9 or 10 (promoters).",
      "Count answers of 7 or 8 (passives).",
      "Count answers of 0 to 6 (detractors).",
      "Read your NPS from −100 to 100.",
    ],
    sections: [
      {
        h: "How NPS works",
        p: [
          'NPS asks one question: "How likely are you to recommend us to a friend, from 0 to 10?" NPS = % promoters − % detractors. Passives count in the total but not in the score.',
        ],
      },
      {
        h: "Turn the score into action",
        list: [
          "Ask detractors what went wrong, and fix the most common answer.",
          "Ask promoters for a review or testimonial. The [testimonial request generator](/tools/testimonial-request-generator) writes the email.",
          "Track NPS over time rather than chasing one number.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good NPS?",
        a: "Above 0 means more promoters than detractors. Above 30 is good, and above 50 is excellent for most software.",
      },
      {
        q: "How many answers do I need?",
        a: "At least 30–50 answers for a stable score. With fewer, one person can move it a lot.",
      },
      {
        q: "Can NPS be negative?",
        a: "Yes. If you have more detractors than promoters, the score is below zero.",
      },
      {
        q: "When should I ask the NPS question?",
        a: "After people have used the product for a while, like 30 days after sign-up, and then every few months.",
      },
    ],
    related: [
      "churn-rate-calculator",
      "testimonial-request-generator",
      "ltv-calculator",
    ],
  },
  {
    slug: "freelance-rate-calculator",
    name: "Freelance Hourly Rate Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "The hourly and day rate you need to hit your income goal after tax and costs.",
    seoTitle: "Free Freelance Hourly Rate Calculator",
    seoDescription:
      "Work out your freelance hourly and day rate from your income goal, business costs, taxes, billable hours and time off. Free freelance rate calculator.",
    intro:
      "Start from the income you want, add costs and taxes, and see the hourly rate that gets you there.",
    steps: [
      "Enter the yearly take-home you want.",
      "Add yearly business costs and your tax rate.",
      "Enter billable hours per week and weeks off.",
      "Read your hourly and day rate.",
    ],
    sections: [
      {
        h: "Why freelance rates look high",
        p: [
          "You only bill part of your working time. Sales, admin, learning and holidays don't pay, and you cover your own taxes, equipment and insurance. That's why a freelance rate is often two to three times an employee's hourly wage.",
        ],
      },
      {
        h: "Building a product on the side?",
        p: [
          "Many freelancers turn a repeated client job into a product. When yours is ready, [launch it on IndieShip](/submit), and track it with the [MRR calculator](/tools/mrr-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How many billable hours should I plan for?",
        a: "20–30 hours a week is realistic for most freelancers. The rest goes to finding clients and running the business.",
      },
      {
        q: "Should I charge hourly or per project?",
        a: "Per project or per week often earns more once you know your rate, because you're paid for the result, not the hours.",
      },
      {
        q: "What tax rate should I use?",
        a: "Use your expected overall rate on self-employed income where you live. An accountant can give you a better number.",
      },
      { q: "Is this calculator free?", a: "Yes, free with no sign-up." },
    ],
    related: [
      "profit-margin-calculator",
      "break-even-calculator",
      "runway-calculator",
    ],
  },
  {
    slug: "discount-calculator",
    name: "Discount & Coupon Calculator",
    category: "calculators",
    icon: "calculator",
    summary:
      "New price and total savings for a percentage-off deal or launch coupon.",
    seoTitle: "Free Discount Calculator for Coupons and Launch Deals",
    seoDescription:
      "Calculate the sale price and savings for any percent-off discount or coupon, including multi-month deals. Free discount calculator for launches.",
    intro:
      "Enter a price and a discount to see the new price and how much customers save, per month and in total.",
    steps: [
      "Enter the original price.",
      "Enter the discount percentage.",
      "Enter how many months the deal lasts.",
    ],
    sections: [
      {
        h: "Using discounts for a launch",
        p: [
          "A time-limited launch discount gives people a reason to try your product today. Keep it simple, like 30% off for the first three months, and say clearly when it ends.",
          "On IndieShip you can add a coupon to your launch so it shows on your product card and on the [deals page](/deals).",
        ],
      },
      {
        h: "Check the numbers",
        p: [
          "Make sure a discounted sale still makes money with the [profit margin calculator](/tools/profit-margin-calculator) and the [break-even calculator](/tools/break-even-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate a percentage discount?",
        a: "New price = original price × (1 − discount ÷ 100). 30% off $29 is $29 × 0.7 = $20.30.",
      },
      {
        q: "What discount works best for a launch?",
        a: "20–50% off for a limited time is common. A clear deadline matters more than the exact number.",
      },
      {
        q: "Should I discount the first month or several?",
        a: "Several months gives people time to build a habit with your product, which can lower churn after the deal ends.",
      },
      {
        q: "Can I list my deal on IndieShip?",
        a: "Yes. Add a coupon code when you submit your launch, and it appears on your launch and on the deals page.",
      },
    ],
    related: [
      "profit-margin-calculator",
      "payment-fee-calculator",
      "break-even-calculator",
      "launch-email-generator",
    ],
  },
  {
    slug: "saas-growth-calculator",
    name: "SaaS Growth Calculator",
    category: "calculators",
    icon: "calculator",
    summary: "Project your MRR month by month from growth and churn.",
    seoTitle: "Free SaaS Growth Calculator: MRR Projection",
    seoDescription:
      "Project your SaaS MRR and ARR month by month from your growth rate and churn. Free MRR growth calculator with a monthly table.",
    intro:
      "Enter your starting MRR, growth and churn to see where your revenue could be in the coming months.",
    steps: [
      "Enter your MRR today.",
      "Enter how fast new MRR grows each month.",
      "Enter your monthly revenue churn.",
      "Pick how many months to project.",
    ],
    sections: [
      {
        h: "How the projection works",
        p: [
          "Each month MRR changes by (growth − churn). With 10% growth and 3% churn, MRR grows 7% a month, which roughly doubles it in about 10 months. Real growth is lumpier, so use this to set goals, not to promise numbers.",
        ],
      },
      {
        h: "Where growth comes from",
        list: [
          "Launches and communities: start with [where to launch your startup](/blog/where-to-launch-your-startup).",
          "SEO pages and free tools that bring visitors every day.",
          "Upgrades and price increases for existing customers.",
          "Lower churn: see the [churn rate calculator](/tools/churn-rate-calculator).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good monthly growth rate?",
        a: "Early SaaS products often aim for 10–20% month-over-month growth. It naturally slows as revenue gets bigger.",
      },
      {
        q: "Why include churn?",
        a: "Churn eats growth every month. A product growing 8% with 8% churn stands still.",
      },
      {
        q: "How far ahead should I project?",
        a: "12 months is useful for planning; beyond that, small changes in the rates make big differences.",
      },
      { q: "Is this free?", a: "Yes. It's free and runs in your browser." },
    ],
    related: [
      "mrr-calculator",
      "churn-rate-calculator",
      "runway-calculator",
      "startup-valuation-calculator",
    ],
  },
];
