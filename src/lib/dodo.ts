import "server-only";
import DodoPayments from "dodopayments";
import { BOOST_PRICE, LAUNCH_OFFER, PREMIUM_PAY } from "./data";
import { db } from "@/lib/db";
import { SITE_URL } from "./site";

// Reads DODO_PAYMENTS_API_KEY and DODO_PAYMENTS_WEBHOOK_KEY from the environment.
// DODO_PAYMENTS_ENVIRONMENT is "test_mode" while testing, "live_mode" for real payments.
export function dodo() {
  return new DodoPayments({
    environment:
      process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode"
        ? "live_mode"
        : "test_mode",
  });
}

export const paymentsConfigured = Boolean(
  process.env.DODO_PAYMENTS_API_KEY && process.env.DODO_PREMIUM_PRODUCT_ID,
);

// Starts a Dodo checkout for a launch and returns the page to send the maker to
export async function createCheckout({
  productId,
  productName,
  user,
  premium,
  boost,
}: {
  productId: string;
  productName: string;
  user: { id: string; email: string; name: string };
  premium: boolean;
  boost: boolean;
}) {
  const cart = [
    premium && process.env.DODO_PREMIUM_PRODUCT_ID,
    boost && process.env.DODO_BOOST_PRODUCT_ID,
  ]
    .filter((id): id is string => Boolean(id))
    .map((product_id) => ({ product_id, quantity: 1 }));
  if (cart.length === 0) throw new Error("Nothing to pay for");

  const admin = db();
  const { data: payment, error } = await admin
    .from("payments")
    .insert({
      user_id: user.id,
      product_id: productId,
      premium,
      boost,
      amount_cents:
        ((premium ? PREMIUM_PAY : 0) + (boost ? BOOST_PRICE : 0)) * 100,
    })
    .select("id")
    .single();
  if (error || !payment) throw new Error("Could not start the payment");

  const params = {
    product_cart: cart,
    customer: { email: user.email, name: user.name || user.email },
    // Checks the payment with Dodo, marks the launch paid, then shows My launches
    return_url: `${SITE_URL}/api/payments/return`,
    metadata: {
      order_id: payment.id,
      product_id: productId,
      product_name: productName.slice(0, 40),
    },
  };
  // The launch offer's code is already applied when the checkout opens. If Dodo
  // turns it down (ended, used up), the checkout still opens at the full price.
  const session = await (premium && LAUNCH_OFFER
    ? dodo()
        .checkoutSessions.create({
          ...params,
          discount_codes: [LAUNCH_OFFER.code],
        })
        .catch((e) => {
          console.error("Launch offer code not applied:", e);
          return dodo().checkoutSessions.create(params);
        })
    : dodo().checkoutSessions.create(params));

  await admin
    .from("payments")
    .update({ checkout_session_id: session.session_id })
    .eq("id", payment.id);

  if (!session.checkout_url) throw new Error("Checkout page missing");
  return session.checkout_url;
}

// Starts a Dodo checkout for a directory submission order
export async function createDirectoryCheckout({
  orderId,
  dodoProductId,
  user,
}: {
  orderId: string;
  dodoProductId: string;
  user: { email: string; name: string };
}) {
  const session = await dodo().checkoutSessions.create({
    product_cart: [{ product_id: dodoProductId, quantity: 1 }],
    customer: { email: user.email, name: user.name || user.email },
    return_url: `${SITE_URL}/api/payments/return`,
    metadata: { directory_order_id: orderId },
  });
  await db()
    .from("directory_orders")
    .update({ checkout_session_id: session.session_id })
    .eq("id", orderId);
  if (!session.checkout_url) throw new Error("Checkout page missing");
  return session.checkout_url;
}

// Dodo product ids for the directory packages. Each setting is read by name so
// the host always passes it through.
export function directoryProductIds(): Record<string, string | undefined> {
  return {
    "30": process.env.DODO_DIR_30_PRODUCT_ID,
    "50": process.env.DODO_DIR_50_PRODUCT_ID,
    "100": process.env.DODO_DIR_100_PRODUCT_ID,
  };
}

// Dodo product ids for the promotion services on /submit → Advertise.
// A service is sold by card once its product id is set.
export function growthProductIds(): Record<string, string | undefined> {
  return {
    sidebar: process.env.DODO_GROWTH_SIDEBAR_PRODUCT_ID,
    center: process.env.DODO_GROWTH_CENTER_PRODUCT_ID,
    center2w: process.env.DODO_GROWTH_CENTER_2W_PRODUCT_ID,
    center1m: process.env.DODO_GROWTH_CENTER_1M_PRODUCT_ID,
    blog: process.env.DODO_GROWTH_BLOG_PRODUCT_ID,
    directories: process.env.DODO_GROWTH_DIRECTORIES_PRODUCT_ID,
    social: process.env.DODO_GROWTH_SOCIAL_PRODUCT_ID,
  };
}

// Starts a Dodo checkout for promotion services. What was bought travels in
// the metadata, and the paid order lands in the admin inbox (see payments.ts).
export async function createGrowthCheckout({
  productIds,
  services,
  productName,
  website,
  tagline,
  notes,
  user,
}: {
  productIds: string[];
  services: string[];
  productName: string;
  website: string;
  tagline: string;
  notes: string;
  user: { id: string; email: string; name: string };
}) {
  const session = await dodo().checkoutSessions.create({
    product_cart: productIds.map((product_id) => ({ product_id, quantity: 1 })),
    customer: { email: user.email, name: user.name },
    return_url: `${SITE_URL}/api/payments/return`,
    metadata: {
      growth_services: services.join(","),
      growth_user: user.id,
      growth_product: productName.slice(0, 60),
      growth_website: website.slice(0, 200),
      growth_tagline: tagline,
      growth_notes: notes.slice(0, 400),
    },
  });
  if (!session.checkout_url) throw new Error("Checkout page missing");
  return session.checkout_url;
}
