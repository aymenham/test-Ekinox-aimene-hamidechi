import { useState, useEffect } from "react";
import { DiscountRule } from "../types/index";
import { discountsApi } from "../api/discounts.api";

export function useDiscounts() {
  const [rules, setRules] = useState<DiscountRule[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      setRules(await discountsApi.getAll());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return { rules, loading, reload: load };
}
