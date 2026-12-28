"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaBullhorn, FaCode, FaSearch, FaCogs, FaPaintBrush,
  FaArrowRight, FaMapMarkerAlt, FaCalendarCheck, FaShieldAlt, FaCheckCircle,
} from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section, { SectionHeading } from "@/components/Section";
import Card, { CardMuted } from "@/components/Card";
import { SERVICES } from "@/lib/services";
import { formatZAR } from "@/lib/products";

const spring = { type: "spring", stiffness: 120, damping: 18 };
const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: spring } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };
const VIEW = { once: true, amount: 0.12 };

/* ── Icon mapping, same rules as the rest of the site's service UI ── */
const ICON_MAP = [
  { matcher: /brand/i,                            icon: FaPaintBrush },
  { matcher: /(market|social|ads?|promotion)/i,   icon: FaBullhorn   },
  { matcher: /(web|website|develop|design|app)/i, icon: FaCode       },
  { matcher: /(seo|search|traffic|ranking)/i,      icon: FaSearch     },
  { matcher: /(autom|crm|system|ops|process)/i,   icon: FaCogs       },
];
const getServiceIcon = (s) => ICON_MAP.find(({ matcher }) => matcher.test(s.title))?.icon || FaCode;

const HERO_FEATURES = [
  { Icon: FaMapMarkerAlt,  label: "Serving South Africa & Worldwide" },
  { Icon: FaCalendarCheck, label: "Instalment Plans"            },
  { Icon: FaShieldAlt,     label: "1 Month Free Support on Growth Bundles" },
  { Icon: FaCheckCircle,   label: "Results Focused"             },
];

export default function ServicesPageContent() {
  return (
    <>
      <PageHeader
        title="Website Design, SEO & Digital Marketing Services in South Africa"
        subtitle="Seven core services — pick one, or combine them into a growth package. Every price below is real."
        background="light"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      {/* ── Intro + feature chips ── */}
      <Section surface="light" dividerNext="tint">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW}
          className="max-w-3xl"
        >
          <motion.p variants={fadeUp} className="text-text-muted text-base leading-relaxed mb-6">
            We help small businesses and new entrepreneurs in South Africa and worldwide get found online and turn
            that visibility into real enquiries — through websites, SEO, Google visibility, WhatsApp,
            branding, custom software and digital marketing. Every service below links through to a
            full breakdown of what&apos;s included and what it costs.
          </motion.p>
          <motion.div variants={stagger} className="flex flex-wrap gap-3">
            {HERO_FEATURES.map(({ Icon, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="flex items-center gap-2 bg-primary/8 border border-primary/15 rounded-lg px-3 py-2 text-sm font-semibold text-primary-dark"
              >
                <Icon className="text-primary shrink-0" aria-hidden="true" />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* ── 7 service cards ── */}
      <Section surface="tint" dividerNext="break">
        <SectionHeading kicker="Our Services">Seven ways we help you grow</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = getServiceIcon(service);
            return (
              <Card key={service.slug} variant="service" icon={Icon} index={i}>
                <h3 className="font-bold text-primary-dark text-base mb-2">{service.title}</h3>
                <CardMuted className="mb-4">{service.shortSummary}</CardMuted>
                <p className="text-sm font-bold text-primary mb-4">
                  {service.priceFrom ? `From ${formatZAR(service.priceFrom.amount)}` : "Quote on request"}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary no-underline"
                >
                  Read More <FaArrowRight size={10} />
                </Link>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* ── CTA to /pricing ── */}
      <Section surface="break">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-xl lg:text-2xl font-bold text-primary-dark mb-1"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Want to combine a few of these?
            </h3>
            <p className="text-primary-dark/80 text-sm m-0">
              See every price, growth bundle and instalment option in one place.
            </p>
          </div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="shrink-0">
            <Link
              href="/pricing"
              className="flex items-center gap-2 bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl text-sm no-underline whitespace-nowrap"
            >
              See Full Pricing <FaArrowRight size={11} />
            </Link>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
