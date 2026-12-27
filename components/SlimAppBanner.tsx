"use client";

import Link from "next/link";
import { Scissors, ChevronRight, Phone } from "lucide-react";
import { trackConversion } from "@/lib/gtag";

export default function SlimAppBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-[#FB6003] to-[#e05200] text-white overflow-hidden border-y border-orange-600/30 shadow-sm relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 sm:py-3 gap-3">
          <div className="flex-1 flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 bg-white/20 p-1.5 rounded-full">
              <Scissors className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold tracking-wide truncate">
                Doorstep Pet Grooming &amp; Luxury Salon Spa in Delhi NCR
              </p>
              <p className="text-[11px] sm:text-xs text-orange-50 truncate hidden sm:block">
                Organic spa baths, breed haircuts, nail care &amp; de-shedding at home or our Sector 65 lounge.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <a
              href="tel:+919818728444"
              onClick={() => trackConversion("banner_call_click")}
              className="hidden md:flex items-center justify-center p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors min-w-[36px] min-h-[36px]"
              aria-label="Call Sniff n Snooz for doorstep pet grooming"
              title="Call Us Now"
            >
              <Phone className="w-4 h-4 text-white" />
            </a>

            <Link
              href="/grooming"
              onClick={() => trackConversion("banner_book_click")}
              className="flex items-center bg-white text-[#FB6003] hover:bg-orange-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
              aria-label="Book doorstep pet grooming"
              title="Book Grooming"
            >
              Book Grooming
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
