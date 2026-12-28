"use client";

import { resetAnalyticsConsent } from "@/lib/analytics";

// Lets a visitor withdraw or change their cookie choice as easily as they
// gave it. Reloading is what actually stops scripts that are already
// running; with no stored choice, ConsentBanner then asks again.
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        resetAnalyticsConsent();
        window.location.reload();
      }}
      className="mt-1 text-sm font-bold text-white bg-primary hover:bg-primary-dark transition-colors px-4 py-2.5 rounded-lg"
    >
      Change my cookie choice
    </button>
  );
}
