"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Users, MapPin, CheckCircle2, Search, ShieldCheck, Award, Sparkles, Home } from "lucide-react";
import FoliageAccents from "@/components/FoliageAccents";
import PetDoodleAccents from "@/components/PetDoodleAccents";
import { trackConversion } from "@/lib/gtag";

export default function HomeServiceGrid() {
  return (
    <section className="py-6 sm:py-10 bg-[#faf4ec] relative overflow-hidden">
      <FoliageAccents position="top-right" size="lg" className="opacity-80" />
      <FoliageAccents position="bottom-left" size="lg" className="opacity-80" />
      <PetDoodleAccents variant="dog-and-cat" position="bottom-right" size="lg" className="opacity-80" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 relative z-10">

        {/* 1. FIND A TRUSTED COMPANY BANNER (Matching Image 2) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#f5ede3] border border-[#e5d6c5] rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="bg-[#FB6003] rounded-xl px-2.5 py-1.5 flex items-center justify-center shrink-0 shadow-sm">
              <img src="/assets/snifflogo-horizontal.webp" alt="Sniff n Snooz" className="h-5 w-auto object-contain" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#4e3323] text-sm sm:text-base">
                Find a Trusted Company
              </h3>
              <p className="text-xs text-[#7a5741] font-medium">
                Verified pet care partners near you
              </p>
            </div>
          </div>

          <Link 
            href="/find-a-companion" 
            onClick={() => trackConversion("home_search_companion_click")}
            className="bg-white hover:bg-[#4e3323] hover:text-white transition-colors text-[#4e3323] border border-[#4e3323]/20 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 shrink-0"
            aria-label="Search for a companion"
            title="Search Now"
          >
            <span>Search Now</span>
            <Search className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* 2. STATS GRID & SEAMLESS PETS GRAPHIC (NO BOX BORDER - MATCHING IMAGE 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 relative">
          
          {/* STATS 2x2 GRID */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative z-10">
            <div className="bg-white border border-[#eae0d5] rounded-2xl p-4 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="text-xl font-black text-[#4e3323]">5.0★</span>
              </div>
              <span className="text-xs text-[#7a5741] font-medium">5-Star Rated by Pet Parents</span>
            </div>

            <div className="bg-white border border-[#eae0d5] rounded-2xl p-4 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-5 h-5 text-[#4e3323]" />
                <span className="text-xl font-black text-[#4e3323]">3000+</span>
              </div>
              <span className="text-xs text-[#7a5741] font-medium">Happy Customers</span>
            </div>

            <div className="bg-white border border-[#eae0d5] rounded-2xl p-4 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-5 h-5 text-[#4e3323]" />
                <span className="text-xl font-black text-[#4e3323]">6+</span>
              </div>
              <span className="text-xs text-[#7a5741] font-medium">Cities</span>
            </div>

            <div className="bg-white border border-[#eae0d5] rounded-2xl p-4 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-sm sm:text-base font-black text-[#4e3323]">3000+ Ratings</span>
              </div>
              <span className="text-xs text-[#7a5741] font-medium">Verified 5-Star Reviews</span>
            </div>
          </div>

          {/* SEAMLESS PETS IMAGE (NO BOX BORDER / MIX-BLEND MULTIPLY - MATCHING IMAGE 2) */}
          <div className="lg:col-span-6 flex justify-center relative z-10">
            {/* FLOATING HEART DOODLES (Matching Image 2) */}
            <div className="absolute top-2 left-4 text-2xl text-[#d4ad78] animate-bounce-slow opacity-60">💛</div>
            <div className="absolute bottom-4 right-6 text-2xl text-[#d4ad78] opacity-60">💛</div>

            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              <Image
                src="/assets/stats_pets_blend.png"
                alt="Golden Retriever, Poodle and Kitten"
                fill
                style={{ objectFit: "contain" }}
                className="mix-blend-multiply drop-shadow-lg hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* 3. TRUSTED BY 3000+ AVATAR BAR (Matching Image 2) */}
        <div className="bg-white border border-[#eae0d5] rounded-2xl p-4 flex items-center gap-4 shadow-sm">
          <div className="flex -space-x-3 shrink-0">
            <div className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-primary text-on-primary font-bold flex items-center justify-center text-xs">
              D
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-secondary text-on-secondary font-bold flex items-center justify-center text-xs">
              A
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-tertiary text-on-tertiary font-bold flex items-center justify-center text-xs">
              R
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-white bg-charcoal-dark text-amber-bright text-xs font-bold flex items-center justify-center">
              +3K
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#4e3323] text-sm">Trusted by 3,000+</h4>
            <p className="text-xs text-[#7a5741] font-medium">happy pet parents in NCR (3000+ 5-Star Ratings)</p>
          </div>
        </div>

        {/* 4. FOUR FEATURE BADGES (Matching Image 2) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
          {[
            { title: "Trained & Experienced Professionals", icon: <Award className="w-5 h-5 text-[#4e3323] mx-auto mb-1.5" /> },
            { title: "Safe & Premium Products", icon: <ShieldCheck className="w-5 h-5 text-[#4e3323] mx-auto mb-1.5" /> },
            { title: "Hygienic & Stress-Free Experience", icon: <Sparkles className="w-5 h-5 text-[#4e3323] mx-auto mb-1.5" /> },
            { title: "Convenient Doorstep Service", icon: <Home className="w-5 h-5 text-[#4e3323] mx-auto mb-1.5" /> },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-[#eae0d5] rounded-xl p-3.5 shadow-sm flex flex-col items-center justify-center">
              {item.icon}
              <span className="text-[11px] sm:text-xs font-bold text-[#4e3323] leading-tight">
                {item.title}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
