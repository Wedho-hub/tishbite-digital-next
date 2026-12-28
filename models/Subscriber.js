import crypto from "crypto";
import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    whatsapp: { type: String, required: false, trim: true },
    need: { type: String, required: false, trim: true },
    source: { type: String, required: false, trim: true }, // offer slug: audit, scorecard, pricing-guide, checklist, call
    utmSource: { type: String, required: false, trim: true },
    utmMedium: { type: String, required: false, trim: true },
    utmCampaign: { type: String, required: false, trim: true },
    utmContent: { type: String, required: false, trim: true },
    // "resource-only" = asked for a free resource but didn't opt in to
    // marketing. Campaigns only go to "subscribed".
    status: { type: String, enum: ["subscribed", "resource-only", "unsubscribed"], default: "resource-only", index: true },
    // When they last ticked the opt-in box, kept as a record of consent.
    // Empty on anyone who signed up before the box existed.
    marketingOptInAt: { type: Date, default: null },
    unsubscribeToken: {
      type: String,
      required: true,
      unique: true,
      default: () => crypto.randomBytes(24).toString("hex"),
    },
  },
  { timestamps: true }
);

// One record per email — re-subscribing (or signing up for a second offer)
// updates the existing document instead of creating a duplicate.
subscriberSchema.index({ email: 1 }, { unique: true });

export default mongoose.models.Subscriber || mongoose.model("Subscriber", subscriberSchema);
