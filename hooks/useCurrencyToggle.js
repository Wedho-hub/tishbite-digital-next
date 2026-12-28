"use client";

import { useState, useMemo } from "react";
import { formatMoney, convertPriceString } from "@/lib/currency";

// Local to whichever page renders it — no context needed since /services
// and /services/[slug] each own a single top-level toggle.
export function useCurrencyToggle(rate) {
  const [currency, setCurrency] = useState("ZAR");

  return useMemo(
    () => ({
      currency,
      setCurrency,
      formatAmount: (amountZar) => formatMoney(amountZar, currency, rate),
      formatPrice: (priceStr) => convertPriceString(priceStr, currency, rate),
    }),
    [currency, rate]
  );
}
