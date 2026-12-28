"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CONSENT_CHANGED_EVENT, getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

function subscribeToConsent(callback) {
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
}
const getUndecidedSnapshot = () => getAnalyticsConsent() === null;
const getServerUndecidedSnapshot = () => false;

// POPIA-facing cookie/analytics consent notice. Analytics (GA4/Meta Pixel,
// see components/Analytics.jsx) stays off by default — nothing is loaded
// until a visitor actively grants consent here. The prior decision lives
// in localStorage (an external store outside React), so useSyncExternalStore
// reads/subscribes to it directly rather than mirroring it into local
// state via an effect — SSR has no localStorage, so the server snapshot
// is always "not visible" to keep hydration consistent.
export default function ConsentBanner() {
  const visible = useSyncExternalStore(subscribeToConsent, getUndecidedSnapshot, getServerUndecidedSnapshot);

  const choose = (value) => setAnalyticsConsent(value);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-5"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-primary/15 shadow-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-text-dark text-sm m-0 flex-1">
              If you accept, we use cookies to understand how visitors use this site and to measure our advertising. You can change your choice at any time —{" "}
              <Link href="/privacy-policy" className="text-primary font-semibold underline underline-offset-2">
                read our Privacy Policy
              </Link>.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="text-xs font-semibold text-text-muted hover:text-text-dark px-3.5 py-2.5 rounded-lg"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="text-xs font-bold text-white bg-primary hover:bg-primary-dark transition-colors px-4 py-2.5 rounded-lg"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
