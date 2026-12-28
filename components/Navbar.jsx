"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaArrowRight, FaChevronDown } from "react-icons/fa";
import { FREE_AUDIT_LABEL, FREE_AUDIT_HREF } from "@/lib/cta";
import { SERVICES } from "@/lib/services";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { label: "Services", dropdown: true },
  { href: "/pricing", label: "Pricing" },
  { href: "/projects", label: "Projects" },
  { href: "/store", label: "Store" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_LINKS = [
  { href: "/services", label: "All Services" },
  ...SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
];

const PHONE = { href: "tel:+27640584229", number: "+27 64 058 4229" };

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const togglerRef = useRef(null);
  const servicesMenuRef = useRef(null);

  // Close the menu on route change — adjusted during render (React's own
  // pattern for "reset state when a prop changes") rather than in an
  // effect, so it doesn't cost an extra commit.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  // Desktop Services dropdown: close on an outside click, since it opens
  // on click (not just hover) to stay usable for keyboard/touch users too.
  useEffect(() => {
    if (!servicesOpen) return;
    const handler = (e) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [servicesOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    togglerRef.current?.focus();
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key !== "Escape") return;
      if (menuOpen) closeMenu();
      if (servicesOpen) setServicesOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [menuOpen, servicesOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navBg = isScrolled
    ? "rgba(12,26,18,0.97)"
    : "rgba(15,32,22,0.88)";

  return (
    <>
      <nav
        className="on-dark fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
        style={{ background: navBg, backdropFilter: "blur(20px)" }}
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 max-w-7xl">

          {/* ─── Desktop ─── */}
          <div className="hidden lg:flex items-center h-19 gap-6">

            {/* Logo */}
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="shrink-0">
              <Link href="/" className="shrink-0 flex items-center gap-2.5 no-underline group">
                <Image
                  src="/assets/tishbiteIcon.png"
                  alt="Tishbite Digital"
                  width={1172}
                  height={1044}
                  priority
                  className="h-11 w-auto drop-shadow-sm"
                />
                <span className="text-white font-bold text-base leading-tight">
                  Tishbite Digital
                  <span className="block text-accent/70 font-normal text-xs group-hover:text-accent transition-colors duration-200">
                    Growing Together
                  </span>
                </span>
              </Link>
            </motion.div>

            {/* Nav links — underline slides in via <span> */}
            <ul className="flex flex-1 justify-center gap-0.5 list-none m-0 p-0">
              {NAV_LINKS.map((link) => {
                if (link.dropdown) {
                  const isActive = pathname.startsWith("/services");
                  return (
                    <li key={link.label} className="relative" ref={servicesMenuRef}>
                      <button
                        type="button"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        aria-haspopup="true"
                        aria-expanded={servicesOpen}
                        className={`flex items-center gap-1.5 px-2.5 xl:px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                          isActive
                            ? "text-accent bg-white/10"
                            : "text-white/80 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {link.label}
                        <FaChevronDown
                          className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                          size={10}
                          aria-hidden="true"
                        />
                      </button>
                      {servicesOpen && (
                        <div
                          role="menu"
                          className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-white/10 bg-[#0f2016] shadow-2xl py-2 overflow-hidden"
                        >
                          {SERVICE_LINKS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              role="menuitem"
                              onClick={() => setServicesOpen(false)}
                              className={`block px-4 py-2.5 text-sm no-underline transition-colors ${
                                pathname === item.href
                                  ? "text-accent bg-white/10"
                                  : "text-white/75 hover:text-white hover:bg-white/10"
                              } ${item.href === "/services" ? "font-bold border-b border-white/10 mb-1" : "font-medium"}`}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                }

                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <motion.div
                      whileHover="hover"
                      initial="rest"
                      animate={isActive ? "hover" : "rest"}
                    >
                      <Link
                        href={link.href}
                        className={`relative block px-2.5 xl:px-4 py-2 rounded-lg text-sm font-semibold no-underline transition-colors duration-200 ${
                          isActive
                            ? "text-accent bg-white/10"
                            : "text-white/80 hover:text-white hover:bg-white/10"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                        <motion.span
                          aria-hidden="true"
                          className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-accent block"
                          variants={{
                            rest: { scaleX: 0, originX: 0 },
                            hover: { scaleX: 1, originX: 0 },
                          }}
                          transition={{ duration: 0.2 }}
                        />
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            {/* Audit CTA + Phone */}
            <div className="flex items-center gap-3 shrink-0">
              <motion.a
                href={PHONE.href}
                aria-label={`Call Tishbite Digital on ${PHONE.number}`}
                className="hidden xl:flex items-center gap-2 text-white/80 hover:text-white font-semibold text-sm px-2 no-underline"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <FaPhoneAlt size={12} />
                {PHONE.number}
              </motion.a>

              <motion.div
                whileHover={{ y: -2, boxShadow: "0 6px 18px rgba(244,201,93,0.55)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <Link
                  href={FREE_AUDIT_HREF}
                  className="flex items-center gap-2 bg-accent text-primary-dark font-bold text-sm px-3.5 py-2 rounded-lg no-underline whitespace-nowrap"
                >
                  {FREE_AUDIT_LABEL}
                  <FaArrowRight size={11} aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ─── Mobile header ─── */}
          <div className="flex lg:hidden flex-col py-2">
            {/* Top row: phone */}
            <div className="flex items-center justify-end mb-2">
              <motion.a
                href={PHONE.href}
                aria-label={`Call Tishbite Digital on ${PHONE.number}`}
                className="flex items-center gap-1.5 text-accent font-bold text-sm no-underline"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPhoneAlt size={12} />
                {PHONE.number}
              </motion.a>
            </div>

            {/* Logo + Hamburger */}
            <div className="flex items-center justify-between">
              <motion.div whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                <Link href="/" className="flex items-center gap-2 no-underline group">
                  <Image
                    src="/assets/tishbiteIcon.png"
                    alt="Tishbite Digital"
                    width={1172}
                    height={1044}
                    priority
                    className="h-10 w-auto drop-shadow-sm"
                  />
                  <span className="text-white font-bold text-sm leading-tight">
                    Tishbite Digital
                    <span className="block text-accent/70 font-normal text-xs group-hover:text-accent transition-colors duration-200">
                      Growing Together
                    </span>
                  </span>
                </Link>
              </motion.div>

              <motion.button
                ref={togglerRef}
                type="button"
                className="flex flex-col gap-1.25 p-2 rounded-lg hover:bg-white/10 transition-colors"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-controls="mobile-nav-menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
                whileTap={{ scale: 0.88 }}
              >
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                    menuOpen ? "rotate-45 translate-y-1.75" : ""
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                    menuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                    menuOpen ? "-rotate-45 -translate-y-1.75" : ""
                  }`}
                />
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── Mobile menu ─── */}
      <div
        id="mobile-nav-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
        {...(!menuOpen ? { inert: true } : {})}
        className={`on-dark fixed inset-0 top-(--nav-height-mobile) z-40 lg:hidden overflow-y-auto overscroll-contain transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(11,22,15,0.97)", backdropFilter: "blur(12px)" }}
      >
        <div className="p-6 pb-28 max-w-sm mx-auto">
          <ul className="list-none m-0 p-0 space-y-1">
            {NAV_LINKS.map((link) => {
              if (link.dropdown) {
                const isActive = pathname.startsWith("/services");
                return (
                  <li key={link.label}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-submenu"
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-lg font-semibold border-l-[3px] transition-colors duration-200 ${
                        isActive
                          ? "text-accent bg-white/10 border-accent"
                          : "text-white/80 hover:text-white hover:bg-white/10 border-transparent hover:border-accent/60"
                      }`}
                    >
                      {link.label}
                      <FaChevronDown
                        className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        size={14}
                        aria-hidden="true"
                      />
                    </motion.button>
                    {mobileServicesOpen && (
                      <ul id="mobile-services-submenu" className="list-none m-0 pl-4 mt-1 space-y-1">
                        {SERVICE_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeMenu}
                              className={`block px-4 py-2.5 rounded-lg text-base no-underline transition-colors duration-200 ${
                                pathname === item.href
                                  ? "text-accent bg-white/10"
                                  : "text-white/70 hover:text-white hover:bg-white/10"
                              } ${item.href === "/services" ? "font-bold" : "font-medium"}`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <motion.div
                    whileHover={isActive ? {} : { x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-lg font-semibold no-underline border-l-[3px] transition-colors duration-200 ${
                        isActive
                          ? "text-accent bg-white/10 border-accent"
                          : "text-white/80 hover:text-white hover:bg-white/10 border-transparent hover:border-accent/60"
                      }`}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          <motion.a
            href={PHONE.href}
            className="mt-6 flex items-center justify-center gap-2 bg-accent text-primary-dark font-bold py-3.5 rounded-xl text-base no-underline"
            whileHover={{ y: -3, boxShadow: "0 8px 22px rgba(244,201,93,0.55)" }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <FaPhoneAlt />
            {PHONE.number}
          </motion.a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 top-(--nav-height-mobile) z-30 lg:hidden cursor-default"
          aria-label="Close menu"
          onClick={closeMenu}
          tabIndex={-1}
        />
      )}
    </>
  );
}
