import { PricingBreakdown } from "../types/index";

export const cartApi = {
  compute: (
    items: { movieId: number; quantity: number }[],
  ): Promise<PricingBreakdown> =>
    fetch("/api/cart/compute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    }).then((r) => r.json()),
};
