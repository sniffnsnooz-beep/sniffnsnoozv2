import type { Metadata } from "next";
import Link from "next/link";
import HomeAboutSection from "@/components/HomeAboutSection";
import HomeFAQSection from "@/components/HomeFAQSection";
import BuyMeCoffee from "@/components/BuyMeCoffee";

import { Scissors, Sparkles, PhoneCall, ChevronRight, Droplets, Store, Heart, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Doorstep Pet Grooming & Luxury Salon Spa | Sniff n Snooz",
  description:
    "Sniff n Snooz offers stress-free doorstep pet grooming, organic spa baths, breed haircuts, and a flagship pet salon lounge across Gurgaon and Delhi NCR.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sniff n Snooz | Doorstep Pet Grooming & Luxury Salon Spa NCR",
    description:
      "Organic doorstep pet grooming, Hydra spa baths, breed haircuts, and our Emerald Plaza salon lounge across Delhi NCR.",
    url: "https://sniffnsnooz.in",
    images: [{ url: "/assets/snifflogo.png", width: 1280, height: 640 }],
  },
};

const ncrHubs = [
  { name: "Sector 65 Flagship", location: "Emerald Plaza Pet Salon", time: "Walk-In & Spa", isPrimary: true },
  { name: "Sector 57 & 67", location: "Doorstep Grooming Van", time: "15 Mins", isPrimary: false },
  { name: "DLF Phase 1–5", location: "Home Dog & Cat Spa", time: "20 Mins", isPrimary: false },
  { name: "Sohna Road", location: "Sushant Lok & Golf Course", time: "25 Mins", isPrimary: false },
];

