import connectDB from "@/lib/db";
import Enquiry from "@/models/Enquiry";
import { requireAdmin } from "@/lib/auth";
import { sendMail, brandedEmail } from "@/lib/mail";
import { escapeHtml } from "@/lib/textToHtml";
import { isValidSAPhone } from "@/lib/validate";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const CHALLENGE_LABELS = {
  "not-found-on-google": "Not getting found on Google",
  "not-enough-enquiries": "Not enough enquiries",
  "outdated-website": "Outdated website",
  "no-website": "No website at all",
  other: "Other",
};

// The free-audit form collects WhatsApp, not email (see components/AuditForm.jsx
// for why) — so unlike /api/contact and /api/subscribers, this never sends an
// outbound email to the lead. Follow-up happens on WhatsApp, matching the
// "We'll WhatsApp you within 1 business day" promise on /thank-you.
export async function POST(request) {
  try {
    const ip = getClientIp(request.headers);
    if (!checkRateLimit(`audit:${ip}`, { limit: 5, windowMs: 10 * 60_000 })) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const { name, whatsapp, websiteUrl, noWebsite, challenge, source, company } = await request.json();

    // Honeypot — pretend success so a bot has no signal it was caught.
    if (company) {
      return Response.json({ success: true });
    }

    if (!name?.trim()) {
      return Response.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!whatsapp?.trim() || !isValidSAPhone(whatsapp.trim())) {
      return Response.json({ error: "Please enter a valid South African WhatsApp number." }, { status: 400 });
    }
    if (!challenge?.trim()) {
      return Response.json({ error: "Please choose your biggest challenge." }, { status: 400 });
    }

    await connectDB();
    await Enquiry.create({
      name: name.trim(),
      phone: whatsapp.trim(),
      websiteUrl: noWebsite ? "" : (websiteUrl || "").trim(),
      noWebsite: Boolean(noWebsite),
      challenge: challenge.trim(),
      source: source === "audit" ? "audit" : "contact",
    });

    try {
      const notifyTo = process.env.CONTACT_NOTIFY_EMAIL || process.env.ZOHO_SMTP_USER;
      if (notifyTo) {
        const safeName = escapeHtml(name);
        const safeWhatsapp = escapeHtml(whatsapp);
        const challengeLabel = CHALLENGE_LABELS[challenge] || escapeHtml(challenge);
        await sendMail({
          to: notifyTo,
          subject: `New free audit request — ${name}`,
          html: brandedEmail({
            heading: "New Free Audit Request",
            bodyHtml: `
              <p style="margin:0 0 8px;"><strong>Name:</strong> ${safeName}</p>
              <p style="margin:0 0 8px;"><strong>WhatsApp:</strong> ${safeWhatsapp}</p>
              <p style="margin:0 0 8px;"><strong>Website:</strong> ${noWebsite ? "No website yet" : escapeHtml(websiteUrl || "—")}</p>
              <p style="margin:0;"><strong>Biggest challenge:</strong> ${challengeLabel}</p>
            `,
          }),
        });
      }
    } catch (err) {
      console.error("Audit request notification email failed (non-fatal):", err.message);
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Audit request error:", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

export async function GET() {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const requests = await Enquiry.find({ source: "audit" }).sort({ createdAt: -1 }).lean();
  return Response.json({ data: requests, total: requests.length });
}
