// Thin wrapper around window.gtag/window.fbq so components can fire events
// unconditionally without each one needing its own existence check or
// try/catch. Both scripts are loaded site-wide by components/Analytics.jsx,
// gated on cookie consent (see hasAnalyticsConsent) and on a real ID being
// configured — on any page/visitor where that hasn't happened, every call
// here is a safe, deliberate no-op.
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") window.gtag("event", name, params);
  if (typeof window.fbq === "function") window.fbq("trackCustom", name, params);
}

export const CONSENT_STORAGE_KEY = "td_consent";
export const CONSENT_CHANGED_EVENT = "td-consent-changed";

// A real-looking ID that isn't wired to a real Meta/Google account yet —
// swap it in .env.local (see .env.example) once you have a real one.
export const isPlaceholderId = (id) => !id || id.startsWith("REPLACE_");

export function getAnalyticsConsent() {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function setAnalyticsConsent(value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }));
}

// Clears the stored choice and any GA4/Meta Pixel cookies already set, so
// withdrawing consent leaves nothing behind. Those cookies are set on the
// parent domain, so each domain level has to be tried.
export function resetAnalyticsConsent() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(CONSENT_STORAGE_KEY);

  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^_(ga|gid|gat|fbp|fbc)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
