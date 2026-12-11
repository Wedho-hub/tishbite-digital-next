"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaLock,
  FaArrowLeft,
  FaArrowRight,
  FaCreditCard,
  FaCheckCircle,
  FaShieldAlt,
  FaExclamationTriangle,
} from "react-icons/fa";
import { PRODUCTS, getProductBySlug, formatZAR, installmentTotal } from "@/lib/products";
import { isValidSAPhone } from "@/lib/validate";
import { trackEvent } from "@/lib/analytics";

// Derived from the shared product catalog so the amount charged here always
// matches what's advertised on the Services page — previously this list was
// hand-duplicated with its own (drifted) prices.
const CHECKOUT_PRODUCTS = PRODUCTS.filter((p) => p.numericPrice);

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function validate(form) {
  const e = {};
  if (!form.firstName.trim()) e.firstName = "First name is required.";
  if (!form.lastName.trim()) e.lastName = "Last name is required.";
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    e.email = "A valid email address is required.";
  if (!form.phone.trim()) e.phone = "Phone / WhatsApp number is required.";
  else if (!isValidSAPhone(form.phone))
    e.phone = "Enter a valid South African number, e.g. 064 058 4229 or +27 64 058 4229.";
  return e;
}

function submitToPayFast(pfUrl, params) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = pfUrl;
  Object.entries(params).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
}

