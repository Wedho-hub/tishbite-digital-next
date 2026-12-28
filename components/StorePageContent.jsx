"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaTimes, FaWhatsapp } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import { STORE_CATEGORIES, DEFAULT_STORE_CATEGORY } from "@/lib/storeCategories";

const FALLBACK_IMAGE = "/assets/tishbiteHero.png";

const getImageUrl = (laptop) => laptop.images?.[0] || FALLBACK_IMAGE;

const getCategory = (laptop) => laptop.category || DEFAULT_STORE_CATEGORY;

const ALL = "All";

const formatPrice = (price) => `R${Number(price || 0).toLocaleString("en-ZA")}`;

const whatsAppHref = (laptop) =>
  `https://wa.me/27640584229?text=${encodeURIComponent(
    `Hi Tishbite, I'm interested in the ${laptop.title} (${formatPrice(laptop.price)}). Is it still available?`
  )}`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function LaptopCard({ laptop, layoutId, isOpen, onOpen }) {
  const imageUrl = getImageUrl(laptop);
  const isSold = laptop.status === "sold";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.015 }}
      layoutId={layoutId}
      style={{ visibility: isOpen ? "hidden" : "visible" }}
      className="group relative flex flex-col bg-white rounded-2xl border border-primary/8 shadow-sm hover:shadow-xl overflow-hidden transition-shadow duration-300"
    >
      {/* Whole-card click target for the detail modal — the WhatsApp link
          below needs its own click, so this sits behind it (z-0) rather
          than wrapping it in a <button> (invalid: a link can't nest in one). */}
      <button
        type="button"
        onClick={() => onOpen(laptop)}
        aria-haspopup="dialog"
        aria-label={`View details for ${laptop.title}`}
        className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      />

      <div className={`relative z-10 aspect-16/10 overflow-hidden pointer-events-none ${isSold ? "opacity-60" : ""}`}>
        <Image
          src={imageUrl}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      {isSold && (
        <span className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-red-600 text-white font-bold text-xs pointer-events-none">
          SOLD
        </span>
      )}

      <div className="relative z-10 flex flex-col flex-1 p-6 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/8 border border-primary/15 rounded-full px-2.5 py-1 self-start mb-2">
          {laptop.condition || "Used"}
        </span>
        <h3
          className="font-bold text-primary-dark text-base leading-snug mb-2"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {laptop.title}
        </h3>
        <p className={`text-lg font-extrabold ${isSold ? "line-through text-text-muted" : "text-primary-dark"}`}>
          {formatPrice(laptop.price)}
        </p>
        {isSold ? (
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-text-muted">
            Sold
          </span>
        ) : (
          <a
            href={whatsAppHref(laptop)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 pointer-events-auto mt-4 inline-flex items-center gap-1.5 w-fit text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg px-3 py-2 transition-colors duration-200"
          >
            <FaWhatsapp size={12} /> WhatsApp Me
          </a>
        )}
      </div>
    </motion.div>
  );
}

function LaptopModal({ laptop, layoutId, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const images = laptop.images?.length > 0 ? laptop.images : [FALLBACK_IMAGE];
  const [activeImage, setActiveImage] = useState(images[0]);
  const isSold = laptop.status === "sold";
  const titleId = `laptop-modal-title-${laptop._id || laptop.title}`;

  return (
    <motion.div
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-primary-dark/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        layoutId={layoutId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close and return to the store"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 16 }}
          whileHover={{ scale: 1.12, rotate: 90, backgroundColor: "#dc2626" }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary-dark text-white flex items-center justify-center shadow-lg"
        >
          <FaTimes size={15} />
        </motion.button>

        <div className={`relative h-64 sm:h-80 shrink-0 ${isSold ? "opacity-60" : ""}`}>
          <Image
            src={activeImage}
            alt={laptop.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 700px"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary-dark/75 via-primary-dark/10 to-transparent" />
          <h2
            id={titleId}
            className="absolute bottom-5 left-6 right-6 text-white text-2xl sm:text-3xl font-extrabold leading-tight"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {laptop.title}
          </h2>
          {isSold && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-600 text-white font-bold text-xs">
              SOLD
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 px-6 sm:px-8 pt-4 overflow-x-auto">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(src)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-colors duration-200 ${
                  activeImage === src ? "border-primary" : "border-transparent"
                }`}
              >
                <Image src={src} alt={`${laptop.title} photo ${i + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 sm:p-8 overflow-y-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/8 border border-primary/15 rounded-full px-2.5 py-1 mb-3">
            {laptop.condition || "Used"}
          </span>
          <p className={`text-2xl font-extrabold mb-4 ${isSold ? "line-through text-text-muted" : "text-primary-dark"}`}>
            {formatPrice(laptop.price)}
          </p>
          {laptop.specs && (
            <p className="whitespace-pre-line text-sm text-text-muted leading-relaxed mb-6">{laptop.specs}</p>
          )}

          {isSold ? (
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0f2016]/5 text-text-muted font-bold text-sm">
              Sold
            </span>
          ) : (
            <motion.a
              href={whatsAppHref(laptop)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-linear-to-r from-primary-dark to-primary-light text-white font-bold text-sm no-underline"
              whileHover={{ y: -3, boxShadow: "0 10px 24px rgba(27,67,50,0.4)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <FaWhatsapp size={15} /> WhatsApp Me
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function StorePageContent({ initialLaptops = [] }) {
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState(ALL);

  // Only categories with something in them, so a filter never leads nowhere.
  const usedCategories = STORE_CATEGORIES.filter((name) =>
    initialLaptops.some((laptop) => getCategory(laptop) === name)
  );
  const visibleLaptops =
    category === ALL ? initialLaptops : initialLaptops.filter((laptop) => getCategory(laptop) === category);

  const keyOf = (laptop) => laptop._id || laptop.title;
  const selectedKey = selected ? keyOf(selected) : null;

  return (
    <>
      <PageHeader
        title="Tech Gadgets for Sale"
        subtitle="Quality tech gadgets at fair prices. Message us on WhatsApp to check availability."
      />

      <section className="py-14 bg-bg" role="region" aria-labelledby="store-heading">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="mb-10"
          >
            <h2
              id="store-heading"
              className="text-3xl font-extrabold text-primary-dark mb-2"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Available Gadgets
            </h2>
            <p className="text-text-muted text-base max-w-xl">
              Click any listing for full specs and photos. Message us on WhatsApp to close the sale.
            </p>
          </motion.div>

          {usedCategories.length > 1 && (
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 mb-8">
              {[ALL, ...usedCategories].map((name) => {
                const active = category === name;
                const count =
                  name === ALL
                    ? initialLaptops.length
                    : initialLaptops.filter((laptop) => getCategory(laptop) === name).length;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setCategory(name)}
                    aria-pressed={active}
                    className={`px-4 py-2.5 rounded-full border text-sm font-bold transition-colors duration-200 ${
                      active
                        ? "bg-primary-dark border-primary-dark text-white"
                        : "bg-white border-primary/20 text-primary-dark hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    {name} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {initialLaptops.length === 0 ? (
            <p className="text-text-muted text-base text-center py-16">
              No gadgets listed yet — check back soon!
            </p>
          ) : (
            // Keyed by category so the reveal animation runs again for each
            // filter; without it, cards added later would stay invisible.
            <motion.div
              key={category}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
            >
              {visibleLaptops.map((laptop) => {
                const key = keyOf(laptop);
                return (
                  <LaptopCard
                    key={key}
                    laptop={laptop}
                    layoutId={`laptop-card-${key}`}
                    isOpen={selectedKey === key}
                    onOpen={setSelected}
                  />
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <LaptopModal
            laptop={selected}
            layoutId={`laptop-card-${selectedKey}`}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
