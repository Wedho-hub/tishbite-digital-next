"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  FaArrowRight, FaArrowLeft, FaCalendarCheck, FaShieldAlt, FaCheckCircle, FaWhatsapp,
} from "react-icons/fa";
import { PAGE_HEADER_BG } from "@/components/PageHeader";
import TypedText from "@/components/TypedText";
import Section, { SectionHeading } from "@/components/Section";
import Card from "@/components/Card";
import CurrencyToggle from "@/components/CurrencyToggle";
import { useCurrencyToggle } from "@/hooks/useCurrencyToggle";
import { PRODUCTS, installmentTotal } from "@/lib/products";
import { getPrimaryServiceForProduct } from "@/lib/services";
import { FREE_AUDIT_LABEL, FREE_AUDIT_HREF } from "@/lib/cta";

// Same code-splitting rationale as ServicesPageContent — react-markdown
// only loads on pages that actually render markdown.
const ReactMarkdown = dynamic(() => import("react-markdown"));

const VIEW = { once: true, amount: 0.12 };

export default function ServiceDetailContent({ product, rate }) {
  const router = useRouter();
  const { currency, setCurrency, formatAmount, formatPrice } = useCurrencyToggle(rate);

  const goCheckout = () => router.push(`/checkout?service=${encodeURIComponent(product.slug)}`);
  const canCheckout = Boolean(product.numericPrice);
  const primaryService = getPrimaryServiceForProduct(product.slug);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      {/* ── Hero (dark) ── */}
      <Section surface="dark" dividerNext="light" className={PAGE_HEADER_BG}>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link href="/services" className="text-white/70 hover:text-white no-underline inline-flex items-center gap-1.5">
            <FaArrowLeft size={10} aria-hidden="true" /> All Services
          </Link>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-2xl">
            {product.badge && (
              <span className="inline-block mb-3 text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-accent text-primary-dark">
                {product.badge}
              </span>
            )}
            <h1
              aria-label={product.title}
              className="text-3xl lg:text-5xl font-extrabold text-white leading-tight mb-4"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <TypedText text={product.title} />
            </h1>
            <p className="text-white/85 text-base leading-relaxed mb-6">
              {product.shortDescription}
            </p>
            {primaryService && (
              <p className="text-sm mb-6">
                <Link
                  href={`/services/${primaryService.slug}`}
                  className="inline-flex items-center gap-1.5 text-accent font-semibold no-underline hover:underline"
                >
                  Full guide: {primaryService.h1} <FaArrowRight size={10} aria-hidden="true" />
                </Link>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {canCheckout ? (
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={goCheckout}
                  className="inline-flex items-center gap-2 bg-accent text-primary-dark font-bold px-5 py-3 rounded-xl text-sm"
                >
                  Pay Now <FaArrowRight size={11} />
                </motion.button>
              ) : (
                <Link
                  href={`/contact?service=${encodeURIComponent(product.slug)}`}
                  className="inline-flex items-center gap-2 bg-accent text-primary-dark font-bold px-5 py-3 rounded-xl text-sm no-underline"
                >
                  Enquire <FaArrowRight size={11} />
                </Link>
              )}
              <Link
                href="/call"
                className="inline-flex items-center gap-2 border border-white/25 text-white font-bold px-5 py-3 rounded-xl text-sm no-underline hover:bg-white/10 transition-colors"
              >
                Book a Free Call
              </Link>
              <a
                href={`https://wa.me/27640584229?text=${encodeURIComponent(`Hi Tishbite, I have a question about ${product.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white font-semibold px-3 py-3 rounded-xl text-sm no-underline"
              >
                <FaWhatsapp size={16} /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-white/6 border border-white/10 rounded-2xl p-6 w-full lg:w-80 shrink-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-white/60">Pricing</p>
              <CurrencyToggle currency={currency} onChange={setCurrency} dark />
            </div>
            <p className="text-3xl font-extrabold text-accent mb-1">
              {formatPrice(product.price)}
            </p>
            {product.installment && (
              <p className="text-xs text-white/70 mb-2">
                or {product.installment.months} × {formatAmount(product.installment.amount)}/month
                {" "}({formatAmount(installmentTotal(product.installment))} total)
              </p>
            )}
            {product.timeline && (
              <p className="flex items-center gap-1.5 text-xs text-white/70 mb-2">
                <FaCalendarCheck className="shrink-0" aria-hidden="true" /> {product.timeline}
              </p>
            )}
            {product.freeSupport && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                <FaShieldAlt className="shrink-0" aria-hidden="true" /> 1 month free maintenance &amp; support
              </p>
            )}
            <p className="text-white/50 text-xs mt-4 pt-4 border-t border-white/15">
              Checkout is charged in South African Rand (ZAR). USD is shown for reference only.
            </p>
          </div>
        </div>
      </Section>

      {/* ── Details (light) ── */}
      <Section surface="light" dividerNext="tint">
        <SectionHeading>What this service covers</SectionHeading>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.6 }}
          className="prose prose-sm sm:prose-base max-w-3xl prose-strong:text-text-dark prose-li:text-text-muted"
        >
          <ReactMarkdown>{product.blueprint}</ReactMarkdown>
        </motion.div>
      </Section>

      {/* ── Related services (tint) ── */}
      <Section surface="tint" dividerNext="dark">
        <SectionHeading kicker="Pair It With">Other services you might need</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {related.map((p, i) => (
            <Card key={p.slug} variant="service" index={i}>
              <h3 className="font-bold text-sm text-primary-dark mb-1.5 leading-snug">{p.title}</h3>
              <p className="text-xs text-text-muted leading-relaxed mb-3">{p.shortDescription}</p>
              <Link
                href={`/services/${p.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold no-underline text-primary hover:text-primary-dark"
              >
                Learn more <FaArrowRight size={10} />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── Closing CTA (dark) ── */}
      <Section surface="dark">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2
              className="text-xl lg:text-2xl font-bold text-white mb-1"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Not sure if this is the right fit?
            </h2>
            <p className="text-white/85 text-sm">
              Get a free audit and we&apos;ll tell you honestly what you need.
            </p>
          </div>
          <Link
            href={FREE_AUDIT_HREF}
            className="shrink-0 inline-flex items-center gap-2 bg-accent text-primary-dark font-bold px-6 py-3 rounded-xl no-underline whitespace-nowrap"
          >
            {FREE_AUDIT_LABEL} <FaCheckCircle size={14} />
          </Link>
        </div>
      </Section>
    </>
  );
}
