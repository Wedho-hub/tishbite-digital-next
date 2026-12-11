"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp, FaPaperPlane, FaClock, FaCalendarAlt, FaPhone, FaEnvelope, FaClipboardList, FaArrowRight } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import AuditForm from "@/components/AuditForm";
import { getProductBySlug } from "@/lib/products";
import { isValidSAPhone } from "@/lib/validate";
import { trackEvent } from "@/lib/analytics";

// The old dropdown listed all 16 individual products/bundles by name —
// too granular for a "what are you broadly after" question. These 5
// groups cover every enquiry; the specific package someone actually
// clicked through from (?service=<slug>) still travels along as a
// hidden field so nothing is lost for follow-up.
const SERVICE_GROUPS = [
  { value: "free-audit", label: "Free audit" },
  { value: "website", label: "Website" },
  { value: "google-seo", label: "Google & SEO" },
  { value: "branding", label: "Branding" },
  { value: "not-sure", label: "Not sure (recommend for me)" },
];

const validate = (name, value) => {
  const v = String(value || "").trim();
  if (name === "name") return v ? "" : "Please enter your full name.";
  if (name === "email") {
    if (!v) return "Please enter your email address.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.";
  }
  if (name === "phone") {
    if (!v) return "Please enter your WhatsApp or phone number.";
    return isValidSAPhone(v) ? "" : "Enter a valid South African number, e.g. 064 058 4229 or +27 64 058 4229.";
  }
  if (name === "message") {
    if (!v) return "Please enter your message.";
    return v.length < 10 ? "Your message should be at least 10 characters." : "";
  }
  return "";
};

