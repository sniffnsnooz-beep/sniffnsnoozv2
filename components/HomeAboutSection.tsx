"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { CheckCircle, HeartHandshake, Scissors, ShieldCheck, MapPin, Heart, Star, Award } from "lucide-react";

export default function HomeAboutSection() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const isInView1 = useInView(ref1, { once: true, margin: "-100px" });
  const isInView2 = useInView(ref2, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  const stats = [
    { value: "3,000+", label: "Happy Customers", icon: <Heart className="w-5 h-5 text-[#FB6003]" /> },
    { value: "5.0", label: "5-Star Rating (300+ Reviews)", icon: <Star className="w-5 h-5 text-[#FB6003] fill-[#FB6003]" /> },
    { value: "6+", label: "Cities Covered", icon: <MapPin className="w-5 h-5 text-[#FB6003]" /> },
    { value: "3+", label: "Years of Excellence", icon: <Award className="w-5 h-5 text-[#FB6003]" /> },
  ];

  return (
    <section className="py-16 sm:py-24 relative bg-[#FAF3EB] rounded-3xl border border-orange-200/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* ================= ABOUT GRID ================= */}
        <div ref={ref1} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView1 ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center bg-[#FB6003] px-4 py-2 rounded-xl shadow-sm">
              <Image
                src="/assets/snifflogo-horizontal.webp"
                alt="Sniff n Snooz Logo"
                width={150}
                height={24}
                className="h-5 w-auto object-contain"
              />
            </motion.div>

            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2b1a12] font-bold leading-tight">
              They Are Family, Not Just Pets
            </motion.h2>

            <motion.p variants={itemVariants} className="text-base sm:text-lg text-[#5b3a26] leading-relaxed">
              At <strong>Sniff n Snooz</strong>, we believe your pet deserves the same care, comfort, and patience as any loved family member. Customer satisfaction is our priority, our responsibility, and our promise.
            </motion.p>

            <motion.div variants={itemVariants} className="p-6 bg-white border border-orange-100 rounded-2xl shadow-sm relative overflow-hidden">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2b1a12] mb-2.5 flex items-center gap-2.5">
                <Scissors className="w-5 h-5 text-[#FB6003]" />
                <span>Premium Doorstep &amp; Salon Grooming</span>
              </h3>
              <p className="text-[#5b3a26] text-sm sm:text-base leading-relaxed">
                Unlike stressful traditional salons, we bring certified grooming directly to your doorstep or welcome you at our Sector 65 lounge using globally trusted brands like <strong>Hydra Professional</strong> and <strong>Bio-Groom</strong>.
              </p>
            </motion.div>

            <motion.ul variants={containerVariants} className="space-y-3">
              {[
                "Gentle handling for anxious dogs and cats",
                "Clean, safe, and fully sanitized tools",
                "Breed-appropriate styling rituals",
              ].map((item, i) => (
                <motion.li key={i} variants={itemVariants} className="flex items-center gap-3 text-base font-medium text-[#2b1a12]">
                  <div className="w-8 h-8 rounded-full bg-[#FB6003]/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4 text-[#FB6003]" />
                  </div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={isInView1 ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative h-[420px] lg:h-[540px] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white"
          >
            <Image
              src="/assets/pet_spa_bath.webp"
              alt="Sniff n Snooz luxury pet grooming bath"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 rounded-2xl p-5 border border-orange-100 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FB6003] rounded-xl flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2b1a12] text-base sm:text-lg">Stress-Free Guarantee</h4>
                  <p className="text-xs sm:text-sm text-[#6b4a35]">Calm, cage-free grooming at your doorstep</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= STATS ================= */}
        <div className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-orange-100 rounded-2xl p-5 text-center shadow-sm flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#2b1a12] leading-none tabular-nums">{stat.value}</div>
                <div className="text-xs text-[#6b4a35] font-semibold mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div ref={ref2} className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2b1a12] mb-3">
              Why Pet Parents Choose Sniff n Snooz
            </h2>
            <p className="text-base text-[#6b4a35]">
              Choosing a grooming service is about trust, hygiene, and patience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Scissors className="w-7 h-7 text-[#FB6003]" />,
                title: "Doorstep Convenience",
                desc: "No travel stress or waiting rooms. Your pet stays relaxed at home.",
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-[#FB6003]" />,
                title: "Imported Products",
                desc: "Hydra Professional and Bio-Groom formulas for salon-grade coats.",
              },
              {
                icon: <HeartHandshake className="w-7 h-7 text-[#FB6003]" />,
                title: "Compassionate Care",
                desc: "Trained groomers who read pet body language and never rush.",
              },
              {
                icon: <MapPin className="w-7 h-7 text-[#FB6003]" />,
                title: "Delhi NCR Coverage",
                desc: "Reliable doorstep pet grooming across Gurugram, Delhi, and Noida.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-orange-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-13 h-13 w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-serif font-bold text-[#2b1a12] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#6b4a35] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
