// Did this payment really buy this order? The order's id travels in the
// payment's metadata, which a buyer may be able to set on a payment link of
// their own, so a matching id alone isn't proof.

export type PaymentFacts = {
  checkout_session_id?: string | null;
  product_cart?: { product_id: string; quantity: number }[] | null;
  total_amount: number;
  currency: string;
};

// Returns what's wrong, or null when the payment belongs to the order.
// sessionId: the checkout we opened for the order, when we saved it. We chose
// what was in it, so the same checkout is proof enough.
// productIds: the Dodo products the order needs.
export function paymentProblem(
  p: PaymentFacts,
  sessionId: string | null | undefined,
  productIds: (string | undefined)[],
): string | null {
  if (sessionId && p.checkout_session_id)
    return p.checkout_session_id === sessionId
      ? null
      : "it was paid through a different checkout";
  if (!p.product_cart?.length) return "Dodo didn't say what was bought";
  const bought = new Set(
    p.product_cart.filter((c) => c.quantity > 0).map((c) => c.product_id),
  );
  if (!productIds.length || productIds.some((id) => !id || !bought.has(id)))
    return "it paid for a different product";
  return null;
}

// A discount code can only be made in our Dodo account, so a cheaper order
// still counts, but the founder is told before doing any work on it.
// Amounts in other currencies can't be compared, except for zero.
export function lowAmount(p: PaymentFacts, expectedCents: number) {
  if (p.total_amount <= 0) return "nothing was paid (100% discount code)";
  if (p.currency === "USD" && p.total_amount < expectedCents)
    return `less than the usual $${expectedCents / 100} was paid`;
  return null;
}