export default function Home() {
  return (
    <div className="bg-[#FFFDF9] text-on-surface antialiased min-h-screen font-body overflow-x-hidden">
      {/* HERO SANCTUARY SHOWCASE */}
      <section className="px-4 sm:px-6 pt-5 pb-6 max-w-7xl mx-auto">
        <div className="bg-[#FAF3EB] rounded-3xl overflow-hidden shadow-lg shadow-orange-950/5 border border-orange-200/60 flex flex-col">
          {/* Full-width Responsive Media Frame */}
          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[460px] bg-[#2b1a12] overflow-hidden">
            <img
              alt="Sniff n Snooz luxury doorstep pet grooming and spa bath"
              className="w-full h-full object-cover object-center"
              src="/assets/pet_spa_bath.webp"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f120b]/90 via-[#1f120b]/45 to-transparent" />
            <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-8 max-w-3xl">
              <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-elsie font-black leading-[1.08] tracking-tight drop-shadow-md">
                Luxury Doorstep Pet Grooming &amp; Spa Lounge
              </h1>
              <p className="text-orange-50/95 text-sm sm:text-base lg:text-lg mt-3 max-w-2xl leading-relaxed">
                Stress-free organic spa baths, breed haircuts, de-shedding, and hygiene care for dogs and cats at home or our Sector 65 salon.
              </p>
            </div>
          </div>

          {/* Hero Action Strip */}
          <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-[#FAF3EB]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#4e3323]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <MapPin className="w-4 h-4 text-[#FB6003] shrink-0" />
                <span>Emerald Plaza, Sector 65, Gurugram</span>
              </span>
              <span className="hidden sm:inline text-[#c4a992]">•</span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#FB6003] shrink-0" />
                <span>100% Organic &amp; Sanitized Doorstep Setup</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <Link
                className="bg-[#FB6003] hover:bg-[#e55500] text-white text-sm sm:text-base py-3.5 px-6 rounded-full flex items-center justify-center gap-2 shadow-md shadow-orange-600/25 active:scale-95 transition-colors font-bold whitespace-nowrap"
                href="/grooming"
              >
                <Scissors className="w-4 h-4" />
                <span>Book Doorstep Grooming</span>
              </Link>
              <a
                className="bg-[#2b1a12] hover:bg-[#3d2410] text-white text-sm py-3.5 px-5 rounded-full flex items-center justify-center gap-2 font-bold active:scale-95 transition-colors whitespace-nowrap"
                href="tel:+919818728444"
              >
                <PhoneCall className="w-4 h-4 text-[#FB6003]" />
                <span className="tabular-nums">98187 28444</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NCR DOORSTEP & SALON HUBS */}
      <section className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-elsie font-black text-[#2b1a12]">
              Delhi NCR Grooming Hubs
            </h2>
            <p className="text-sm text-[#6b4a35] mt-0.5">
              Fast doorstep arrival across Gurugram, Delhi, Noida, Faridabad, and Ghaziabad.
            </p>
          </div>
          <Link href="/store-booking" className="text-sm font-bold text-[#FB6003] hover:underline shrink-0">
            Book Salon Slot &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ncrHubs.map((sector, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-sm border ${
                sector.isPrimary
                  ? "bg-[#2b1a12] text-white border-[#2b1a12]"
                  : "bg-[#FAF3EB] text-[#2b1a12] border-orange-200/50"
              }`}
            >
              <span
                className={`text-xs font-bold flex items-center gap-1.5 ${
                  sector.isPrimary ? "text-[#FB6003]" : "text-[#FB6003]"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {sector.time}
              </span>
              <span className="font-elsie font-bold text-lg mt-2">{sector.name}</span>
              <span
                className={`text-xs mt-1 ${
                  sector.isPrimary ? "text-orange-100/80" : "text-[#6b4a35]"
                }`}
              >
                {sector.location}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CORE PET GROOMING SERVICES GRID */}
      <section className="px-4 sm:px-6 py-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-elsie font-black text-[#2b1a12]">
              Signature Pet Grooming Services
            </h2>
            <p className="text-sm text-[#6b4a35] mt-0.5">
              Tailored dog and cat grooming at your doorstep or our Emerald Plaza spa lounge.
            </p>
          </div>
          <Link className="text-sm font-bold text-[#FB6003] hover:underline shrink-0" href="/services">
            Explore All Services &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 01 Doorstep Grooming */}
          <Link
            href="/grooming"
            className="bg-gradient-to-br from-orange-50 to-[#FAF3EB] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-orange-200/80 group hover:shadow-md hover:border-[#FB6003]/50 transition-all"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#FB6003] text-white flex items-center justify-center mb-4 shadow-sm">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-elsie font-black text-[#2b1a12] group-hover:text-[#FB6003] transition-colors">
                Doorstep Grooming
              </h3>
              <p className="text-sm text-[#6b4a35] mt-1.5 leading-relaxed">
                Complete bath, blow-dry, hygiene trim, nail clip, and ear cleaning right at home.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-orange-200/70">
              <span className="text-sm font-bold text-[#FB6003] tabular-nums">From ₹599</span>
              <ChevronRight className="w-4 h-4 text-[#FB6003] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 02 Bath & Hydra Spa */}
          <Link
            href="/services/bath-spa-addons"
            className="bg-[#FAF3EB] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-orange-200/50 group hover:shadow-md hover:border-[#FB6003]/50 transition-all"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2b1a12] text-white flex items-center justify-center mb-4 shadow-sm">
                <Droplets className="w-5 h-5 text-[#FB6003]" />
              </div>
              <h3 className="text-lg font-elsie font-black text-[#2b1a12] group-hover:text-[#FB6003] transition-colors">
                Hydra Bath &amp; Spa
              </h3>
              <p className="text-sm text-[#6b4a35] mt-1.5 leading-relaxed">
                Imported Hydra Professional shampoos, anti-tick soaks, and soothing oatmeal coats.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-orange-200/50">
              <span className="text-sm font-bold text-[#3d2410]">Organic Formulas</span>
              <ChevronRight className="w-4 h-4 text-[#FB6003] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 03 Hair Styling */}
          <Link
            href="/services/hair-styling"
            className="bg-[#FAF3EB] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-orange-200/50 group hover:shadow-md hover:border-[#FB6003]/50 transition-all"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2b1a12] text-white flex items-center justify-center mb-4 shadow-sm">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-elsie font-black text-[#2b1a12] group-hover:text-[#FB6003] transition-colors">
                Breed Hair Styling
              </h3>
              <p className="text-sm text-[#6b4a35] mt-1.5 leading-relaxed">
                Teddy cuts, summer trims, puppy trims, and gentle de-matting for all coat types.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-orange-200/50">
              <span className="text-sm font-bold text-[#3d2410]">Certified Stylists</span>
              <ChevronRight className="w-4 h-4 text-[#FB6003] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          {/* 04 Flagship Salon Lounge */}
          <Link
            href="/store-booking"
            className="bg-[#FAF3EB] rounded-2xl p-5 flex flex-col justify-between shadow-sm border border-orange-200/50 group hover:shadow-md hover:border-[#FB6003]/50 transition-all"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#2b1a12] text-white flex items-center justify-center mb-4 shadow-sm">
                <Store className="w-5 h-5 text-[#FB6003]" />
              </div>
              <h3 className="text-lg font-elsie font-black text-[#2b1a12] group-hover:text-[#FB6003] transition-colors">
                Store Salon Lounge
              </h3>
              <p className="text-sm text-[#6b4a35] mt-1.5 leading-relaxed">
                Calm, climate-controlled luxury spa lounge at Emerald Plaza, Sector 65, Gurugram.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between pt-3 border-t border-orange-200/50">
              <span className="text-sm font-bold text-[#3d2410]">Sec 65 Gurugram</span>
              <ChevronRight className="w-4 h-4 text-[#FB6003] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* FEATURED GROOMING PACKAGES */}
      <section className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">
        <div className="bg-[#2b1a12] text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col gap-6 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <h2 className="text-2xl sm:text-4xl font-elsie font-black text-white leading-tight">
                Tailored Grooming &amp; Spa Tiers
              </h2>
              <p className="text-sm sm:text-base text-orange-100/80 leading-relaxed max-w-xl">
                Certified pet stylists using imported Hydra shampoos, warm blow-dryers, and sanitized grooming kits at transparent flat pricing.
              </p>

              {/* 3 Tiers Snapshot */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <span className="text-xs text-orange-200 font-bold">Basic Spa</span>
                  <span className="text-2xl font-black text-white mt-1 tabular-nums">₹599</span>
                  <span className="text-xs text-orange-100/75 mt-1">Bath, blow-dry &amp; nails</span>
                </div>
                <div className="bg-[#FB6003] border border-[#FB6003] rounded-2xl p-4 flex flex-col shadow-lg">
                  <span className="text-xs text-orange-50 font-bold">Classic Groom</span>
                  <span className="text-2xl font-black text-white mt-1 tabular-nums">₹1,399</span>
                  <span className="text-xs text-orange-50 mt-1">Full spa &amp; breed haircut</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                  <span className="text-xs text-orange-200 font-bold">Signature Spa</span>
                  <span className="text-2xl font-black text-white mt-1 tabular-nums">₹1,799</span>
                  <span className="text-xs text-orange-100/75 mt-1">Luxury Hydra &amp; styling</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link
                  className="bg-white hover:bg-orange-50 text-[#2b1a12] text-sm sm:text-base py-3 px-6 rounded-full inline-flex items-center justify-center gap-2 shadow-md font-bold active:scale-95 transition-colors"
                  href="/packages"
                >
                  <span>Compare All Packages</span>
                  <ChevronRight className="w-4 h-4 text-[#FB6003]" />
                </Link>
                <a
                  className="inline-flex items-center gap-2 text-sm font-bold text-orange-200 hover:text-white px-3 py-2"
                  href="tel:+919818728444"
                >
                  <PhoneCall className="w-4 h-4 text-[#FB6003]" />
                  <span className="tabular-nums">Call +91 98187 28444</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-56 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg border border-white/10">
                <img
                  alt="Luxury pet grooming kit and spa session"
                  className="w-full h-full object-cover"
                  src="/assets/premium_pet_grooming_box.webp"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b1a12]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-white">
                  <span>At Your Doorstep or Emerald Plaza Lounge</span>
                  <span className="bg-[#FB6003] px-3 py-1 rounded-full text-xs font-bold shrink-0">
                    100% Stress Free
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW DOORSTEP GROOMING WORKS */}
      <section className="px-4 sm:px-6 py-8 max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-elsie font-black text-[#2b1a12]">
            How Doorstep Grooming Works
          </h2>
          <p className="text-sm text-[#6b4a35] mt-1">
            Three effortless steps to a clean, happy, and fresh-smelling pet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#FAF3EB] rounded-2xl p-6 border border-orange-200/50 shadow-sm flex flex-col gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FB6003]/15 text-[#FB6003] flex items-center justify-center font-black text-lg tabular-nums">
              1
            </div>
            <h3 className="text-lg font-elsie font-bold text-[#2b1a12]">Pick Your Grooming Tier</h3>
            <p className="text-sm text-[#6b4a35] leading-relaxed">
              Choose doorstep home grooming or our Sector 65 salon lounge and lock in a convenient time slot.
            </p>
          </div>

          <div className="bg-[#FAF3EB] rounded-2xl p-6 border border-orange-200/50 shadow-sm flex flex-col gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FB6003]/15 text-[#FB6003] flex items-center justify-center font-black text-lg tabular-nums">
              2
            </div>
            <h3 className="text-lg font-elsie font-bold text-[#2b1a12]">Stylist Arrives Fully Equipped</h3>
            <p className="text-sm text-[#6b4a35] leading-relaxed">
              Our certified pet groomer arrives on time with organic shampoos, sanitized clippers, and gentle dryers.
            </p>
          </div>

          <div className="bg-[#FAF3EB] rounded-2xl p-6 border border-orange-200/50 shadow-sm flex flex-col gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FB6003]/15 text-[#FB6003] flex items-center justify-center font-black text-lg tabular-nums">
              3
            </div>
            <h3 className="text-lg font-elsie font-bold text-[#2b1a12]">Spotless Coat &amp; Zero Cleanup</h3>
            <p className="text-sm text-[#6b4a35] leading-relaxed">
              Your pet enjoys a calm, cage-free spa session and our stylist leaves your space spotless afterward.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST METRICS STRIP */}
      <section className="px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <div className="bg-[#FAF3EB] border border-orange-200/60 rounded-2xl p-6 sm:p-8 grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl font-elsie font-black text-[#FB6003] tabular-nums">3,000+</span>
            <span className="text-xs sm:text-sm text-[#6b4a35] font-semibold mt-1">Happy Pets Groomed</span>
          </div>
          <div className="flex flex-col items-center border-x border-orange-200/70 px-2">
            <span className="text-2xl sm:text-4xl font-elsie font-black text-[#2b1a12] tabular-nums">5.0★</span>
            <span className="text-xs sm:text-sm text-[#6b4a35] font-semibold mt-1">Verified Pet Parents</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl font-elsie font-black text-[#FB6003] tabular-nums">6+</span>
            <span className="text-xs sm:text-sm text-[#6b4a35] font-semibold mt-1">Delhi NCR Cities</span>
          </div>
        </div>
      </section>

      {/* VERIFIED GROOMING REVIEWS */}
      <section className="px-4 sm:px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-elsie font-black text-[#2b1a12]">
              Loved by Delhi NCR Pet Parents
            </h2>
            <p className="text-sm text-[#6b4a35] mt-0.5">
              Verified 5-star reviews for our doorstep and salon grooming sessions.
            </p>
          </div>
          <Link href="/reviews" className="text-sm font-bold text-[#FB6003] hover:underline shrink-0">
            All Reviews &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#FAF3EB] border border-orange-200/50 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FB6003] flex items-center justify-center text-white font-bold text-sm">
                  D
                </div>
                <div>
                  <p className="font-bold text-[#2b1a12] leading-tight text-sm">Deepu Bhai</p>
                  <span className="text-xs text-emerald-700 flex items-center gap-1 font-semibold mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Pet Parent
                  </span>
                </div>
              </div>
              <div className="flex text-[#FB6003] text-sm">★★★★★</div>
            </div>
            <p className="text-sm text-[#4e3323] leading-relaxed italic">
              “I&apos;m absolutely delighted with the service! The groomer was extremely attentive, gentle, and professional. Best doorstep pet grooming in Gurgaon.”
            </p>
          </div>

          <div className="bg-[#FAF3EB] border border-orange-200/50 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2b1a12] flex items-center justify-center text-white font-bold text-sm">
                  A
                </div>
                <div>
                  <p className="font-bold text-[#2b1a12] leading-tight text-sm">Aman Roshni</p>
                  <span className="text-xs text-emerald-700 flex items-center gap-1 font-semibold mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Pet Parent
                  </span>
                </div>
              </div>
              <div className="flex text-[#FB6003] text-sm">★★★★★</div>
            </div>
            <p className="text-sm text-[#4e3323] leading-relaxed italic">
              “Doorstep grooming saved us so much travel hassle. Very gentle with my Golden Retriever, and the Hydra bath and trim were spotless.”
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <HomeAboutSection />
      </section>

      {/* TWO WAYS TO BOOK SPOTLIGHT */}
      <BuyMeCoffee />

      {/* FAQ SECTION */}
      <section className="px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <HomeFAQSection />
      </section>

      {/* COVERAGE CITIES STRIP */}
      <section className="px-4 sm:px-6 pt-4 pb-12 max-w-7xl mx-auto">
        <div className="bg-[#FAF3EB] border border-orange-200/60 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-elsie font-bold text-[#2b1a12]">Cities We Serve Across Delhi NCR</h3>
            <p className="text-sm text-[#6b4a35] mt-1">
              Gurugram • Delhi • Noida • Ghaziabad • Faridabad • Greater Noida
            </p>
          </div>
          <a
            className="bg-[#2b1a12] hover:bg-[#3d2410] text-white py-3 px-6 rounded-full text-sm inline-flex items-center justify-center gap-2 font-bold active:scale-95 transition-colors shrink-0"
            href="tel:+919818728444"
          >
            <Heart className="w-4 h-4 text-[#FB6003]" />
            <span>Speak With Grooming Concierge</span>
          </a>
        </div>
      </section>
    </div>
  );
}
