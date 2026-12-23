import "server-only";
import { revalidateTag } from "next/cache";
import type { Payment } from "dodopayments/resources/payments";
import { BOOST_PRICE, PREMIUM_PAY } from "./data";
import { currentDay, dayLabel, dayNumber } from "./days";
import { getDirectoryPackage } from "./directories";
import { directoryProductIds, growthProductIds } from "./dodo";
import { sendOrderAlert, sendOrderThanks } from "./emails/orderAlert";
import { growthServices } from "./growth";
import { pingLaunch } from "./indexnow";
import { lowAmount, paymentProblem } from "./paymentCheck";
import { applyFullRefund } from "./refunds";
import { SITE_URL } from "./site";
import { db } from "@/lib/db";

// A payment that doesn't match its order changes nothing; the founder looks at it
async function holdPayment(p: Payment, order: string, problem: string) {
  console.error(`Payment ${p.payment_id} held for ${order}: ${problem}`);
  await sendOrderAlert({
    payment: p,
    subject: `CHECK this payment: ${order}`,
    what: `CHECK this payment: ${order}`,
    lines: [
      `This payment does not match the order: ${problem}.`,
      "The order was NOT marked paid. Look at the payment in Dodo, then refund it or sort it out with the customer.",
    ],
    adminPath: "/admin/payments",
  });
  return null;
}

// Extra lines for the founder's alert when less than the price was paid
function amountWarning(p: Payment, expectedCents: number) {
  const low = lowAmount(p, expectedCents);
  return low
    ? [`CHECK: ${low}. Make sure you gave out this discount.`, ""]
    : [];
}

