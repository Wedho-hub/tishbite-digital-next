"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaGlobe,
} from "react-icons/fa";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { PAGE_HEADER_BG } from "@/components/PageHeader";
import TypedText from "@/components/TypedText";
import Section, { SectionHeading } from "@/components/Section";
import Card, { CardMuted } from "@/components/Card";
import { getProductByTitle, formatZAR, installmentTotal } from "@/lib/products";
import { getServiceBySlug } from "@/lib/services";
import { FREE_AUDIT_LABEL, FREE_AUDIT_HREF } from "@/lib/cta";

const WA_BASE = "https://wa.me/27640584229?text=";

/**
 * One reusable template for every /services/<slug> page. The page's own
 * server component (app/services/<slug>/page.js) resolves metadata,
 * JSON-LD, and any DB-backed related projects/posts, then renders this
 * with that data as props — this component itself stays presentation-only.
 */
export default function ServicePageTemplate({ service, relevantProjects = [], relatedPosts = [] }) {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  const waHref = `${WA_BASE}${encodeURIComponent(service.whatsappText)}`;
  const relatedBundleProducts = service.relatedBundles
    .map((title) => getProductByTitle(title))
    .filter(Boolean);
  const relatedServiceEntries = service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean);
  const hasProjects = relevantProjects.length > 0;
  const hasRelated = relatedServiceEntries.length > 0 || relatedPosts.length > 0;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* ── Hero ── */}
      <Section surface="dark" texture dividerNext="tint" className={PAGE_HEADER_BG}>
        <div className="max-w-3xl">
          <p className="inline-flex self-start items-center px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-accent font-extrabold text-xs uppercase tracking-wider mb-4">
            Serving South Africa & Worldwide
          </p>
          <h1
            aria-label={service.h1}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <TypedText text={service.h1} />
          </h1>
          <div className="text-white/85 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl space-y-3">
            {service.intro.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)} className="m-0">{para}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent text-primary-dark font-bold px-5 py-3 rounded-xl text-sm no-underline"
              whileHover={{ y: -2, boxShadow: "0 8px 22px rgba(244,201,93,0.5)" }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <FaWhatsapp size={16} /> Chat on WhatsApp
            </motion.a>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link
                href={FREE_AUDIT_HREF}
                className="flex items-center gap-2 border border-white/30 text-white font-bold px-5 py-3 rounded-xl text-sm no-underline"
              >
                {FREE_AUDIT_LABEL} <FaArrowRight size={11} />
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── The problem ── */}
      <Section surface="tint" dividerNext="light">
        <SectionHeading kicker="The Problem">What this solves</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.problems.map((p, i) => (
            <Card key={p.title} variant="info" index={i}>
              <h3 className="font-bold text-primary-dark text-base mb-2">{p.title}</h3>
              <CardMuted>{p.body}</CardMuted>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── What's included ── */}
      <Section surface="light" dividerNext="break">
        <SectionHeading kicker="What's Included">Everything you get</SectionHeading>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-text-muted leading-relaxed">
              <FaCheckCircle className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── How we work ── */}
      <Section surface="break" dividerNext="dark">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <SectionHeading kicker="Our Process">How we work</SectionHeading>
            <div className="text-primary-dark/80 text-sm leading-relaxed space-y-3">
              {service.howWeWork.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)} className="m-0">{para}</p>
              ))}
            </div>
          </div>
          <Link
            href="/how-we-work"
            className="shrink-0 flex items-center gap-2 bg-primary-dark text-white font-bold px-5 py-3 rounded-xl text-sm no-underline whitespace-nowrap"
          >
            See How We Work <FaArrowRight size={11} />
          </Link>
        </div>
      </Section>

      {/* ── Pricing ── */}
      <Section surface="dark" texture dividerNext={hasProjects ? "light" : "tint"}>
        <SectionHeading kicker="Pricing">
          {service.priceFrom ? `From ${formatZAR(service.priceFrom.amount)}` : "Quote on request"}
        </SectionHeading>
        {service.priceNote && <p className="text-white/70 text-sm max-w-2xl mb-6 -mt-6">{service.priceNote}</p>}
        {relatedBundleProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedBundleProducts.map((p, i) => (
              <Card key={p.slug} variant="product" index={i}>
                <p className="text-accent font-bold text-sm mb-1">{p.price}</p>
                {p.installment && (
                  <p className="text-white/50 text-xs mb-2">
                    or {p.installment.months} × {formatZAR(p.installment.amount)}/mo (
                    {formatZAR(installmentTotal(p.installment))} total)
                  </p>
                )}
                <h3 className="font-bold text-white text-sm mb-2">{p.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{p.shortDescription}</p>
              </Card>
            ))}
          </div>
        )}
        <div className="mt-8">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 bg-accent text-primary-dark font-bold px-5 py-3 rounded-xl text-sm no-underline"
          >
            See Full Pricing &amp; Payment Options <FaArrowRight size={11} />
          </Link>
        </div>
      </Section>

      {/* ── Relevant projects ── */}
      {hasProjects && (
        <Section surface="light" dividerNext="tint">
          <SectionHeading kicker="Our Work">Relevant projects</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relevantProjects.map((project, i) => (
              <Reveal key={project._id} variant="up" index={i}>
                <div className="rounded-2xl overflow-hidden border border-primary/8 bg-white shadow-sm">
                  <div className="relative aspect-16/10">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-primary-dark text-sm mb-2">{project.title}</h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary no-underline"
                      >
                        <FaGlobe size={11} /> Visit Live Site <FaArrowRight size={9} />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* ── FAQs ── */}
      <Section surface="tint" dividerNext={hasRelated ? "light" : "break"}>
        <SectionHeading kicker="FAQs">Questions about {service.title.toLowerCase()}</SectionHeading>
        <div className="max-w-3xl space-y-3">
          {service.faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={faq.q} className="bg-white border border-primary/10 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-semibold text-primary-dark text-sm"
                >
                  {faq.q}
                  <FaChevronDown
                    className={`shrink-0 text-primary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    size={12}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm text-text-muted leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── Related services + blog posts ── */}
      {hasRelated && (
        <Section surface="light" dividerNext="break">
          <SectionHeading kicker="Keep Exploring">Related services &amp; reading</SectionHeading>
          <div className="flex flex-wrap gap-3">
            {relatedServiceEntries.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/8 border border-primary/15 text-primary-dark text-sm font-semibold no-underline hover:border-primary/40"
              >
                {s.title} <FaArrowRight size={10} />
              </Link>
            ))}
            {relatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent/15 border border-accent/30 text-[#8a6500] text-sm font-semibold no-underline hover:border-accent/60"
              >
                Read: {post.title} <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* ── Final CTA ── */}
      <Section surface="break">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-xl lg:text-2xl font-bold text-primary-dark mb-1"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Ready to talk about {service.title.toLowerCase()}?
            </h3>
            <p className="text-primary-dark/80 text-sm m-0">
              Message us on WhatsApp or request a free Website &amp; SEO audit — no obligation.
            </p>
          </div>
          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl text-sm no-underline whitespace-nowrap"
            whileHover={{ y: -2, boxShadow: "0 10px 24px rgba(27,67,50,0.35)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <FaWhatsapp size={16} /> Chat on WhatsApp
          </motion.a>
        </div>
      </Section>
    </>
  );
}
