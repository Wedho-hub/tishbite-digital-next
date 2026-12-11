import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // Optional at the schema level because audit requests (source: "audit")
    // collect WhatsApp, not email — required-ness for the contact form is
    // enforced in app/api/contact/route.js instead.
    email: { type: String, trim: true, lowercase: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    service: { type: String, trim: true, default: "" },
    message: { type: String, default: "" },
    websiteUrl: { type: String, trim: true, default: "" },
    noWebsite: { type: Boolean, default: false },
    challenge: { type: String, trim: true, default: "" },
    source: { type: String, enum: ["contact", "audit"], default: "contact" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);