// Records a Dodo payment against our order. Used by both the webhook and the
// page Dodo sends buyers back to, so whichever arrives first marks it paid.
// Returns the order's launch so callers can link to it.
export async function applyDodoPayment(p: Payment) {
  // A refunded payment still says "succeeded", so look at the refund first
  if (p.status === "succeeded" && p.refund_status === "full") {
    await applyFullRefund(p);
    return null;
  }
  if (p.metadata?.directory_order_id) return applyDirectoryPayment(p);
  if (p.metadata?.growth_services) return applyGrowthPayment(p);
  const orderId = p.metadata?.order_id;
  if (!orderId) return null;
  const admin = db();
  const now = new Date().toISOString();

  if (p.status !== "succeeded") {
    if (p.status === "failed" || p.status === "cancelled")
      await admin
        .from("payments")
        .update({
          status: "failed",
          provider_payment_id: p.payment_id,
          updated_at: now,
        })
        .eq("id", orderId)
        .eq("status", "pending");
    return null;
  }

  const { data: wanted } = await admin
    .from("payments")
    .select("premium, boost, status, checkout_session_id")
    .eq("id", orderId)
    .maybeSingle();
  if (!wanted || !["pending", "failed"].includes(wanted.status)) return null;
  const problem = paymentProblem(p, wanted.checkout_session_id, [
    ...(wanted.premium ? [process.env.DODO_PREMIUM_PRODUCT_ID] : []),
    ...(wanted.boost ? [process.env.DODO_BOOST_PRODUCT_ID] : []),
  ]);
  if (problem) return holdPayment(p, `launch order ${orderId}`, problem);
  const warning = amountWarning(
    p,
    ((wanted.premium ? PREMIUM_PAY : 0) + (wanted.boost ? BOOST_PRICE : 0)) *
      100,
  );

  // Only the first caller flips the order to paid, so it's applied once
  const { data: order } = await admin
    .from("payments")
    .update({
      status: "succeeded",
      provider_payment_id: p.payment_id,
      amount_cents: p.total_amount,
      currency: p.currency,
      updated_at: now,
    })
    .eq("id", orderId)
    // Never "refunded": an old return link or repeated webhook can't undo a refund
    .in("status", ["pending", "failed"])
    .select("user_id, product_id, premium, boost")
    .maybeSingle();
  if (!order) return null;

  if (order.product_id) {
    const { data: product } = await admin
      .from("products")
      .select("status, slug, launch_day, name, website")
      .eq("id", order.product_id)
      .maybeSingle();
    if (product) {
      // A free launch waiting for its day that upgrades to Premium goes live today
      const today = currentDay(new Date());
      const toToday =
        order.premium &&
        (product.status === "pending_review" || product.status === "approved") &&
        product.launch_day > today.number;
      if (toToday) product.launch_day = today.number;
      await admin
        .from("products")
        .update({
          ...(order.premium && { plan: "premium", verified: true }),
          ...(toToday && {
            status: "approved",
            launch_day: today.number,
            launch_year: today.year,
            launch_week: Math.floor((today.number - 1) / 7) + 1,
          }),
          ...(order.boost && { boosted: true }),
          // Paid launches go live without waiting for review
          ...(product.status === "pending_payment" && {
            status: order.premium ? "approved" : "pending_review",
          }),
        })
        .eq("id", order.product_id);
      revalidateTag(`product:${product.slug}`, "max");
      // A paid Premium launch on today's date is live right away
      if (order.premium && product.launch_day <= dayNumber(new Date()))
        pingLaunch(product.slug);
      const bought = [
        order.premium && "Premium launch",
        order.boost && "In-feed ad (Boost)",
      ].filter(Boolean);
      await sendOrderAlert({
        payment: p,
        what: `${bought.join(" + ")}: ${product.name}`,
        lines: [
          ...warning,
          `${bought.join(" + ")} for ${product.name} (${product.website})`,
          `Launch page: ${SITE_URL}/products/${product.slug}`,
        ],
        adminPath: "/admin/payments",
      });
      const liveNow = product.launch_day <= dayNumber(new Date());
      const page = `${SITE_URL}/products/${product.slug}`;
      await sendOrderThanks({
        payment: p,
        title: `Thanks! ${product.name} is all set`,
        intro: `your ${bought.join(" and ").replace("In-feed ad (Boost)", "in-feed ad")} for ${product.name} is paid.`,
        steps: [
          order.premium
            ? liveNow
              ? `${product.name} is live now, with the PREMIUM tag and a featured spot on the home page for 7 days.`
              : `${product.name} goes live on ${dayLabel(product.launch_day)} (00:00 UTC), then stays featured on the home page for 7 days.`
            : `Your launch keeps its day: ${dayLabel(product.launch_day)}.`,
          ...(order.boost
            ? [
                `Your in-feed ad runs for 7 days from ${dayLabel(product.launch_day)}.`,
              ]
            : []),
          "Share your launch page and ask friends to upvote: it helps you win Product of the Day.",
          "Add the IndieShip badge to your site from My launches.",
        ],
        cta: { label: "See your launch", url: page },
      });
    }
  }

  // Premium makers get the blue tick on their profile and every launch
  if (order.premium && order.user_id)
    await admin
      .from("profiles")
      .update({ verified: true })
      .eq("id", order.user_id);

  // A refund that landed while the perks were being granted still wins
  const { data: latest } = await admin
    .from("payments")
    .select("status")
    .eq("id", orderId)
    .maybeSingle();
  if (latest?.status === "refunded") {
    await applyFullRefund(p);
    return null;
  }

  revalidateTag("products", "max");
  return order;
}

