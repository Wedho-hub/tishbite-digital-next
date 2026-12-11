"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { isValidSAPhone } from "@/lib/validate";
import { trackEvent } from "@/lib/analytics";

const CHALLENGE_OPTIONS = [
  { value: "not-found-on-google", label: "Not getting found on Google" },
  { value: "not-enough-enquiries", label: "Not enough enquiries" },
  { value: "outdated-website", label: "Outdated website" },
  { value: "no-website", label: "No website at all" },
  { value: "other", label: "Other" },
];

// Shared 4-field audit form — the brief for this calls for exactly these
// fields (name, WhatsApp, website URL, biggest challenge), reused across
// /audit, Home and Contact rather than three separate one-off forms.
export default function AuditForm({ source = "audit", compact = false }) {
  const router = useRouter();
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const honeypotRef = useRef(null);

  const [form, setForm] = useState({ name: "", whatsapp: "", websiteUrl: "", challenge: "" });
  const [noWebsite, setNoWebsite] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (field, value) => {
    if (field === "name") return value.trim() ? "" : "Please enter your name.";
    if (field === "whatsapp") {
      if (!value.trim()) return "Please enter your WhatsApp number.";
      return isValidSAPhone(value.trim())
        ? ""
        : "Enter a valid South African number, e.g. 064 058 4229 or +27 64 058 4229.";
    }
    if (field === "challenge") return value ? "" : "Please choose your biggest challenge.";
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

  const handleNoWebsiteToggle = (e) => {
    const checked = e.target.checked;
    setNoWebsite(checked);
    if (checked) setForm((prev) => ({ ...prev, websiteUrl: "" }));
  };

  const handleFocus = () => {
    trackEvent("audit_form_start", { source });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const nextErrors = {
      name: validate("name", form.name),
      whatsapp: validate("whatsapp", form.whatsapp),
      challenge: validate("challenge", form.challenge),
    };
    setErrors(nextErrors);
    setTouched({ name: true, whatsapp: true, challenge: true });
    if (nextErrors.name || nextErrors.whatsapp || nextErrors.challenge) return;

    if (honeypotRef.current?.value) {
      router.push("/thank-you?offer=audit");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          whatsapp: form.whatsapp,
          websiteUrl: noWebsite ? "" : form.websiteUrl,
          noWebsite,
          challenge: form.challenge,
          source,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data?.error || "Something went wrong. Please try again, or message us on WhatsApp instead.");
        setSubmitting(false);
        return;
      }

      trackEvent("audit_form_submit", { source });
      router.push("/thank-you?offer=audit");
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection, try again, or message us on WhatsApp instead.");
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border px-3.5 py-2.5 text-sm text-text-dark placeholder-text-muted/60 focus:outline-none focus:ring-2 transition-all duration-200 border-primary/15 bg-white focus:ring-primary/30 focus:border-primary disabled:bg-primary/5 disabled:text-text-muted";
  const errorInput =
    "w-full rounded-xl border px-3.5 py-2.5 text-sm text-text-dark placeholder-text-muted/60 focus:outline-none focus:ring-2 transition-all duration-200 border-red-400 bg-red-50 focus:ring-red-300";

  return (
    <div className={compact ? "" : "bg-white rounded-2xl p-4 sm:p-6 border border-primary/10 shadow-lg"}>
      {!compact && (
        <h2
          className="text-base sm:text-lg font-bold text-primary-dark mb-2.5 sm:mb-4"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Get Our Free Audit
        </h2>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${rawId}-company`}>Company</label>
          <input ref={honeypotRef} id={`${rawId}-company`} type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor={`${rawId}-name`} className="block text-sm font-semibold text-text-dark mb-1">
            Name
          </label>
          <input
            id={`${rawId}-name`}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${rawId}-name-error` : undefined}
            placeholder="Your name"
            className={errors.name && touched.name ? errorInput : inputBase}
          />
          {errors.name && touched.name && (
            <p id={`${rawId}-name-error`} className="mt-1 text-red-500 text-xs" role="alert">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${rawId}-whatsapp`} className="block text-sm font-semibold text-text-dark mb-1">
            WhatsApp Number
          </label>
          <input
            id={`${rawId}-whatsapp`}
            type="tel"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? `${rawId}-whatsapp-error` : undefined}
            placeholder="e.g. 064 058 4229 or +27 64 058 4229"
            className={errors.whatsapp && touched.whatsapp ? errorInput : inputBase}
          />
          {errors.whatsapp && touched.whatsapp && (
            <p id={`${rawId}-whatsapp-error`} className="mt-1 text-red-500 text-xs" role="alert">{errors.whatsapp}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${rawId}-websiteUrl`} className="block text-sm font-semibold text-text-dark mb-1">
            Website URL <span className="text-text-muted font-normal">(optional)</span>
          </label>
          <input
            id={`${rawId}-websiteUrl`}
            type="text"
            name="websiteUrl"
            value={form.websiteUrl}
            onChange={handleChange}
            disabled={noWebsite}
            placeholder="e.g. www.yourbusiness.co.za"
            className={inputBase}
          />
          <label className="flex items-center gap-2 mt-1.5 text-xs text-text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              checked={noWebsite}
              onChange={handleNoWebsiteToggle}
              className="w-4 h-4 rounded border-primary/30 text-primary focus:ring-primary/30"
            />
            I don&apos;t have a website yet
          </label>
        </div>

        <div>
          <label htmlFor={`${rawId}-challenge`} className="block text-sm font-semibold text-text-dark mb-1">
            Biggest challenge right now
          </label>
          <select
            id={`${rawId}-challenge`}
            name="challenge"
            value={form.challenge}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(errors.challenge)}
            aria-describedby={errors.challenge ? `${rawId}-challenge-error` : undefined}
            className={errors.challenge && touched.challenge ? errorInput : inputBase}
          >
            <option value="">— Select an option —</option>
            {CHALLENGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.challenge && touched.challenge && (
            <p id={`${rawId}-challenge-error`} className="mt-1 text-red-500 text-xs" role="alert">{errors.challenge}</p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={submitting}
          className="mt-1 w-full flex items-center justify-center gap-2 bg-linear-to-r from-primary-dark to-primary-light text-white font-bold py-3 rounded-xl text-base disabled:opacity-60 disabled:cursor-not-allowed"
          whileHover={submitting ? {} : { y: -2, boxShadow: "0 10px 24px rgba(27,67,50,0.4)" }}
          whileTap={submitting ? {} : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          {submitting ? "Sending..." : "Get Our Free Audit"}
          {!submitting && <FaArrowRight size={14} aria-hidden="true" />}
        </motion.button>

        {submitError && (
          <div className="text-center">
            <p className="text-red-500 text-xs mb-2" role="alert">{submitError}</p>
            <a
              href="https://wa.me/27640584229?text=Hi%20Tishbite%2C%20I%20tried%20to%20request%20a%20free%20audit%20on%20the%20site%20but%20the%20form%20wasn%27t%20working."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1fa855] font-bold text-xs no-underline"
            >
              <FaWhatsapp aria-hidden="true" /> Message us on WhatsApp instead
            </a>
          </div>
        )}

        <p className="text-text-muted text-xs text-center leading-relaxed m-0">
          We&rsquo;ll WhatsApp you within 1 business day.{" "}
          <a href="/privacy-policy" className="text-primary font-semibold underline underline-offset-2">
            Privacy Policy
          </a>
        </p>
      </form>
    </div>
  );
}
