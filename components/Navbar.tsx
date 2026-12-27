"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useBooking } from "@/context/BookingContext";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, Phone, PhoneCall, Star, CalendarCheck, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { trackConversion } from "@/lib/gtag";

const navLinks: { href: string; label: string; highlight?: boolean }[] = [
  { href: "/", label: "Home" },
  { href: "/grooming", label: "Grooming" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { count } = useBooking();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="announcement-bar fixed top-0 left-0 w-full z-[60] overflow-hidden bg-[#2b1a12] text-white text-xs py-1.5"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 relative px-8 font-medium">
              <span className="truncate">Doorstep Pet Grooming &amp; Luxury Salon Spa across Delhi NCR</span>
              <a
                href="tel:+919818728444"
                onClick={() => trackConversion("nav_call_click")}
                className="hidden sm:inline-flex items-center gap-1 bg-[#FB6003] hover:bg-[#e55500] text-white rounded-full px-3 py-0.5 text-xs font-semibold transition-colors shrink-0"
                aria-label="Call Sniff n Snooz for doorstep pet grooming"
                title="Call Us Now"
              >
                <PhoneCall size={12} /> Call Now
              </a>
              <button
                onClick={() => setShowAnnouncement(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity"
                aria-label="Close announcement"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN NAVBAR */}
      <nav
        className={`fixed left-0 w-full z-50 transition-shadow duration-200 ${
          showAnnouncement ? "top-[30px]" : "top-0"
        } ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-black/5 border-b border-orange-100"
            : "bg-white/95 backdrop-blur-sm border-b border-orange-100/60"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 h-[68px] gap-2">
          {/* BRAND LOGO */}
          <Link
            href="/"
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FB6003] rounded-xl"
            aria-label="Sniff n Snooz Home"
          >
            <div className="bg-[#FB6003] rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-1.5 shadow-sm shadow-orange-600/20 group-hover:shadow-md group-hover:scale-[1.02] transition-transform duration-200 flex items-center">
              <Image
                src="/assets/snifflogo-horizontal.webp"
                alt="Sniff n Snooz Pet Grooming Logo"
                width={190}
                height={30}
                priority
                fetchPriority="high"
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-[#4e3323]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 rounded-full transition-colors duration-200 whitespace-nowrap ${
                  isActive(link.href)
                    ? "bg-[#FB6003]/10 text-[#FB6003] font-bold"
                    : "hover:bg-orange-50 hover:text-[#FB6003]"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FB6003] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:+919818728444"
              className="hidden xl:inline-flex items-center gap-1.5 bg-[#fff5ee] text-[#3d2410] hover:bg-[#ffe8d6] text-xs font-bold px-3.5 py-2.5 rounded-full border border-orange-200 transition-colors shrink-0"
              title="Call or WhatsApp: 98187 28444"
            >
              <Phone size={13} className="text-[#FB6003]" />
              <span className="tabular-nums">98187 28444</span>
            </a>

            {/* CART */}
            <Link
              href="/booking"
              onClick={() => trackConversion("nav_cart_click")}
              className="hidden md:flex relative p-2.5 rounded-full hover:bg-orange-50 transition-colors min-w-[44px] min-h-[44px] items-center justify-center"
              aria-label="View Grooming Booking Cart"
              title="Grooming Cart"
            >
              <ShoppingCart size={20} className="text-[#3d2410]" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0.5 right-0.5 bg-[#FB6003] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold tabular-nums"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* PRIMARY BOOK CTA */}
            <Link
              href="/store-booking"
              onClick={() => trackConversion("nav_book_click")}
              aria-label="Book Doorstep Pet Grooming"
              title="Book Grooming"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#FB6003] hover:bg-[#e55500] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-full shadow-md shadow-orange-600/20 transition-colors shrink-0"
            >
              <CalendarCheck size={15} className="text-white" />
              <span>Book Grooming</span>
            </Link>

            {/* HAMBURGER (mobile + tablet) */}
            <button
              className="lg:hidden p-2.5 rounded-xl hover:bg-orange-50 transition-colors text-[#3d2410] min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE / TABLET DRAWER */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 h-full w-[85vw] max-w-[320px] z-[60] bg-[#FFFDF9] shadow-2xl lg:hidden flex flex-col rounded-l-3xl border-l border-orange-100"
            >
              <div className="flex flex-col items-center justify-center p-6 border-b border-orange-100 relative">
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="absolute top-4 right-4 p-2 rounded-full bg-orange-50 text-[#3d2410] min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-orange-100 transition-colors"
                >
                  <X size={18} />
                </button>
                <div className="bg-[#FB6003] rounded-xl px-3.5 py-2 shadow-md mb-3 mt-2">
                  <Image
                    src="/assets/snifflogo-horizontal.webp"
                    alt="Sniff n Snooz Logo"
                    width={170}
                    height={28}
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <p className="text-xs font-semibold text-[#7a5741] mb-3">
                  Doorstep Pet Grooming &amp; Salon Spa
                </p>
                <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200/70 rounded-full px-3.5 py-1.5">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={12} className="text-[#FB6003] fill-[#FB6003]" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#3d2410] ml-1 tabular-nums">5.0 · 3,000+ pets</span>
                </div>
              </div>

              <nav className="flex flex-col gap-1 p-4 flex-grow overflow-y-auto">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-semibold text-[15px] transition-colors min-h-[48px] ${
                      isActive(link.href)
                        ? "bg-[#FB6003] text-white shadow-md shadow-orange-600/20"
                        : "text-[#3d2410] hover:bg-orange-50"
                    }`}
                  >
                    <span>{link.label}</span>
                    {!isActive(link.href) && (
                      <ChevronRight size={16} className="text-[#8c5a3b]/60" />
                    )}
                  </Link>
                ))}
              </nav>

              <div className="p-5 space-y-2.5 bg-orange-50/50 border-t border-orange-100 rounded-bl-3xl">
                <Link
                  href="/store-booking"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-[#FB6003] hover:bg-[#e55500] text-white py-3.5 rounded-full font-bold text-[15px] shadow-md transition-colors"
                >
                  <CalendarCheck size={16} />
                  <span>Book Grooming Now</span>
                </Link>
                <a
                  href="tel:+919818728444"
                  className="flex items-center justify-center gap-2 w-full bg-white text-[#3d2410] border border-orange-200 py-3 rounded-full font-bold text-[14px] hover:bg-orange-50 transition-colors"
                >
                  <Phone size={15} className="text-[#FB6003]" />
                  <span>Call +91 98187 28444</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
