"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { FREE_AUDIT_LABEL, FREE_AUDIT_HREF } from "@/lib/cta";
import { trackEvent } from "@/lib/analytics";

const HIDDEN_ON = ["/checkout", "/thank-you"];

export default function MobileStickyBar() {
  const pathname = usePathname();
  if (HIDDEN_ON.some((path) => pathname?.startsWith(path))) return null;

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 py-3 flex gap-3"
      style={{
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderTop: "1px solid rgba(27,67,50,0.09)",
        boxShadow: "0 -6px 28px rgba(27,67,50,0.11)",
      }}
      initial={{ y: 88 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 26, delay: 1.8 }}
    >
      <Link
        href={FREE_AUDIT_HREF}
        className="flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-xl text-sm no-underline text-white"
        style={{ background: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)" }}
      >
        {FREE_AUDIT_LABEL}
        <FaArrowRight size={11} aria-hidden="true" />
      </Link>
      <motion.a
        href="https://wa.me/27640584229?text=Hello%20Tishbite%20Digital,%20I%20am%20interested%20in%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        onClick={() => trackEvent("whatsapp_click", { placement: "sticky-bar" })}
        className="flex items-center justify-center gap-1.5 text-primary-dark font-bold py-3 px-4 rounded-xl text-sm no-underline whitespace-nowrap"
        style={{ background: "#25d366" }}
        whileHover={{ backgroundColor: "#1db954" }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        <FaWhatsapp size={18} aria-hidden="true" />
        WhatsApp us
      </motion.a>
    </motion.div>
  );
}
