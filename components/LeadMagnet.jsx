"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowRight, FaClipboardCheck } from "react-icons/fa";
import { isValidEmail } from "@/lib/validate";
import { trackEvent } from "@/lib/analytics";
import MarketingOptIn from "@/components/MarketingOptIn";

const OFFER_SLUG = "gbp-checklist";

// Reusable blog lead magnet — a 2-field (name + email) signup for the
// Google Business Profile checklist, embedded at the end of every post
// and on the blog index. Posts straight to the existing /api/subscribers
// lead-magnet pipeline (see lib/leadOffers.js for the "gbp-checklist" offer).
export default function LeadMagnet({ source = "blog" }) {
  const router = useRouter();
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const honeypotRef = useRef(null);

  const [form, setForm] = useState({ firstName: "", email: "" });
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (field, value) => {
    if (field === "firstName") return value.trim() ? "" : "Please enter your first name.";
    if (field === "email") {
      if (!value.trim()) return "Please enter your email address.";
      return isValidEmail(value) ? "" : "Enter a valid email address.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleFocus = () => {
    trackEvent("lead_magnet_start", { source, offer: OFFER_SLUG });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const nextErrors = {
      firstName: validate("firstName", form.firstName),
      email: validate("email", form.email),
    };
    setErrors(nextErrors);
    setTouched({ firstName: true, email: true });
    if (nextErrors.firstName || nextErrors.email) return;

    if (honeypotRef.current?.value) {
      router.push(`/thank-you?offer=${OFFER_SLUG}`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, marketingOptIn, offerSlug: OFFER_SLUG }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      trackEvent("lead_magnet_submit", { source, offer: OFFER_SLUG });
      router.push(`/thank-you?offer=${OFFER_SLUG}`);
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection and try again.");
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border px-3.5 py-2.5 text-sm text-text-dark placeholder-text-muted/60 focus:outline-none focus:ring-2 transition-all duration-200 border-primary/15 bg-white focus:ring-primary/30 focus:border-primary";
  const errorInput =
    "w-full rounded-xl border px-3.5 py-2.5 text-sm text-text-dark placeholder-text-muted/60 focus:outline-none focus:ring-2 transition-all duration-200 border-red-400 bg-red-50 focus:ring-red-300";

  return (
    <div className="rounded-2xl bg-linear-to-br from-primary-dark to-primary p-6 sm:p-7">
      <div className="flex items-center gap-2 mb-2">
        <FaClipboardCheck className="text-accent shrink-0" aria-hidden="true" />
        <p className="text-white font-bold text-base sm:text-lg m-0" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          Free Google Business Profile Checklist
        </p>
      </div>
      <p className="text-white/85 text-sm mb-4">
        See exactly what&rsquo;s missing from your Google Business Profile before you lose another local search to a competitor.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5">
        <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${rawId}-company`}>Company</label>
          <input ref={honeypotRef} id={`${rawId}-company`} type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex-1 min-w-0">
          <label htmlFor={`${rawId}-firstName`} className="sr-only">First name</label>
          <input
            id={`${rawId}-firstName`}
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            autoComplete="given-name"
            required
            aria-invalid={Boolean(errors.firstName)}
            placeholder="First name"
            className={errors.firstName && touched.firstName ? errorInput : inputBase}
          />
          {errors.firstName && touched.firstName && (
            <p className="mt-1 text-red-200 text-xs" role="alert">{errors.firstName}</p>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <label htmlFor={`${rawId}-email`} className="sr-only">Email address</label>
          <input
            id={`${rawId}-email`}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            placeholder="your@email.com"
            className={errors.email && touched.email ? errorInput : inputBase}
          />
          {errors.email && touched.email && (
            <p className="mt-1 text-red-200 text-xs" role="alert">{errors.email}</p>
          )}
        </div>

        <MarketingOptIn id={`${rawId}-marketingOptIn`} checked={marketingOptIn} onChange={setMarketingOptIn} dark />

        <motion.button
          type="submit"
          disabled={submitting}
          className="shrink-0 flex items-center justify-center gap-2 bg-accent text-primary-dark font-bold px-5 py-2.5 rounded-xl text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          whileHover={submitting ? {} : { y: -2, boxShadow: "0 8px 20px rgba(244,201,93,0.4)" }}
          whileTap={submitting ? {} : { scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          {submitting ? "Sending..." : "Send It to Me"}
          {!submitting && <FaArrowRight size={12} aria-hidden="true" />}
        </motion.button>
      </form>

      {submitError && (
        <p className="mt-3 text-red-200 text-xs" role="alert">{submitError}</p>
      )}

      <p className="text-white/85 text-xs mt-3 mb-0">
        We&rsquo;ll email you the checklist. Unsubscribe anytime.
      </p>
    </div>
  );
}