// A paid directory package goes to the admin queue as "paid"
async function applyDirectoryPayment(p: Payment) {
  const id = p.metadata.directory_order_id;
  const succeeded = p.status === "succeeded";
  if (!succeeded && p.status !== "failed" && p.status !== "cancelled")
    return null;
  const { data: wanted } = await db()
    .from("directory_orders")
    .select("package, status, checkout_session_id")
    .eq("id", id)
    .maybeSingle();
  if (!wanted || wanted.status !== "pending_payment") return null;
  if (succeeded) {
    const problem = paymentProblem(p, wanted.checkout_session_id, [
      directoryProductIds()[wanted.package],
    ]);
    if (problem) return holdPayment(p, `directory order ${id}`, problem);
  }
  const { data: order } = await db()
    .from("directory_orders")
    .update({
      ...(succeeded && { status: "paid" }),
      provider_payment_id: p.payment_id,
      amount_cents: p.total_amount,
      currency: p.currency,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("status", "pending_payment")
    .select("package, product_name, website")
    .maybeSingle();
  // Only the call that marked it paid sends the alert
  if (succeeded && order)
    await sendOrderAlert({
      payment: p,
      what: `Directory submission (${order.package}): ${order.product_name}`,
      lines: [
        ...amountWarning(
          p,
          (getDirectoryPackage(order.package)?.price ?? 0) * 100,
        ),
        `Directory submission, ${order.package} package`,
        `Product: ${order.product_name} (${order.website})`,
      ],
      adminPath: "/admin",
    });
  if (succeeded && order)
    await sendOrderThanks({
      payment: p,
      title: `Thanks! Your directory submission for ${order.product_name} is booked`,
      intro: `your ${order.package} directory package for ${order.product_name} is paid.`,
      steps: [
        "We start submitting your product by hand within 2 working days, strongest directories first.",
        "We write the listing copy for you from the details you sent.",
        "When it's done, you get a report with every live link.",
      ],
      cta: { label: "See your orders", url: `${SITE_URL}/dashboard` },
    });
  return null;
}

// A paid promotion order (ads, blog post, directories, founder post) goes to
// the admin inbox. The webhook and the return page can both get here, so the
// payment id in the message keeps it to one.
async function applyGrowthPayment(p: Payment) {
  if (p.status !== "succeeded") return null;
  const admin = db();
  const { data: seen } = await admin
    .from("contact_messages")
    .select("id")
    .like("message", `%${p.payment_id}%`)
    .limit(1);
  if (seen?.length) return null;

  const m = p.metadata;
  const picked = growthServices.filter((s) =>
    String(m.growth_services).split(",").includes(s.id),
  );
  const ids = growthProductIds();
  // Nothing is saved before paying, so the products are the proof
  const problem = paymentProblem(
    p,
    null,
    picked.map((s) => ids[s.id]),
  );
  if (problem)
    return holdPayment(p, `promotion for ${m.growth_product}`, problem);
  const warning = amountWarning(
    p,
    picked.reduce((n, s) => n + s.price, 0) * 100,
  );
  const homeAd = picked.find((s) => s.days);
  const tagline = String(m.growth_tagline ?? "");
  // Opens the ads page with this order filled in
  const adPath = homeAd
    ? `/admin/ads?${new URLSearchParams({
        brand: String(m.growth_product),
        tagline,
        link: String(m.growth_website),
        days: String(homeAd.days),
      })}`
    : "/admin";
  // The admin pages find paid orders by this first line
  const message = [
    `PAID promotion order for ${m.growth_product} (${m.growth_website})`,
    "",
    ...picked.map((s) => `- ${s.name}: $${s.price} ${s.unit}`),
    "",
    `Paid: ${(p.total_amount / 100).toFixed(2)} ${p.currency}`,
    `Dodo payment: ${p.payment_id}`,
    ...(warning.length ? ["", ...warning] : []),
    tagline ? `Tagline: ${tagline}` : "",
    homeAd ? `Add the ad: ${SITE_URL}${adPath}` : "",
    m.growth_notes ? `\nNotes: ${m.growth_notes}` : "",
  ].join("\n");
  await admin.from("contact_messages").insert({
    name: p.customer?.name || p.customer?.email || "Customer",
    email: p.customer?.email ?? "",
    topic: "Advertising",
    message: message.slice(0, 4000),
    user_id: m.growth_user || null,
  });
  await sendOrderAlert({
    payment: p,
    what: `${picked.map((s) => s.name).join(" + ")}: ${m.growth_product}`,
    lines: [
      ...warning,
      `Promotion for ${m.growth_product} (${m.growth_website})`,
      ...picked.map((s) => `- ${s.name}: $${s.price} ${s.unit}`),
      ...(tagline ? [`Tagline: ${tagline}`] : []),
      ...(homeAd
        ? ["", "The link below opens the ads page with this order filled in."]
        : []),
      ...(m.growth_notes ? ["", `Notes: ${m.growth_notes}`] : []),
    ],
    adminPath: adPath,
  });
  await sendOrderThanks({
    payment: p,
    title: `Thanks! Your promotion for ${m.growth_product} is booked`,
    intro: `your order is paid: ${picked.map((s) => s.name).join(", ")}.`,
    steps: homeAd
      ? [
          "Reply to this email with your logo (square, PNG or JPG).",
          "We check your site and email you the start date within one working day. One ad runs at a time, so if the spot is taken yours starts when it's free.",
          `Your ad then runs for the full ${homeAd.days} days, and we send you the link when it's live.`,
        ]
      : [
          "We email you within one working day to confirm dates and anything we need, like your logo or headline.",
          "Reply to this email any time to send details or ask a question.",
          "Once it's live, we send you the link and your stats.",
        ],
    cta: { label: "Visit IndieShip", url: SITE_URL },
  });
  return null;
}
