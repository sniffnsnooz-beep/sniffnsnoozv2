"use client";

import Link from "next/link";
import { ArrowRight, Phone, MapPin, Truck, Building2, Scissors } from "lucide-react";
import PetDoodleAccents from "@/components/PetDoodleAccents";
import HeroBannerSlider from "@/components/HeroBannerSlider";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf4ec] via-[#f7efe6] to-[#f4e9dc] pt-[95px] pb-12 sm:pb-16 md:py-20">
      <PetDoodleAccents variant="dog-and-cat" position="bottom-left" size="lg" className="opacity-80" />
      <PetDoodleAccents variant="playful-cat" position="top-left" size="md" className="opacity-70" />

      <div className="absolute top-0 right-0 w-[350px] sm:w-[550px] md:w-[650px] h-[350px] sm:h-[550px] md:h-[650px] bg-[#f2e2d0] rounded-full blur-3xl opacity-60 pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-6 text-left relative z-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FB6003]/10 text-[#3d2410] text-xs font-bold mb-4 border border-[#FB6003]/20">
              <MapPin className="w-3.5 h-3.5 text-[#FB6003]" />
              <span>Gurgaon&apos;s #1 Doorstep &amp; Salon Pet Grooming Spa · Delhi NCR</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2b1a12] font-bold leading-[1.1] tracking-tight mb-4 sm:mb-5">
              Stress-Free Grooming.
              <br />
              Happy Pets.
            </h1>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-100/90 text-[#3d2410] text-xs font-bold border border-orange-200">
                <Truck className="w-3.5 h-3.5 text-[#FB6003]" />
                <span>Doorstep Pet Grooming at Home</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-100/90 text-amber-900 text-xs font-bold border border-amber-200">
                <Building2 className="w-3.5 h-3.5 text-amber-700" />
                <span>Flagship Salon: Emerald Plaza, Sec 65 Gurgaon</span>
              </span>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-[#6b4a35] font-medium leading-relaxed mb-6 sm:mb-8 max-w-xl">
              Book certified pet stylists in Gurgaon and Delhi NCR for organic spa baths, breed haircuts, de-shedding, and hygiene care at your doorstep or luxury salon.
            </p>

            <div className="flex flex-row items-center gap-3 sm:gap-4 flex-wrap">
              <Link href="/store-booking">
                <span className="bg-[#FB6003] text-white hover:bg-[#e55500] active:scale-95 transition-colors duration-200 px-6 sm:px-7 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg cursor-pointer whitespace-nowrap">
                  <Scissors className="w-4 h-4" />
                  <span>Book Grooming</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <a
                href="tel:+919818728444"
                className="bg-[#2b1a12] hover:bg-[#3d2410] text-white active:scale-95 transition-colors duration-200 px-5 sm:px-6 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center gap-2 shadow-md cursor-pointer whitespace-nowrap"
                title="Call or WhatsApp Sniff n Snooz"
              >
                <Phone className="w-4 h-4 text-white" />
                <span className="tabular-nums">98187 28444</span>
              </a>
            </div>
          </div>

          {/* RIGHT HERO BANNER AUTO SLIDER */}
          <div className="lg:col-span-6 relative z-20">
            <HeroBannerSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
