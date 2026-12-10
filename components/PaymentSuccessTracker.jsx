"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Fires the GA4 "purchase" event once, client-side, using the amount/service
// already looked up server-side from the Payment record (see
// app/payment/success/page.js) — PayFast's notify webhook (server-to-server)
// is what actually confirms payment, this just reports the conversion value
// for the visitor who landed back here after paying.
export default function PaymentSuccessTracker({ transactionId, value, service }) {
  useEffect(() => {
    if (!transactionId || !value) return;
    trackEvent("purchase", {
      transaction_id: transactionId,
      value,
      currency: "ZAR",
      items: [{ item_name: service }],
    });
  }, [transactionId, value, service]);

  return null;
}
