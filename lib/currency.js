// Live USD→ZAR rate for the display-only currency toggle on /services and
// /services/[slug]. PayFast only settles in ZAR, so this never touches
// checkout — it's purely so an international visitor can see roughly what
// a price means in their own currency before enquiring.

// Safety net if the rate API is unreachable at request time — a rough
// mid-2020s USD/ZAR rate, not meant to stay accurate on its own. Update
// occasionally; the live fetch below is what actually keeps prices current.
const FALLBACK_ZAR_PER_USD = 18.5;

export async function getZarPerUsd() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("bad response");
    const data = await res.json();
    const rate = data?.rates?.ZAR;
    if (typeof rate === "number" && rate > 0) return rate;
    throw new Error("missing ZAR rate");
  } catch {
    return FALLBACK_ZAR_PER_USD;
  }
}

// South African spelling + comma thousands separators (matches
// lib/products.js's formatZAR exactly — kept here too so this module has
// no dependency back on products.js for a one-line formatter).
const formatZAR = (n) => `R${Math.round(n).toLocaleString("en-US")}`;
const formatUSD = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

// Converts a plain numeric ZAR amount (e.g. an instalment amount) into the
// requested display currency.
export function formatMoney(amountZar, currency, rate) {
  if (amountZar == null) return null;
  return currency === "USD" ? formatUSD(amountZar / rate) : formatZAR(amountZar);
}

// Converts an already-formatted ZAR price string — "R7,500", "From
// R4,500", "R399/month" — into the requested currency, preserving the
// "From " prefix and "/month" suffix as plain text. Returns the original
// string unchanged if it has no parseable number (e.g. "Custom pricing").
export function convertPriceString(priceStr, currency, rate) {
  if (!priceStr || currency === "ZAR") return priceStr;
  const numMatch = priceStr.match(/[\d,]+(\.\d+)?/);
  if (!numMatch) return priceStr;
  const amountZar = parseFloat(numMatch[0].replace(/,/g, ""));
  const hasFrom = /^from\s+/i.test(priceStr);
  const isMonthly = /\/month$/i.test(priceStr);
  return `${hasFrom ? "From " : ""}${formatMoney(amountZar, currency, rate)}${isMonthly ? "/month" : ""}`;
}