export default function ContactPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageSlug = searchParams.get("service");
  const packageProduct = packageSlug ? getProductBySlug(packageSlug) : null;

  // Arriving from a specific pricing card pre-selects the matching group
  // (e.g. a bundle or branding product maps to "Website" or "Branding")
  // so the dropdown already reflects what they clicked, while the exact
  // package name still travels separately in the hidden field below.
  const initialService = (() => {
    if (!packageProduct) return "";
    const hay = packageProduct.title.toLowerCase();
    return /brand/.test(hay) ? "branding" : /seo|google/.test(hay) ? "google-seo" : "website";
  })();

  const [form, setForm] = useState({ name: "", email: "", phone: "", service: initialService, message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", phone: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, phone: false, message: false });
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (touched[name]) {
      setErrors((p) => ({ ...p, [name]: validate(name, value) }));
    }
  };

  const handleFocus = () => {
    trackEvent("contact_form_start");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setErrors((p) => ({ ...p, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    const nextErrors = {
      name: validate("name", form.name),
      email: validate("email", form.email),
      phone: validate("phone", form.phone),
      message: validate("message", form.message),
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.phone || nextErrors.message) return;

    setLoading(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          package: packageProduct?.title || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Submission failed. Please try again.");
      trackEvent("contact_form_submit");
      router.push("/thank-you?offer=contact");
    } catch (err) {
      setSubmitError(err?.message || "Failed to submit enquiry. Please try again, or message us on WhatsApp instead.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-text-dark placeholder-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200";
  const errorBase =
    "w-full rounded-xl border-red-400 bg-red-50 px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-red-300 transition-all duration-200";

  return (
    <>
      <PageHeader
        title="Let’s grow your business. Start with a free audit."
        subtitle="Tell us what your business needs — we'll map out the best path forward"
      />
      <section className="py-14 bg-bg">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">

            {/* ── Info panel ── */}
            <motion.div
              className="lg:w-5/12 w-full"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-linear-to-br from-primary-dark to-primary rounded-2xl p-7 text-white mb-4">
                {/* A card title, not a true sectioning heading — using
                    h3 here skipped straight from the page's own h1 with
                    no h2 between them. */}
                <p
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Start Your Digital Transformation
                </p>
                <p className="text-white/85 text-sm leading-relaxed mb-5">
                  Whether you need a professional website, CRM integration, automation system, or SEO-driven marketing strategy — we structure systems that scale your business.
                </p>
                <div className="space-y-3 mb-5">
                  <a href="tel:+27640584229" className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors no-underline text-sm">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <FaPhone size={14} aria-hidden="true" />
                    </div>
                    +27 64 058 4229
                  </a>
                  <a href="mailto:info@tishbitedigital.co.za" className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors no-underline text-sm">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <FaEnvelope size={14} aria-hidden="true" />
                    </div>
                    info@tishbitedigital.co.za
                  </a>
                </div>
                <motion.a
                  href="https://wa.me/27640584229?text=Hello%20Tishbite%20Digital,%20I%20want%20a%20free%20website%20and%20SEO%20audit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25d366] text-primary-dark font-bold py-3 rounded-xl no-underline text-sm"
                  whileHover="hover"
                  initial="rest"
                  whileTap={{ scale: 0.96 }}
                  variants={{
                    rest: { y: 0, backgroundColor: "#25d366", boxShadow: "0 2px 8px rgba(37,211,102,0.2)" },
                    hover: { y: -3, backgroundColor: "#1db954", boxShadow: "0 8px 22px rgba(37,211,102,0.5)" },
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <motion.span variants={{ rest: { scale: 1 }, hover: { scale: 1.2 } }} transition={{ type: "spring", stiffness: 300, damping: 18 }} aria-hidden="true">
                    <FaWhatsapp size={16} />
                  </motion.span>
                  Chat on WhatsApp
                </motion.a>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-primary/8 shadow-sm mb-4">
                <p className="font-bold text-primary-dark text-sm mb-1">In a hurry? Get your free audit</p>
                <p className="text-text-muted text-xs mb-3">4 quick questions and we&rsquo;ll WhatsApp you.</p>
                <AuditForm source="contact" compact />
              </div>

              <div className="bg-white rounded-2xl p-6 border border-primary/8 shadow-sm">
                <p className="font-bold text-primary-dark text-sm flex items-center gap-2 mb-3">
                  <FaClock className="text-primary" aria-hidden="true" />
                  Operating Times
                </p>
                <ul className="space-y-2 list-none p-0 m-0 text-sm text-text-muted">
                  <li className="flex items-start gap-2">
                    <FaCalendarAlt className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    Working hours: <strong className="text-text-dark ml-1">0500hrs to 2000hrs</strong>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCalendarAlt className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    Availability pause: <strong className="text-text-dark ml-1">Friday sunset to Saturday sunset</strong>
                  </li>
                </ul>
              </div>

              <motion.div
                whileHover={{ y: -2, boxShadow: "0 8px 22px rgba(27,67,50,0.18)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="bg-white rounded-2xl border border-primary/8 shadow-sm mt-4"
              >
                <Link href="/onboarding" className="flex items-center gap-3 p-5 no-underline">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FaClipboardList className="text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-primary-dark text-sm m-0">New client?</p>
                    <p className="text-text-muted text-xs m-0">Fill out our onboarding form for a faster, more accurate quote</p>
                  </div>
                  <FaArrowRight className="text-primary shrink-0" size={12} aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>

            {/* ── Form ── */}
            <motion.div
              className="lg:w-7/12 w-full"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-7 border border-primary/8 shadow-sm">
                <form
                  onSubmit={handleSubmit}
                  aria-labelledby="contact-form-title"
                  noValidate
                >
                  <h2 id="contact-form-title" className="sr-only">Contact Form</h2>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-text-dark mb-1.5" htmlFor="contact-name">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      onFocus={handleFocus}
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your full name"
                      className={errors.name && touched.name ? errorBase : inputBase}
                    />
                    {errors.name && touched.name && (
                      <p id="contact-name-error" className="mt-1 text-red-500 text-xs" role="alert">{errors.name}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-text-dark mb-1.5" htmlFor="contact-service">
                      What are you interested in? <span className="text-text-muted font-normal">(optional)</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      <option value="">— Select an option —</option>
                      {SERVICE_GROUPS.map((g) => (
                        <option key={g.value} value={g.value}>{g.label}</option>
                      ))}
                    </select>
                    {packageProduct && (
                      <p className="mt-1.5 text-xs text-text-muted">
                        Specific package: <strong className="text-text-dark">{packageProduct.title}</strong>
                      </p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-text-dark mb-1.5" htmlFor="contact-email">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="your@email.com"
                      className={errors.email && touched.email ? errorBase : inputBase}
                    />
                    {errors.email && touched.email && (
                      <p id="contact-email-error" className="mt-1 text-red-500 text-xs" role="alert">{errors.email}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-text-dark mb-1.5" htmlFor="contact-phone">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      placeholder="e.g. 064 058 4229 or +27 64 058 4229"
                      className={errors.phone && touched.phone ? errorBase : inputBase}
                    />
                    {errors.phone && touched.phone && (
                      <p id="contact-phone-error" className="mt-1 text-red-500 text-xs" role="alert">{errors.phone}</p>
                    )}
                  </div>

                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-text-dark mb-1.5" htmlFor="contact-message">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Tell us about your business and what you need..."
                      className={`${errors.message && touched.message ? errorBase : inputBase} resize-none`}
                    />
                    {errors.message && touched.message && (
                      <p id="contact-message-error" className="mt-1 text-red-500 text-xs" role="alert">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-primary-dark to-primary-light text-white font-bold py-3.5 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed"
                    whileHover={loading ? {} : { y: -3, boxShadow: "0 10px 24px rgba(27,67,50,0.4)" }}
                    whileTap={loading ? {} : { scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    {loading ? "Sending Message..." : "Send Message"}
                    <FaPaperPlane size={14} aria-hidden="true" />
                  </motion.button>

                  {submitError && (
                    <motion.div
                      className="mt-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-4"
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <p className="m-0 mb-2">{submitError}</p>
                      <a
                        href="https://wa.me/27640584229?text=Hi%20Tishbite%2C%20I%20tried%20to%20submit%20an%20enquiry%20on%20the%20site%20but%20the%20form%20wasn%27t%20working."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#1fa855] font-bold text-xs no-underline"
                      >
                        <FaWhatsapp aria-hidden="true" /> Message us on WhatsApp instead
                      </a>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
