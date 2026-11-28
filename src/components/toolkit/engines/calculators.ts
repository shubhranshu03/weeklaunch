import { int, money, num, pct, type Registry } from "../types";

// SaaS metrics and startup money calculators. Standard formulas, explained on
// each tool's page.
export const engines: Registry = {
  "mrr-calculator": {
    fields: [
      {
        id: "monthly",
        label: "Customers on monthly plans",
        type: "number",
        value: "120",
      },
      {
        id: "monthlyPrice",
        label: "Average monthly price",
        type: "number",
        value: "19",
        prefix: "$",
      },
      {
        id: "annual",
        label: "Customers on yearly plans",
        type: "number",
        value: "30",
      },
      {
        id: "annualPrice",
        label: "Average yearly price",
        type: "number",
        value: "190",
        prefix: "$",
      },
    ],
    run: (v) => {
      const mrr =
        num(v.monthly) * num(v.monthlyPrice) +
        (num(v.annual) * num(v.annualPrice)) / 12;
      const customers = num(v.monthly) + num(v.annual);
      return {
        stats: [
          {
            label: "MRR",
            value: money(mrr),
            hint: "Monthly recurring revenue",
          },
          { label: "ARR", value: money(mrr * 12), hint: "MRR × 12" },
          {
            label: "ARPU",
            value: money(customers ? mrr / customers : 0),
            hint: "Per customer, per month",
          },
        ],
        notes: [
          "Yearly plans count as 1/12 of their price each month, not the full amount in the month they pay.",
          "Leave out one-time fees, setup charges and refunds: MRR only counts revenue that repeats.",
        ],
      };
    },
  },

  "churn-rate-calculator": {
    fields: [
      {
        id: "start",
        label: "Customers at the start of the month",
        type: "number",
        value: "400",
      },
      {
        id: "lost",
        label: "Customers who cancelled",
        type: "number",
        value: "18",
      },
      {
        id: "mrrStart",
        label: "MRR at the start (optional)",
        type: "number",
        value: "8000",
        prefix: "$",
      },
      {
        id: "mrrLost",
        label: "MRR lost to cancels and downgrades",
        type: "number",
        value: "310",
        prefix: "$",
      },
    ],
    run: (v) => {
      const start = num(v.start);
      if (!start)
        return { error: "Enter how many customers you had at the start." };
      const c = num(v.lost) / start;
      const r = num(v.mrrStart) ? num(v.mrrLost) / num(v.mrrStart) : null;
      return {
        stats: [
          {
            label: "Customer churn",
            value: pct(c * 100, 2),
            tone: c <= 0.03 ? "good" : c <= 0.07 ? "ok" : "bad",
          },
          ...(r != null
            ? [{ label: "Revenue churn", value: pct(r * 100, 2) }]
            : []),
          { label: "Retention", value: pct((1 - c) * 100, 2) },
          {
            label: "Yearly churn",
            value: pct((1 - (1 - c) ** 12) * 100),
            hint: "If this month repeats",
          },
          {
            label: "Average customer lifetime",
            value: c ? `${(1 / c).toFixed(1)} months` : "No churn",
          },
        ],
        notes: [
          "Many small-business SaaS products see 3–7% monthly churn; below 3% is strong.",
          "Count only paying customers who cancelled, not failed trials.",
        ],
      };
    },
  },

  "ltv-calculator": {
    fields: [
      {
        id: "arpu",
        label: "Average revenue per customer, per month",
        type: "number",
        value: "29",
        prefix: "$",
      },
      {
        id: "margin",
        label: "Gross margin",
        type: "number",
        value: "80",
        suffix: "%",
      },
      {
        id: "churn",
        label: "Monthly churn rate",
        type: "number",
        value: "4",
        suffix: "%",
      },
    ],
    run: (v) => {
      const churn = num(v.churn) / 100;
      if (!churn) return { error: "Enter a churn rate above 0%." };
      const life = 1 / churn;
      const ltv = (num(v.arpu) * (num(v.margin) / 100)) / churn;
      return {
        stats: [
          {
            label: "Customer lifetime value",
            value: money(ltv),
            hint: "Gross profit per customer",
          },
          {
            label: "Revenue per customer",
            value: money(num(v.arpu) * life),
            hint: "Before costs",
          },
          { label: "Average lifetime", value: `${life.toFixed(1)} months` },
        ],
        notes: [
          "LTV = ARPU × gross margin ÷ monthly churn.",
          "Compare it with what it costs to win a customer: an LTV at least 3× your CAC is a common target.",
        ],
      };
    },
  },

  "cac-calculator": {
    fields: [
      {
        id: "marketing",
        label: "Marketing spend",
        type: "number",
        value: "3000",
        prefix: "$",
      },
      {
        id: "sales",
        label: "Sales spend (salaries, tools)",
        type: "number",
        value: "1500",
        prefix: "$",
      },
      {
        id: "customers",
        label: "New customers won",
        type: "number",
        value: "60",
      },
      {
        id: "arpu",
        label: "Revenue per customer, per month (optional)",
        type: "number",
        value: "29",
        prefix: "$",
      },
      {
        id: "margin",
        label: "Gross margin",
        type: "number",
        value: "80",
        suffix: "%",
      },
    ],
    run: (v) => {
      const n = num(v.customers);
      if (!n) return { error: "Enter how many new customers you won." };
      const cac = (num(v.marketing) + num(v.sales)) / n;
      const monthly = num(v.arpu) * (num(v.margin) / 100);
      return {
        stats: [
          { label: "CAC", value: money(cac), hint: "Cost to win one customer" },
          ...(monthly
            ? [
                {
                  label: "Payback period",
                  value: `${(cac / monthly).toFixed(1)} months`,
                  tone: (cac / monthly <= 12
                    ? "good"
                    : cac / monthly <= 18
                      ? "ok"
                      : "bad") as "good" | "ok" | "bad",
                },
              ]
            : []),
        ],
        notes: [
          "CAC = (marketing + sales spend) ÷ new customers, for the same period.",
          "A payback period under 12 months is a common goal for SaaS.",
        ],
      };
    },
  },

  "ltv-cac-ratio-calculator": {
    fields: [
      {
        id: "ltv",
        label: "Customer lifetime value (LTV)",
        type: "number",
        value: "580",
        prefix: "$",
      },
      {
        id: "cac",
        label: "Customer acquisition cost (CAC)",
        type: "number",
        value: "75",
        prefix: "$",
      },
    ],
    run: (v) => {
      const cac = num(v.cac);
      if (!cac) return { error: "Enter a CAC above $0." };
      const r = num(v.ltv) / cac;
      return {
        stats: [
          {
            label: "LTV:CAC ratio",
            value: `${r.toFixed(1)} : 1`,
            tone: r >= 3 ? "good" : r >= 1 ? "ok" : "bad",
            hint:
              r >= 5
                ? "Strong; you may be able to spend more on growth"
                : r >= 3
                  ? "Healthy"
                  : r >= 1
                    ? "Profitable but thin"
                    : "Losing money on each customer",
          },
          { label: "Profit per customer", value: money(num(v.ltv) - cac) },
        ],
        notes: [
          "3:1 is the usual benchmark. Work out LTV with the LTV calculator and CAC with the CAC calculator.",
        ],
      };
    },
  },

  "runway-calculator": {
    fields: [
      {
        id: "cash",
        label: "Cash in the bank",
        type: "number",
        value: "60000",
        prefix: "$",
      },
      {
        id: "costs",
        label: "Monthly costs",
        type: "number",
        value: "9000",
        prefix: "$",
      },
      {
        id: "revenue",
        label: "Monthly revenue",
        type: "number",
        value: "3000",
        prefix: "$",
      },
      {
        id: "growth",
        label: "Monthly revenue growth",
        type: "number",
        negative: true,
        value: "5",
        suffix: "%",
      },
    ],
    run: (v) => {
      let cash = num(v.cash);
      let rev = num(v.revenue);
      const costs = num(v.costs);
      const g = num(v.growth) / 100;
      const burn = costs - rev;
      let months = 0;
      const already = rev >= costs;
      while (!already && cash > 0 && months < 120) {
        cash -= costs - rev;
        rev *= 1 + g;
        months++;
        if (rev >= costs) break;
      }
      const profitable = already || rev >= costs;
      const end = new Date();
      end.setMonth(end.getMonth() + months);
      return {
        stats: [
          {
            label: "Net burn now",
            value: money(Math.max(0, burn), 0),
            hint: "Costs minus revenue, per month",
          },
          {
            label: already ? "Status" : profitable ? "Profitable in" : "Runway",
            value: already
              ? "Already profitable"
              : months >= 120
                ? "10+ years"
                : `${months} month${months === 1 ? "" : "s"}`,
            tone: profitable
              ? "good"
              : months >= 18
                ? "good"
                : months >= 9
                  ? "ok"
                  : "bad",
            hint: already
              ? "Revenue already covers your costs"
              : profitable
                ? "Revenue covers costs before cash runs out"
                : `Cash runs out around ${end.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
          },
          {
            label: "Runway with no growth",
            value:
              burn > 0
                ? `${(num(v.cash) / burn).toFixed(1)} months`
                : "Not burning cash",
          },
        ],
        notes: [
          "Start raising money or cutting costs with at least 6 months of runway left.",
        ],
      };
    },
  },

  "break-even-calculator": {
    fields: [
      {
        id: "fixed",
        label: "Fixed costs per month",
        type: "number",
        value: "4000",
        prefix: "$",
        hint: "Rent, salaries, tools",
      },
      {
        id: "price",
        label: "Price per sale",
        type: "number",
        value: "49",
        prefix: "$",
      },
      {
        id: "variable",
        label: "Variable cost per sale",
        type: "number",
        value: "6",
        prefix: "$",
        hint: "Payment fees, hosting, support",
      },
    ],
    run: (v) => {
      const unit = num(v.price) - num(v.variable);
      if (unit <= 0)
        return { error: "The price must be higher than the cost per sale." };
      const units = Math.ceil(num(v.fixed) / unit);
      return {
        stats: [
          {
            label: "Sales to break even",
            value: int(units),
            hint: "Per month",
          },
          {
            label: "Revenue to break even",
            value: money(units * num(v.price), 0),
          },
          {
            label: "Profit per sale",
            value: money(unit),
            hint: "Contribution margin",
          },
        ],
        notes: [
          "Break-even sales = fixed costs ÷ (price − variable cost per sale).",
        ],
      };
    },
  },

  "conversion-rate-calculator": {
    fields: [
      { id: "visitors", label: "Visitors", type: "number", value: "5000" },
      {
        id: "conversions",
        label: "Conversions (sign-ups, sales)",
        type: "number",
        value: "110",
      },
      {
        id: "target",
        label: "Target conversion rate",
        type: "number",
        value: "3",
        suffix: "%",
      },
    ],
    run: (v) => {
      const visitors = num(v.visitors);
      if (!visitors) return { error: "Enter your number of visitors." };
      const rate = (num(v.conversions) / visitors) * 100;
      const need = Math.ceil((visitors * num(v.target)) / 100);
      return {
        stats: [
          {
            label: "Conversion rate",
            value: pct(rate, 2),
            tone: rate >= 3 ? "good" : rate >= 1 ? "ok" : "bad",
          },
          {
            label: `At ${pct(num(v.target))}`,
            value: `${int(need)} conversions`,
            hint: `${int(Math.max(0, need - num(v.conversions)))} more than now`,
          },
          {
            label: "Visitors per conversion",
            value: num(v.conversions)
              ? int(visitors / num(v.conversions))
              : "—",
          },
        ],
        notes: [
          "Landing pages commonly convert 1–5% of visitors to sign-ups; a clear headline and one call to action help most.",
        ],
      };
    },
  },

  "roi-calculator": {
    fields: [
      {
        id: "cost",
        label: "What you spent",
        type: "number",
        value: "1200",
        prefix: "$",
      },
      {
        id: "revenue",
        label: "Revenue it brought in",
        type: "number",
        value: "3400",
        prefix: "$",
      },
    ],
    run: (v) => {
      const cost = num(v.cost);
      if (!cost) return { error: "Enter what you spent." };
      const profit = num(v.revenue) - cost;
      return {
        stats: [
          {
            label: "ROI",
            value: pct((profit / cost) * 100),
            tone: profit > 0 ? "good" : "bad",
          },
          { label: "Profit", value: money(profit, 0) },
          {
            label: "Return per $1",
            value: money(num(v.revenue) / cost),
            hint: "Also called ROAS for ads",
          },
        ],
        notes: [
          "ROI = (revenue − cost) ÷ cost × 100. For subscriptions, count the revenue a customer brings over their lifetime, not just the first month.",
        ],
      };
    },
  },

  "startup-valuation-calculator": {
    fields: [
      {
        id: "arr",
        label: "Annual recurring revenue (ARR)",
        type: "number",
        value: "240000",
        prefix: "$",
      },
      {
        id: "growth",
        label: "Yearly growth",
        type: "select",
        value: "6",
        options: [
          ["3", "Under 20% a year"],
          ["4.5", "20–50% a year"],
          ["6", "50–100% a year"],
          ["9", "100–200% a year"],
          ["12", "Over 200% a year"],
        ],
      },
    ],
    run: (v) => {
      const m = num(v.growth);
      const arr = num(v.arr);
      return {
        stats: [
          {
            label: "Estimated valuation",
            value: money(arr * m, 0),
            hint: `${m}× ARR`,
          },
          { label: "Lower end", value: money(arr * m * 0.7, 0) },
          { label: "Higher end", value: money(arr * m * 1.3, 0) },
        ],
        notes: [
          "A rough revenue-multiple estimate. Real offers depend on churn, margins, market and who is buying.",
          "Small bootstrapped SaaS businesses often sell for 3–5× ARR.",
        ],
      };
    },
  },

  "equity-dilution-calculator": {
    fields: [
      {
        id: "own",
        label: "Your ownership now",
        type: "number",
        value: "100",
        suffix: "%",
      },
      {
        id: "pre",
        label: "Pre-money valuation",
        type: "number",
        value: "2000000",
        prefix: "$",
      },
      {
        id: "raise",
        label: "Amount you raise",
        type: "number",
        value: "500000",
        prefix: "$",
      },
      {
        id: "pool",
        label: "New option pool",
        type: "number",
        value: "10",
        suffix: "%",
      },
    ],
    run: (v) => {
      const post = num(v.pre) + num(v.raise);
      if (!post) return { error: "Enter a valuation." };
      const investor = num(v.raise) / post;
      if (num(v.pool) >= 100 || num(v.own) > 100)
        return { error: "Ownership and option pool must be under 100%." };
      const pool = num(v.pool) / 100;
      const you = (num(v.own) / 100) * (1 - investor) * (1 - pool);
      return {
        stats: [
          { label: "Post-money valuation", value: money(post, 0) },
          { label: "Investors get", value: pct(investor * 100, 2) },
          {
            label: "You keep",
            value: pct(you * 100, 2),
            hint: `Worth ${money(you * post, 0)} on paper`,
          },
        ],
        notes: [
          "Investors' share = amount raised ÷ post-money valuation. An option pool created in the round dilutes the founders further.",
        ],
      };
    },
  },

  "profit-margin-calculator": {
    fields: [
      {
        id: "revenue",
        label: "Revenue (or price)",
        type: "number",
        value: "100",
        prefix: "$",
      },
      { id: "cost", label: "Cost", type: "number", value: "35", prefix: "$" },
    ],
    run: (v) => {
      const rev = num(v.revenue);
      const cost = num(v.cost);
      if (!rev) return { error: "Enter your revenue or price." };
      return {
        stats: [
          { label: "Profit", value: money(rev - cost) },
          {
            label: "Profit margin",
            value: pct(((rev - cost) / rev) * 100),
            hint: "Profit ÷ revenue",
          },
          {
            label: "Markup",
            value: cost ? pct(((rev - cost) / cost) * 100) : "—",
            hint: "Profit ÷ cost",
          },
        ],
        notes: [
          "Margin and markup are different: a 50% markup is only a 33% margin.",
        ],
      };
    },
  },

  "payment-fee-calculator": {
    fields: [
      {
        id: "amount",
        label: "Amount charged",
        type: "number",
        value: "49",
        prefix: "$",
      },
      {
        id: "percent",
        label: "Percentage fee",
        type: "number",
        value: "2.9",
        suffix: "%",
      },
      {
        id: "fixed",
        label: "Fixed fee per payment",
        type: "number",
        value: "0.30",
        prefix: "$",
      },
    ],
    run: (v) => {
      const a = num(v.amount);
      const p = num(v.percent) / 100;
      const f = num(v.fixed);
      const fee = a * p + f;
      const gross = p < 1 ? (a + f) / (1 - p) : 0;
      return {
        stats: [
          {
            label: "Fee",
            value: money(fee),
            hint: pct(a ? (fee / a) * 100 : 0, 2) + " of the payment",
          },
          { label: "You receive", value: money(a - fee) },
          { label: `To receive ${money(a)}`, value: `Charge ${money(gross)}` },
        ],
        notes: [
          "Check your payment provider's current rates; international cards and currency conversion usually cost extra.",
        ],
      };
    },
  },

  "ad-cost-calculator": {
    fields: [
      {
        id: "spend",
        label: "Ad spend",
        type: "number",
        value: "500",
        prefix: "$",
      },
      {
        id: "impressions",
        label: "Impressions",
        type: "number",
        value: "80000",
      },
      { id: "clicks", label: "Clicks", type: "number", value: "1200" },
      { id: "conversions", label: "Conversions", type: "number", value: "36" },
    ],
    run: (v) => {
      const s = num(v.spend);
      const i = num(v.impressions);
      const c = num(v.clicks);
      const conv = num(v.conversions);
      return {
        stats: [
          {
            label: "CPM",
            value: i ? money((s / i) * 1000) : "—",
            hint: "Cost per 1,000 views",
          },
          {
            label: "CPC",
            value: c ? money(s / c) : "—",
            hint: "Cost per click",
          },
          {
            label: "CTR",
            value: i ? pct((c / i) * 100, 2) : "—",
            hint: "Clicks ÷ impressions",
          },
          { label: "Cost per conversion", value: conv ? money(s / conv) : "—" },
          {
            label: "Conversion rate",
            value: c ? pct((conv / c) * 100, 2) : "—",
            hint: "Of clicks",
          },
        ],
      };
    },
  },

  "nps-calculator": {
    fields: [
      {
        id: "promoters",
        label: "Promoters (scored 9–10)",
        type: "number",
        value: "62",
      },
      {
        id: "passives",
        label: "Passives (scored 7–8)",
        type: "number",
        value: "25",
      },
      {
        id: "detractors",
        label: "Detractors (scored 0–6)",
        type: "number",
        value: "13",
      },
    ],
    run: (v) => {
      const p = num(v.promoters);
      const d = num(v.detractors);
      const total = p + d + num(v.passives);
      if (!total) return { error: "Enter your survey answers." };
      const nps = ((p - d) / total) * 100;
      return {
        stats: [
          {
            label: "Net Promoter Score",
            value: String(Math.round(nps)),
            tone: nps >= 50 ? "good" : nps >= 0 ? "ok" : "bad",
          },
          { label: "Promoters", value: pct((p / total) * 100) },
          { label: "Detractors", value: pct((d / total) * 100) },
          { label: "Answers", value: int(total) },
        ],
        notes: [
          "NPS = % promoters − % detractors, from −100 to 100. Above 0 is positive; above 50 is excellent.",
        ],
      };
    },
  },

  "freelance-rate-calculator": {
    fields: [
      {
        id: "income",
        label: "Yearly take-home goal",
        type: "number",
        value: "70000",
        prefix: "$",
      },
      {
        id: "costs",
        label: "Yearly business costs",
        type: "number",
        value: "6000",
        prefix: "$",
      },
      {
        id: "tax",
        label: "Tax rate",
        type: "number",
        value: "25",
        suffix: "%",
      },
      {
        id: "hours",
        label: "Billable hours per week",
        type: "number",
        value: "25",
      },
      {
        id: "weeksOff",
        label: "Weeks off per year",
        type: "number",
        value: "6",
      },
    ],
    run: (v) => {
      const hours = num(v.hours) * Math.max(0, 52 - num(v.weeksOff));
      const t = num(v.tax) / 100;
      if (!hours || t >= 1)
        return {
          error: "Enter your billable hours and a tax rate under 100%.",
        };
      const needed = num(v.income) / (1 - t) + num(v.costs);
      const rate = needed / hours;
      return {
        stats: [
          { label: "Hourly rate", value: money(rate, 0) },
          { label: "Day rate (8 hours)", value: money(rate * 8, 0) },
          {
            label: "Yearly billing needed",
            value: money(needed, 0),
            hint: `${int(hours)} billable hours`,
          },
        ],
        notes: [
          "Most freelancers can bill 20–30 hours a week; the rest goes to sales, admin and learning.",
        ],
      };
    },
  },

  "discount-calculator": {
    fields: [
      {
        id: "price",
        label: "Original price",
        type: "number",
        value: "29",
        prefix: "$",
      },
      {
        id: "off",
        label: "Discount",
        type: "number",
        value: "30",
        suffix: "%",
      },
      {
        id: "months",
        label: "Months the discount lasts",
        type: "number",
        value: "3",
      },
    ],
    run: (v) => {
      const price = num(v.price);
      const off = Math.min(100, num(v.off)) / 100;
      const months = Math.max(1, num(v.months));
      return {
        stats: [
          { label: "New price", value: money(price * (1 - off)) },
          { label: "Saved each month", value: money(price * off) },
          {
            label: `Saved over ${months} months`,
            value: money(price * off * months),
          },
        ],
        notes: [
          "Offering a launch discount? List it as a deal on your IndieShip launch so visitors see it on your card.",
        ],
      };
    },
  },

  "saas-growth-calculator": {
    fields: [
      {
        id: "mrr",
        label: "Starting MRR",
        type: "number",
        value: "2000",
        prefix: "$",
      },
      {
        id: "growth",
        label: "New MRR growth per month",
        type: "number",
        negative: true,
        value: "10",
        suffix: "%",
      },
      {
        id: "churn",
        label: "Monthly revenue churn",
        type: "number",
        value: "3",
        suffix: "%",
      },
      { id: "months", label: "Months to project", type: "number", value: "12" },
    ],
    run: (v) => {
      const n = Math.min(60, Math.max(1, Math.round(num(v.months))));
      const g = num(v.growth) / 100;
      const c = num(v.churn) / 100;
      let mrr = num(v.mrr);
      const rows: string[][] = [];
      for (let m = 1; m <= n; m++) {
        mrr *= 1 + g - c;
        if (m <= 12 || m % 6 === 0 || m === n)
          rows.push([`Month ${m}`, money(mrr, 0), money(mrr * 12, 0)]);
      }
      return {
        stats: [
          { label: `MRR after ${n} months`, value: money(mrr, 0) },
          { label: "ARR then", value: money(mrr * 12, 0) },
          { label: "Net growth per month", value: pct((g - c) * 100) },
        ],
        table: { head: ["Month", "MRR", "ARR"], rows },
        notes: [
          "Growth here is net of churn: a 10% gain with 3% churn grows MRR 7% a month.",
        ],
      };
    },
  },
};