/* ── Service picker ─────────────────────────────── */
function ServicePicker({ onSelect }) {
  return (
    <div className="min-h-screen bg-bg py-14">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm no-underline hover:text-primary-dark mb-8"
        >
          <FaArrowLeft size={12} /> Back to Services
        </Link>

        <h1
          className="text-3xl lg:text-4xl font-extrabold text-primary-dark mb-3"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Choose a Service
        </h1>
        <p className="text-text-muted mb-10 max-w-xl">
          Select the package you want to pay for. You will be redirected to
          PayFast&apos;s secure payment portal to complete your purchase.
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {CHECKOUT_PRODUCTS.map((p) => {
            const isFeatured = p.badge === "Most Popular";
            const isFromPrice = p.price.startsWith("From ");
            return (
              <motion.button
                key={p.slug}
                type="button"
                variants={fadeUp}
                onClick={() => onSelect(p.slug)}
                whileHover={{ y: -4, boxShadow: isFeatured ? "0 12px 28px rgba(27,67,50,0.45)" : "0 10px 24px rgba(27,67,50,0.2)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className={`relative text-left rounded-2xl p-5 border-2 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                  isFeatured
                    ? "border-accent bg-linear-to-br from-primary-dark to-primary text-white"
                    : "border-primary/15 bg-white hover:border-primary/40 transition-colors duration-200"
                }`}
              >
                {p.badge && (
                  <span
                    className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-3 ${
                      isFeatured
                        ? "bg-accent text-primary-dark"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
                <p
                  className={`font-bold leading-snug mb-1 text-sm ${
                    isFeatured ? "text-white" : "text-primary-dark"
                  }`}
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {p.title}
                </p>
                <p className={`text-xs mb-3 ${isFeatured ? "text-white/80" : "text-text-muted"}`}>
                  {p.shortDescription}
                </p>
                <p
                  className={`text-xl font-extrabold mb-1 ${
                    isFeatured ? "text-accent" : "text-primary-dark"
                  }`}
                >
                  {isFromPrice ? p.price : formatZAR(p.numericPrice)}
                </p>
                {p.installment && (
                  <p className={`text-xs mb-1 ${isFeatured ? "text-white/85" : "text-text-muted"}`}>
                    or {p.installment.months} × {formatZAR(p.installment.amount)}/mo ({formatZAR(installmentTotal(p.installment))} total)
                  </p>
                )}
                {p.freeSupport && (
                  <p className={`text-xs mb-3 font-semibold ${isFeatured ? "text-accent" : "text-primary"}`}>
                    Includes 1 month free maintenance &amp; support
                  </p>
                )}
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold ${
                    isFeatured ? "text-accent" : "text-primary"
                  }`}
                >
                  Select &amp; Continue <FaArrowRight size={10} />
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-10 flex items-center justify-center gap-2 text-text-muted text-xs">
          <FaLock aria-hidden="true" />
          <span>
            Payments secured by <strong>PayFast</strong> · SSL Encrypted · ZAR
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Service not found ──────────────────────────── */
function ServiceNotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md bg-white rounded-2xl border border-primary/10 shadow-lg p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-amber-50 border-4 border-amber-200 flex items-center justify-center mx-auto mb-6">
          <FaExclamationTriangle size={28} className="text-amber-500" aria-hidden="true" />
        </div>
        <h1
          className="text-xl font-extrabold text-primary-dark mb-3"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          We couldn&apos;t find that service
        </h1>
        <p className="text-text-muted text-sm leading-relaxed mb-6">
          The link you followed may be out of date. Head back to Services to
          choose a current package, or message us directly if you&apos;re not sure.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-linear-to-r from-primary-dark to-primary-light text-white font-bold text-sm no-underline"
          >
            <FaArrowLeft size={12} /> Back to Services
          </Link>
          <a
            href="https://wa.me/27640584229?text=Hi%20Tishbite%2C%20I%20followed%20a%20checkout%20link%20but%20couldn%27t%20find%20the%20service.%20Can%20you%20help%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] text-primary-dark font-bold text-sm no-underline"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Checkout form ──────────────────────────────── */
function CheckoutForm({ product, initialPlan, onBack }) {
  const service = product.title;
  const rawPrice = product.numericPrice;
  const isFromPrice = product.price.startsWith("From ");
  const freeSupport = product.freeSupport;
  const installInfo = product.installment || null;

  const [paymentType, setPaymentType] = useState(
    initialPlan === "instalment" && installInfo ? "installment" : "once-off"
  );
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const displayAmount =
    paymentType === "installment" && installInfo ? installInfo.amount : rawPrice;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    trackEvent("begin_checkout", { slug: product.slug, payment_type: paymentType, value: displayAmount, currency: "ZAR" });
    try {
      const res = await fetch("/api/payments/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, serviceSlug: product.slug, paymentType }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to initiate payment.");
      }
      const { pfUrl, params } = await res.json();
      trackEvent("checkout_redirect_payfast", { slug: product.slug, payment_type: paymentType });
      submitToPayFast(pfUrl, params);
    } catch (err) {
      setApiError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-xl border bg-white text-text-dark text-sm placeholder-text-muted/60 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div className="min-h-screen bg-bg py-14">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">
          {/* ── Left: Order summary ── */}
          <aside>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm no-underline hover:text-primary-dark mb-6 bg-transparent border-0 cursor-pointer p-0"
            >
              <FaArrowLeft size={12} /> Change Service
            </button>

            <div className="bg-linear-to-br from-primary-dark to-primary rounded-2xl p-6 text-white sticky top-[calc(var(--nav-height)+1rem)]">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <FaCreditCard size={20} />
              </div>
              <h2
                className="text-lg font-extrabold mb-5"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Order Summary
              </h2>

              <div className="mb-4">
                <p className="text-white/85 text-xs uppercase tracking-wide mb-1">Service</p>
                <p className="font-bold text-sm leading-snug">{service}</p>
                {isFromPrice && (
                  <p className="text-white/85 text-xs mt-1.5 leading-relaxed">
                    Deposit / starting price — the final amount is scoped to your project.
                  </p>
                )}
                {freeSupport && (
                  <p className="text-accent text-xs mt-1.5 font-semibold">
                    Includes 1 month free maintenance &amp; support
                  </p>
                )}
              </div>

              {installInfo && (
                <div className="mb-4">
                  <p className="text-white/85 text-xs uppercase tracking-wide mb-2">
                    Payment Option
                  </p>
                  <div className="flex gap-2">
                    {["once-off", "installment"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPaymentType(type)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                          paymentType === type
                            ? "bg-accent text-primary-dark"
                            : "bg-white/10 text-white/80 hover:bg-white/20"
                        }`}
                      >
                        {type === "once-off" ? "Once-Off" : "Instalment"}
                      </button>
                    ))}
                  </div>
                  {paymentType === "installment" && (
                    <p className="text-white/85 text-xs mt-2">
                      {installInfo.months} monthly payments of {formatZAR(installInfo.amount)} each
                      {" "}({formatZAR(installmentTotal(installInfo))} total)
                    </p>
                  )}
                </div>
              )}

              <div className="border-t border-white/15 pt-4 mb-5">
                <p className="text-white/85 text-xs uppercase tracking-wide mb-1">
                  {paymentType === "installment" ? "Today's Payment" : "Total Amount"}
                </p>
                <p className="text-3xl font-extrabold text-accent">
                  {formatZAR(displayAmount)}
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-white/15">
                {["SSL Encrypted", "PayFast Secured", "South African Rand (ZAR)"].map((b) => (
                  <span key={b} className="flex items-center gap-2 text-xs text-white/80">
                    <FaCheckCircle size={10} className="text-accent shrink-0" />
                    {b}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 mt-5 text-white/85 text-xs pt-4 border-t border-white/15">
                <FaLock size={10} />
                <span>
                  Secured by <strong className="text-white/80">PayFast</strong>
                </span>
              </div>
            </div>
          </aside>

          {/* ── Right: Form ── */}
          <main className="bg-white rounded-2xl border border-primary/10 shadow-sm p-6 lg:p-8">
            <h1
              className="text-2xl font-extrabold text-primary-dark mb-1"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Your Details
            </h1>
            <p className="text-text-muted text-sm mb-6">
              Enter your details below to proceed to secure payment.
            </p>

            {apiError && (
              <div
                role="alert"
                className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
              >
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-text-dark mb-1.5"
                  >
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Your first name"
                    disabled={loading}
                    className={`${inputBase} ${errors.firstName ? "border-red-400 focus:ring-red-200" : "border-primary/20"}`}
                  />
                  {errors.firstName && (
                    <p role="alert" className="text-red-600 text-xs mt-1">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-text-dark mb-1.5"
                  >
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Your last name"
                    disabled={loading}
                    className={`${inputBase} ${errors.lastName ? "border-red-400 focus:ring-red-200" : "border-primary/20"}`}
                  />
                  {errors.lastName && (
                    <p role="alert" className="text-red-600 text-xs mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-text-dark mb-1.5"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={loading}
                  className={`${inputBase} ${errors.email ? "border-red-400 focus:ring-red-200" : "border-primary/20"}`}
                />
                {errors.email && (
                  <p role="alert" className="text-red-600 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-text-dark mb-1.5"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 064 058 4229 or +27 64 058 4229"
                  disabled={loading}
                  className={`${inputBase} ${errors.phone ? "border-red-400 focus:ring-red-200" : "border-primary/20"}`}
                />
                {errors.phone && (
                  <p role="alert" className="text-red-600 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                className="mt-2 w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-linear-to-r from-primary-dark to-primary-light text-white font-bold text-base disabled:opacity-60 disabled:cursor-not-allowed"
                whileHover={loading ? {} : { y: -3, boxShadow: "0 10px 24px rgba(27,67,50,0.4)" }}
                whileTap={loading ? {} : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Redirecting to PayFast...
                  </>
                ) : (
                  <>
                    <FaLock size={14} />
                    Pay {formatZAR(displayAmount)} Securely
                  </>
                )}
              </motion.button>

              <p className="text-text-muted text-xs text-center leading-relaxed">
                By proceeding, you agree to our terms. Payments are processed
                securely by PayFast. You will be redirected to their payment portal.
              </p>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ─────────────────────────────────── */
export default function CheckoutPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramSlug = searchParams.get("service");
  const paramPlan = searchParams.get("plan");

  const [selectedSlug, setSelectedSlug] = useState(paramSlug || null);

  if (!selectedSlug) {
    return (
      <ServicePicker
        onSelect={(slug) => {
          setSelectedSlug(slug);
          router.replace(`/checkout?service=${encodeURIComponent(slug)}`);
        }}
      />
    );
  }

  const product = getProductBySlug(selectedSlug);
  if (!product || !product.numericPrice) {
    return <ServiceNotFound />;
  }

  return (
    <CheckoutForm
      product={product}
      initialPlan={paramPlan}
      onBack={() => {
        setSelectedSlug(null);
        router.replace("/checkout");
      }}
    />
  );
}
