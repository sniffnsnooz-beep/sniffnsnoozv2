"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, Droplets, Sparkles, Store, Heart, ArrowRight } from "lucide-react";
import FoliageAccents from "@/components/FoliageAccents";
import PetDoodleAccents from "@/components/PetDoodleAccents";

const serviceCards = [
  {
    title: "Doorstep Grooming",
    desc: "Full spa bath, trim & hygiene at home",
    href: "/grooming",
    icon: <Scissors className="w-6 h-6 text-[#FB6003]" />,
    iconBg: "bg-orange-50 border-orange-100",
  },
  {
    title: "Hydra Bath & Spa",
    desc: "Organic oat & aromatherapy washes",
    href: "/services/bath-spa-addons",
    icon: <Droplets className="w-6 h-6 text-[#4e3323]" />,
    iconBg: "bg-amber-50 border-amber-100",
  },
  {
    title: "Breed Hair Styling",
    desc: "Custom breed trims & de-matting",
    href: "/services/hair-styling",
    icon: <Sparkles className="w-6 h-6 text-[#FB6003]" />,
    iconBg: "bg-orange-50 border-orange-100",
  },
  {
    title: "Salon Spa Lounge",
    desc: "Luxury grooming in Sec 65 Gurgaon",
    href: "/store-booking",
    icon: <Store className="w-6 h-6 text-[#4e3323]" />,
    iconBg: "bg-amber-50 border-amber-100",
  },
  {
    title: "Grooming Packages",
    desc: "Value combos for dogs & cats",
    href: "/packages",
    icon: <Heart className="w-6 h-6 text-[#FB6003]" />,
    iconBg: "bg-orange-50 border-orange-100",
  },
];

export default function HomeServiceSlider() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-12 bg-[#faf6f0]">
      <FoliageAccents position="top-right" size="md" className="opacity-70" />
      <FoliageAccents position="bottom-left" size="md" className="opacity-70" />
      <PetDoodleAccents variant="sitting-dog" position="bottom-right" size="lg" className="opacity-80" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-sm sm:text-base font-bold text-[#7a5741]">
            Everything your pet needs for a spotless coat, at your doorstep
          </h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none no-scrollbar">
          {serviceCards.map((card, idx) => (
            <Link key={idx} href={card.href} className="snap-start shrink-0 w-[170px] sm:w-[210px] group">
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white border border-[#eae0d5] rounded-2xl p-4 flex flex-col justify-between h-[210px] shadow-sm group-hover:shadow-md transition-shadow text-center items-center"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${card.iconBg} mb-3 group-hover:scale-105 transition-transform`}>
                    {card.icon}
                  </div>
                  <h3 className="font-serif font-bold text-[#4e3323] text-sm sm:text-base mb-1 group-hover:text-[#FB6003] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#7a5741] leading-snug font-medium">
                    {card.desc}
                  </p>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#faf4ec] border border-[#e8dccf] flex items-center justify-center text-[#4e3323] group-hover:bg-[#FB6003] group-hover:text-white group-hover:border-[#FB6003] transition-colors mt-2">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
