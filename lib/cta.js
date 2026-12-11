// Single source of truth for the free-audit CTA label and destination.
// Previously every placement (hero, lead-magnet card, mobile sticky bar,
// blog sidebar, mid-article CTA, etc.) hand-wrote its own label ("Get Free
// Website & SEO Audit", "Claim Your Free Audit", "Get Free Audit", "Get a
// Free Audit") and pointed at the generic /contact form instead of the
// dedicated audit form — import from here instead of hardcoding either.
export const FREE_AUDIT_LABEL = "Get Our Free Audit";
export const FREE_AUDIT_HREF = "/audit";
