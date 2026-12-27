"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scissors, Store, Sparkles, Droplets, Heart, Images } from "lucide-react";
import { trackConversion } from "@/lib/gtag";

const categories = [
  { label: "Doorstep Grooming", href: "/grooming", icon: <Scissors className="w-3.5 h-3.5 text-[#FB6003]" /> },
  { label: "Salon Lounge", href: "/store-booking", icon: <Store className="w-3.5 h-3.5 text-amber-400" /> },
  { label: "Bath & Hydra Spa", href: "/services/bath-spa-addons", icon: <Droplets className="w-3.5 h-3.5 text-sky-300" /> },
  { label: "Hair Styling", href: "/services/hair-styling", icon: <Sparkles className="w-3.5 h-3.5 text-amber-300" /> },
  { label: "Spa Packages", href: "/packages", icon: <Heart className="w-3.5 h-3.5 text-rose-300" /> },
  { label: "Grooming Gallery", href: "/gallery", icon: <Images className="w-3.5 h-3.5 text-orange-300" /> },
];

export default function CategoryPillBar() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-[#2b1a12] text-white py-2 px-3 border-b border-white/10 overflow-x-auto no-scrollbar relative z-20">
      <div className="max-w-7xl mx-auto flex items-center gap-2 min-w-max">
        <span className="text-[11px] font-bold text-orange-300 tracking-wide shrink-0 pr-1">
          Grooming Menu:
        </span>
        {categories.map((cat) => {
          const isActive = pathname === cat.href;

          return (
            <Link
              key={cat.href}
              href={cat.href}
              onClick={() => trackConversion("category_pill_click", { category: cat.label })}
              aria-label={`Go to ${cat.label}`}
              title={cat.label}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 border ${
                isActive
                  ? "bg-[#FB6003] text-white border-[#FB6003] shadow-sm"
                  : "bg-white/10 hover:bg-white/20 text-orange-50 border-white/10"
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
