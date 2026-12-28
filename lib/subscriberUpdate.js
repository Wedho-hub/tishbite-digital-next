// Who email campaigns go to: subscribed, with a recorded opt-in. The date
// check leaves out anyone marked "subscribed" before the opt-in box existed.
export const CAMPAIGN_RECIPIENTS = { status: "subscribed", marketingOptInAt: { $ne: null } };

// Builds the upsert for a free-resource signup. Only people who tick the
// opt-in become "subscribed", the status email campaigns are sent to.
// Without the tick, new people are saved as "resource-only" and existing
// people keep whatever status they had, so downloading another resource
// neither cancels an earlier opt-in nor undoes an unsubscribe.
export function buildSubscriberUpdate(fields, marketingOptIn, now = new Date()) {
  if (marketingOptIn === true) {
    return { $set: { ...fields, status: "subscribed", marketingOptInAt: now } };
  }
  return { $set: fields, $setOnInsert: { status: "resource-only" } };
}
