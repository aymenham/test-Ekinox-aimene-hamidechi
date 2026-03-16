import { DiscountRule } from "../types/index";

const BASE = "/api/discount-rules";

export const discountsApi = {
  getAll: (): Promise<DiscountRule[]> => fetch(BASE).then((r) => r.json()),

  create: (data: {
    sagaId: number;
    minDistinctItems: number;
    discountPercent: number;
  }): Promise<DiscountRule> =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  update: (
    id: number,
    data: { minDistinctItems?: number; discountPercent?: number },
  ): Promise<DiscountRule> =>
    fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  remove: (id: number): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then(() => undefined),
};
