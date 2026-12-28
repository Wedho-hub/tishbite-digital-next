"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { getOfferBySlug } from "@/lib/leadOffers";
import { trackEvent } from "@/lib/analytics";

export default function ThankYouPageContent({ offerSlug }) {
  const offer = getOfferBySlug(offerSlug);
  const offerLabel = offer?.offerLabel || "resource";
  const headline = offer?.thankYouHeadline || "You're all set!";
  const body = offer?.thankYouBody || "Check your inbox shortly.";

  // GA4/Meta Pixel (if consented and configured — see components/Analytics.jsx)
  // are already loaded site-wide by the time this page renders, so firing
  // the lead-conversion events here is just a trackEvent call, not a
  // separate script injection.
  useEffect(() => {
    trackEvent("generate_lead", { event_category: "lead", event_label: offerLabel });
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Lead", { content_name: offerLabel });
    }
  }, [offerLabel]);

  const waMessage = `Hi Tishbite, I just requested my free ${offerLabel}`;
  const waHref = `https://wa.me/27640584229?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <section className="min-h-screen bg-bg flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-2xl border border-primary/10 shadow-lg p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center mx-auto mb-6">
            <FaWhatsapp size={34} className="text-[#25d366]" aria-hidden="true" />
          </div>

          <h1
            className="text-2xl font-extrabold text-primary-dark mb-3"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {headline}
          </h1>

          <p className="text-text-muted text-sm leading-relaxed mb-8">{body}</p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#25d366] text-primary-dark font-bold text-base no-underline hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 mb-4"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> Chat on WhatsApp Now
          </a>

          <Link href="/" className="inline-flex items-center justify-center gap-2 text-primary font-semibold text-sm no-underline">
            Back to Home <FaArrowRight size={11} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
