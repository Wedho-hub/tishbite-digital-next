import connectDB from "@/lib/db";
import Subscriber from "@/models/Subscriber";
import { requireAdmin } from "@/lib/auth";
import { sendMail, brandedEmail } from "@/lib/mail";
import { getOfferBySlug, LEAD_OFFER_EMAILS } from "@/lib/leadOffers";
import { escapeHtml } from "@/lib/textToHtml";
import { isValidEmail } from "@/lib/validate";
import { buildSubscriberUpdate, CAMPAIGN_RECIPIENTS } from "@/lib/subscriberUpdate";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(request) {
  try {
    const ip = getClientIp(request.headers);
    if (!checkRateLimit(`subscribe:${ip}`, { limit: 8, windowMs: 10 * 60_000 })) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await request.json();
    const { firstName, email, whatsapp, need, offerSlug, company, score, band, marketingOptIn } = body;
    const utm = {
      utmSource: body.utm_source || "",
      utmMedium: body.utm_medium || "",
      utmCampaign: body.utm_campaign || "",
      utmContent: body.utm_content || "",
    };

    // Honeypot — a real visitor never fills this in. Pretend success so a
    // bot has no signal it was caught, but do nothing further.
    if (company) {
      return Response.json({ success: true });
    }

    if (!firstName?.trim()) {
      return Response.json({ error: "Please enter your first name." }, { status: 400 });
    }
    if (!email?.trim() || !isValidEmail(email)) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const offer = getOfferBySlug(offerSlug);
    const offerEmail = offer ? LEAD_OFFER_EMAILS[offer.slug] : null;
    if (!offer || !offerEmail) {
      return Response.json({ error: "Unknown offer." }, { status: 400 });
    }

    await connectDB();

    const subscriber = await Subscriber.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      buildSubscriberUpdate(
        {
          firstName: firstName.trim(),
          whatsapp: whatsapp?.trim() || "",
          need: need?.trim() || "",
          source: offer.slug,
          ...utm,
        },
        marketingOptIn
      ),
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Best-effort from here — the subscriber is already saved, so an email
    // hiccup shouldn't turn into a failed signup from the visitor's side.
    try {
      const unsubscribeUrl = `https://www.tishbitedigital.co.za/unsubscribe?token=${subscriber.unsubscribeToken}`;
      await sendMail({
        to: email,
        subject: offerEmail.subject,
        html: brandedEmail({
          heading: offerEmail.subject,
          bodyHtml: offerEmail.body({ score, band }),
          footerNote: `<a href="https://www.tishbitedigital.co.za/privacy-policy" style="color:#9ca3af;">Privacy Policy</a> · <a href="${unsubscribeUrl}" style="color:#9ca3af;">Unsubscribe</a>`,
        }),
      });
    } catch (err) {
      console.error("Lead-magnet delivery email failed (non-fatal):", err.message);
    }

    try {
      const notifyTo = process.env.CONTACT_NOTIFY_EMAIL || process.env.ZOHO_SMTP_USER;
      if (notifyTo) {
        const safeFirstName = escapeHtml(firstName);
        const safeEmail = escapeHtml(email);
        const safeWhatsapp = escapeHtml(whatsapp);
        const safeNeed = escapeHtml(need);
        const safeUtm = {
          utmSource: escapeHtml(utm.utmSource),
          utmMedium: escapeHtml(utm.utmMedium),
          utmCampaign: escapeHtml(utm.utmCampaign),
          utmContent: escapeHtml(utm.utmContent),
        };
        await sendMail({
          to: notifyTo,
          replyTo: email,
          subject: `New lead: ${firstName} — ${offer.headline}`,
          html: brandedEmail({
            heading: `New Lead — ${offer.offerLabel}`,
            bodyHtml: `
              <p style="margin:0 0 8px;"><strong>Name:</strong> ${safeFirstName}</p>
              <p style="margin:0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
              ${whatsapp ? `<p style="margin:0 0 8px;"><strong>WhatsApp:</strong> ${safeWhatsapp}</p>` : ""}
              ${need ? `<p style="margin:0 0 8px;"><strong>Need:</strong> ${safeNeed}</p>` : ""}
              <p style="margin:0 0 8px;"><strong>Offer:</strong> ${offer.slug}</p>
              <p style="margin:0 0 8px;"><strong>Marketing emails:</strong> ${marketingOptIn === true ? "Opted in" : "Not opted in"}</p>
              ${Number.isFinite(score) ? `<p style="margin:0 0 8px;"><strong>Scorecard result:</strong> ${score}/10${band ? ` — ${band}` : ""}</p>` : ""}
              ${utm.utmSource ? `<p style="margin:0;color:#9ca3af;font-size:12px;">UTM: ${safeUtm.utmSource} / ${safeUtm.utmMedium} / ${safeUtm.utmCampaign} / ${safeUtm.utmContent}</p>` : ""}
            `,
          }),
        });
      }
    } catch (err) {
      console.error("Internal lead-notification email failed (non-fatal):", err.message);
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Subscriber signup error:", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

export async function GET(request) {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const source = searchParams.get("source");

  const filter = {};
  if (status) filter.status = status;
  if (source) filter.source = source;
  if (searchParams.get("campaign") === "1") Object.assign(filter, CAMPAIGN_RECIPIENTS);

  const subscribers = await Subscriber.find(filter).sort({ createdAt: -1 }).lean();
  return Response.json({ data: subscribers, total: subscribers.length });
}
