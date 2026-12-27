"use client";

import Link from "next/link";
import Image from "next/image";
import FoliageAccents from "@/components/FoliageAccents";
import { neighborhoods } from "@/data/neighborhoods";
import {
  Phone,
  Mail,
  MapPin,
  Star,
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  Send,
} from "lucide-react";

export default function Footer() {
  return (
    <>
      {/* SEO: FOOTER SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Sniff n Snooz",
            url: "https://sniffnsnooz.in",
            logo: "https://sniffnsnooz.in/assets/snifflogo.png",
            image: "https://sniffnsnooz.in/assets/snifflogo.png",
            telephone: "+91-9818728444",
            email: "sniffnsnooz@gmail.com",
            priceRange: "₹₹",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Ground Floor, GF-79, Emerald Plaza, Shop No. EPS, Sector 65",
              addressLocality: "Gurugram",
              addressRegion: "Haryana",
              postalCode: "122018",
              addressCountry: "IN",
            },
            areaServed: "Delhi NCR",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "300",
            },
            sameAs: [
              "https://x.com/sniffnsnooz",
              "https://www.facebook.com/sniffnsnooz",
              "https://www.linkedin.com/company/sniffnsnooz",
              "https://www.instagram.com/sniffnsnooz",
            ],
          }),
        }}
      />

      <footer className="relative bg-[#2b1a12] text-[#f6efe6] pt-14 sm:pt-20 pb-24 md:pb-10 mt-0 overflow-hidden">
        <FoliageAccents position="top-right" size="lg" className="opacity-60" />
        <FoliageAccents position="bottom-left" size="lg" className="opacity-60" />

        <div className="divider-gradient-top absolute top-0 left-0 w-full" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FB6003]/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#8c5a3b]/15 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          {/* MAIN FOOTER GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
            {/* BRAND */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-flex items-center mb-4">
                <div className="bg-[#FB6003] rounded-xl px-3.5 py-2 shadow-md">
                  <Image
                    src="/assets/snifflogo-horizontal.webp"
                    alt="Sniff n Snooz logo"
                    width={185}
                    height={30}
                    className="h-6 sm:h-7 w-auto object-contain"
                  />
                </div>
              </Link>
              <p className="text-sm leading-relaxed text-[#d7c6b6]">
                Premium doorstep pet grooming and luxury salon spa delivering stress-free, hygienic care for dogs and cats across Delhi NCR.
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-5 text-[#FB6003]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
                <span className="text-xs text-[#d7c6b6] ml-2 tabular-nums">5.0 Rating · 3,000+ Pet Parents</span>
              </div>

              {/* Newsletter */}
              <div className="mt-6">
                <p className="text-xs font-bold text-[#d7c6b6] tracking-wide mb-2.5">Get Pet Grooming Tips</p>
                <div className="flex overflow-hidden rounded-xl border border-white/15 focus-within:border-[#FB6003]">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    aria-label="Your email address"
                    className="flex-1 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/40 outline-none min-w-0"
                  />
                  <button
                    aria-label="Subscribe to newsletter"
                    className="bg-[#FB6003] hover:bg-[#e55500] px-3.5 py-2.5 transition-colors shrink-0"
                  >
                    <Send size={16} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Social */}
              <div className="mt-6">
                <p className="text-xs font-bold text-[#d7c6b6] tracking-wide mb-2.5">Follow Us</p>
                <div className="flex items-center gap-2.5">
                  {[
                    { href: "https://x.com/sniffnsnooz", icon: <Twitter size={17} />, label: "X" },
                    { href: "https://www.facebook.com/people/Sniff-n-Snooz/61576835232219/#", icon: <Facebook size={17} />, label: "Facebook" },
                    { href: "https://www.linkedin.com/in/sniff-n-snooz-sawhnney-044333381/", icon: <Linkedin size={17} />, label: "LinkedIn" },
                    { href: "https://www.instagram.com/sniffnsnooz_/", icon: <Instagram size={17} />, label: "Instagram" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Sniff n Snooz on ${s.label}`}
                      className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FB6003] border border-white/10 flex items-center justify-center transition-colors duration-200"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* SERVICES */}
            <div>
              <h4 className="text-base font-bold mb-4 text-white">Grooming Services</h4>
              <ul className="space-y-2.5 text-sm text-[#d7c6b6]">
                {[
                  { label: "Doorstep Dog & Cat Grooming", href: "/grooming" },
                  { label: "Hair & Breed Styling", href: "/services/hair-styling" },
                  { label: "Hydra Bath & Spa", href: "/services/bath-spa-addons" },
                  { label: "Ear, Nail & Paw Care", href: "/services/ear-care" },
                  { label: "Coat & Skin Treatment", href: "/services/coat-skin-treatment" },
                  { label: "Grooming Packages", href: "/packages" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-[#FB6003] transition-all duration-200 inline-block" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h4 className="text-base font-bold mb-4 text-white">Contact Us</h4>
              <ul className="space-y-4 text-sm text-[#d7c6b6]">
                <li>
                  <a href="tel:+919818728444" className="flex items-start gap-3 hover:text-white transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#FB6003] transition-colors">
                      <Phone size={15} />
                    </div>
                    <div>
                      <div className="text-xs text-[#a89280] font-semibold">Phone</div>
                      <span className="tabular-nums">+91 98187 28444</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:sniffnsnooz@gmail.com" className="flex items-start gap-3 hover:text-white transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#FB6003] transition-colors">
                      <Mail size={15} />
                    </div>
                    <div>
                      <div className="text-xs text-[#a89280] font-semibold">Email</div>
                      sniffnsnooz@gmail.com
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.google.com/?q=Emerald+Plaza+Sector+65+Gurugram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 hover:text-white transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#FB6003] transition-colors">
                      <MapPin size={15} />
                    </div>
                    <div>
                      <div className="text-xs text-[#a89280] font-semibold">Flagship Salon</div>
                      GF-78, Emerald Plaza,
                      <br />
                      Sector-65, Gurugram, HR 122018
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h4 className="text-base font-bold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2.5 text-sm text-[#d7c6b6]">
                {[
                  { label: "Home", href: "/" },
                  { label: "Book Doorstep Grooming", href: "/grooming" },
                  { label: "Book Salon Lounge", href: "/store-booking" },
                  { label: "All Services", href: "/services" },
                  { label: "Grooming Gallery", href: "/gallery" },
                  { label: "Pet Care Blog", href: "/news" },
                  { label: "Contact Us", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-[#FB6003] transition-all duration-200 inline-block" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* HYPER-LOCAL NEIGHBORHOOD QUICK LINKS */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h4 className="text-sm font-bold text-white text-center mb-5 flex items-center justify-center gap-2">
              <MapPin size={16} className="text-[#FB6003]" />
              <span>Doorstep Pet Grooming Locations in Delhi NCR</span>
            </h4>

            <div className="flex flex-wrap justify-center gap-2 max-w-6xl mx-auto">
              {neighborhoods.map((n) => (
                <Link
                  key={n.slug}
                  href={`/locations/${n.citySlug}/${n.slug}`}
                  className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-[#FB6003] border border-white/10 hover:border-[#FB6003] text-[#d7c6b6] hover:text-white px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FB6003]" />
                  <span>{n.name} ({n.cityName})</span>
                </Link>
              ))}

              {["delhi", "gurugram", "noida", "faridabad", "ghaziabad"].map((city) => (
                <Link
                  key={city}
                  href={`/locations/${city}`}
                  className="inline-flex items-center gap-1.5 bg-[#FB6003]/20 hover:bg-[#FB6003] border border-[#FB6003]/40 text-orange-200 hover:text-white px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors duration-200 capitalize"
                >
                  <span>All {city} Areas</span>
                </Link>
              ))}
            </div>
          </div>

          {/* LEGAL */}
          <div className="mt-8 text-center text-sm text-[#a89280]">
            <div className="flex flex-wrap justify-center gap-5 mb-4 text-[#d7c6b6]">
              <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
              <span className="opacity-30">|</span>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="opacity-30">|</span>
              <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
            </div>

            <p className="text-xs leading-relaxed max-w-4xl mx-auto opacity-70">
              Doorstep Pet Grooming in Delhi NCR | Dog Grooming at Home | Cat Grooming Services | Luxury Pet Spa &amp; Hygiene Care | Sniff n Snooz
            </p>

            <p className="mt-4 text-xs opacity-50">
              © {new Date().getFullYear()} Sniff n Snooz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
