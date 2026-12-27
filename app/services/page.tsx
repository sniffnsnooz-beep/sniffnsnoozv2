"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FoliageAccents from "@/components/FoliageAccents";
import { motion } from "framer-motion";
import StackingCards from "@/components/StackingCards";
import {
  Scissors,
  Stethoscope,
  HeartHandshake,
  ShieldCheck,
  Footprints,
  Home,
  CheckCircle2,
  CalendarCheck,
  ChevronDown,
  HelpCircle,
  Sparkles,
  Star,
  PhoneCall,
  ArrowRight,
  ShieldAlert,
  Award,
  Clock
} from "lucide-react";

import { corePackageTiers } from "@/data/packages";

export default function ServicesPage() {
  const parallaxRef = useRef<HTMLImageElement | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const scrollY = window.scrollY;
      const offset = scrollY * 0.12;
      parallaxRef.current.style.transform = `translate(-50%, -50%) translateY(${offset}px) scale(1.03)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const allServices = [
    {
      id: "grooming",
      title: "Pet Grooming & Spa Services",
      tagline: "Doorstep Home Spa & Luxury Salon Lounge",
      desc: "Complete pampering and hygiene care for dogs & cats. From bath, hair styling, nail care, to anti-tick treatments and hydra spa.",
      features: [
        "Doorstep Home Visit & Store Salon Lounge",
        "Bath, Blow Dry & Fluffing",
        "Breed Specific Hair Trimming & Styling",
        "Nail Trimming & Paw Hygiene",
        "Medicated Anti-Tick & Skin Treatments"
      ],
      href: "/grooming",
      actionText: "View Grooming Packages & Prices",
      icon: <Scissors className="w-8 h-8 text-[#5b3a26]" />,
      image: "/assets/pet_spa_bath.png",
      badge: "Most Popular"
    },
    {
      id: "hydra-spa",
      title: "Luxury Hydra Bath & Coat Spa",
      tagline: "Organic Shampoos, De-shedding & Aromatherapy",
      desc: "Deep-cleansing Hydra Professional baths, soothing oatmeal treatments, gentle blow-drying, and coat conditioning tailored to your pet's breed.",
      features: [
        "Imported Hydra Professional & Bio-Groom Formulas",
        "Anti-Tick, Anti-Fungal & Oatmeal Coat Soaks",
        "Gentle De-shedding & Undercoat Brushing",
        "Blueberry Facial & Aromatherapy Mist",
        "Zero-Stress Doorstep or Salon Lounge Setup"
      ],
      href: "/services/bath-spa-addons",
      actionText: "Explore Bath & Spa",
      icon: <Scissors className="w-8 h-8 text-[#FB6003]" />,
      image: "/assets/pet_spa_bath.png",
      badge: "Signature Spa"
    },
    {
      id: "companion",
      title: "Find a Companion",
      tagline: "Healthy, Certified Puppies & Kittens",
      desc: "Connect with verified, healthy pet companions. We guide you through breed selection, health checkups, and adoption onboarding.",
      features: [
        "Verified & Healthy Companions",
        "Comprehensive Breed Counseling",
        "Initial Health & Vaccination Verification",
        "Post-Adoption Care Guidance",
        "Ethical Companion Matchmaking"
      ],
      href: "/find-a-companion",
      actionText: "Explore Companions",
      icon: <HeartHandshake className="w-8 h-8 text-[#5b3a26]" />,
      image: "/assets/hero_pets_bed.png",
      badge: "Companion Finder"
    },
    {
      id: "insurance",
      title: "Pet Health Insurance Guidance",
      tagline: "Comprehensive Health & Surgery Cover",
      desc: "Protect your pet against unexpected medical bills, accidents, surgeries, and OPD expenses with tailored insurance plans.",
      features: [
        "Cashless Hospitalization & Surgery Coverage",
        "OPD, Doctor Visits & Diagnostic Cover",
        "Accidents & Critical Illness Protection",
        "Fast & Easy Claim Assistance",
        "Tailored Plans for Dogs & Cats of All Ages"
      ],
      href: "/pet-insurance",
      actionText: "Explore Insurance Plans",
      icon: <ShieldCheck className="w-8 h-8 text-[#5b3a26]" />,
      image: "/assets/premium_pet_grooming_box.png",
      badge: "Financial Protection"
    },
    {
      id: "sitting",
      title: "Pet Sitting & Dog Walking",
      tagline: "Personalized At-Home Care & Daily Exercise",
      desc: "Loving, certified pet sitters and walkers ensure your pet stays happy, exercised, and fed in the comfort of their home.",
      features: [
        "Daily Dog Walking & Exercise",
        "In-Home Pet Sitting & Supervision",
        "Feeding & Medication Management",
        "Live Activity Updates & Photos",
        "Flexible Hourly & Daily Visits"
      ],
      href: "/store-booking",
      actionText: "Book Pet Sitter / Walker",
      icon: <Footprints className="w-8 h-8 text-[#5b3a26]" />,
      image: "/assets/pet_spa_bath.png",
      badge: "Loved by Pets"
    },
    {
      id: "boarding",
      title: "Pet Boarding & Daycare",
      tagline: "Safe, Monitored & Cozy Stays",
      desc: "Comfortable, climate-controlled boarding suites with 24/7 care, playtime, and nutritional meal monitoring while you travel.",
      features: [
        "Short-term & Long-term Boarding",
        "Cage-Free Play Areas & Supervision",
        "Customized Feeding & Care Plans",
        "24/7 Trained Pet Attendants On-Site",
        "Daily Video & Photo Reports"
      ],
      href: "/store-booking",
      actionText: "Book Boarding Stay",
      icon: <Home className="w-8 h-8 text-[#5b3a26]" />,
      image: "/assets/servicelogo.png",
      badge: "24/7 Monitored Stay"
    }
  ];

  const servicesFaqs = [
    {
      q: "How much does dog grooming cost in Gurgaon?",
      a: "Dog grooming in Gurgaon at Sniffnsnooz starts at ₹599 for our Basic Bath & Hygiene package. Our Classic Grooming package with hygiene styling is ₹1,399, Signature Breed Styling is ₹1,799, and Luxury Hydra Spa package is ₹2,199. We also offer 4+1 Spa Bath Combo saver packs starting at ₹3,549."
    },
    {
      q: "Is doorstep home grooming better for anxious dogs?",
      a: "Yes! Doorstep home grooming is ideal for nervous or anxious dogs because it eliminates car travel stress, waiting rooms, barking dogs, and unfamiliar salon environments. Your dog gets 1-on-1 personalized attention right in the comfort of your home with our certified stylists."
    },
    {
      q: "How often should my dog be groomed?",
      a: "Dogs generally require grooming every 3 to 6 weeks depending on coat length, breed, and lifestyle. Long-haired breeds (like Shih Tzus, Poodles, and Pomeranians) need grooming every 3-4 weeks to prevent matting, while short-haired breeds (like Labradors and Beagles) benefit from monthly hygiene baths."
    },
    {
      q: "Do you groom cats at home?",
      a: "Yes! Sniffnsnooz provides certified doorstep cat grooming across Gurgaon and Delhi NCR. Our gentle, fear-free cat groomers specialize in cat baths, lion cuts, de-matting, ear cleaning, and nail trimming without anesthesia or stress."
    },
    {
      q: "Do you provide anti-tick grooming?",
      a: "Yes, we offer specialized Anti-Tick & Flea Medicated Grooming (₹1,599). It includes a medicated anti-parasite bath, fine-tooth flea combing, skin-soothing conditioning, and a protective coat shield spray to eliminate ticks safely."
    },
    {
      q: "How long does a grooming session take?",
      a: "A standard Bath & Hygiene session takes about 45 to 60 minutes. Full haircut and luxury spa packages take 75 to 105 minutes depending on breed size, coat condition, and pet behavior. We prioritize gentleness over speed."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Complete Pet Care Services - Sniff & Snooz",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Sniff & Snooz",
      "image": "https://sniffnsnooz.in/assets/snifflogo.png",
      "telephone": "+919818728444",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Delhi NCR",
        "addressCountry": "IN"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Pet Services Catalog",
      "itemListElement": allServices.map((s, idx) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.title,
          "description": s.desc
        },
        "position": idx + 1
      }))
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": servicesFaqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative min-h-screen py-24 page-bg">
        {/* BOTANICAL FOLIAGE ACCENTS */}
        <FoliageAccents position="top-right" size="xl" className="opacity-90" />
        <FoliageAccents position="bottom-left" size="xl" className="opacity-90" />
        {/* PARALLAX BACKGROUND IMAGE */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            ref={parallaxRef}
            src="/assets/servicelogo.png"
            alt="Pet Care Services Overview"
            className="absolute left-1/2 top-[40%] w-[620px] max-w-[98vw] opacity-[0.12] parallax-image select-none"
            style={{ transform: "translate(-50%, -50%)" }}
          />
        </div>

        {/* FLOATING LIGHT SHAPES */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-20 left-10 w-56 h-56 bg-white/50 blur-[90px] rounded-full animate-bounce-slow" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#e6d3c2]/50 blur-[110px] rounded-full animate-bounce-medium" />
        </div>

        {/* CONTAINER */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-10">

          {/* HERO SECTION */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center md:text-left"
            >
              <div className="inline-flex items-center bg-[#FB6003] px-4 py-2 rounded-xl shadow-sm mb-6">
                <img src="/assets/snifflogo-horizontal.webp" alt="Sniff n Snooz" className="h-5 w-auto object-contain" />
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#2b1a12] mb-6 drop-shadow-sm leading-tight">
                Complete Pet Grooming &amp; Spa Services
              </h1>
              <p className="text-base sm:text-lg text-[#6b4a35] max-w-2xl font-medium leading-relaxed mb-8">
                From luxury doorstep grooming, Hydra spa baths, and breed haircuts to paw care, ear cleaning, and coat treatments—everything your dog or cat needs to stay fresh.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Link href="/booking" className="btn-primary !px-7 !py-3.5 flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5" /> Book Doorstep Service
                </Link>
                <a href="tel:+919818728444" className="btn-secondary !px-7 !py-3.5 flex items-center gap-2">
                  <PhoneCall className="w-5 h-5" /> Call Helpline
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 w-full relative"
            >
              <div className="w-full h-[460px] rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-white">
                <Image
                  src="/assets/servicelogo.png"
                  alt="Sniff & Snooz Pet Care Services"
                  fill
                  style={{ objectFit: "cover" }}
                  className="hover:scale-105 transition-transform duration-700 brightness-95"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white/95  p-5 rounded-3xl shadow-2xl border border-white/80 flex items-center gap-4"
              >
                <div className="bg-[#FB6003] rounded-xl px-3 py-2 flex items-center justify-center shadow-sm">
                  <img src="/assets/snifflogo-horizontal.webp" alt="Sniff n Snooz" className="h-5 w-auto object-contain" />
                </div>
                <div className="flex flex-col">
                  <div className="text-xs text-[#7a5741] font-bold">Trusted by 3,000+ Pet Parents</div>
                  <div className="text-sm text-[#2b1a12] font-bold">5.0 Rating across Delhi NCR</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* SERVICES GRID */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#5b3a26] mb-4">
              Explore Our <span className="italic gradient-text">Pet Services</span>
            </h2>
            <p className="text-lg text-[#7a5741] max-w-2xl mx-auto font-medium">
              Everything your pet requires for health, hygiene, protection, and happiness under one roof.
            </p>
          </div>

          <div className="mb-24">
            <StackingCards>
              {allServices.map((service, index) => (
                <div key={service.id} className="flex justify-center w-full">
                  <div className="card-premium p-8 flex flex-col justify-between group cursor-pointer relative overflow-hidden w-full max-w-4xl bg-white/95 backdrop-blur-sm shadow-[0_30px_60px_-15px_rgba(91,58,38,0.2)] hover:shadow-[0_35px_70px_-15px_rgba(91,58,38,0.3)] transition-shadow duration-500 rounded-[2.5rem] border border-white z-10">
                    <span className="absolute top-6 right-6 bg-[#5b3a26]/10 text-[#5b3a26] text-sm px-4 py-1.5 rounded-full font-bold">
                      {service.badge}
                    </span>

                    <div className="md:w-3/4">
                      <div className="p-4 bg-[#f6efe6] rounded-2xl shadow-sm text-[#5b3a26] group-hover:bg-[#5b3a26] group-hover:text-white transition-all duration-300 group-hover:scale-110 w-fit mb-8">
                        {service.icon}
                      </div>

                      <h3 className="text-3xl font-serif font-bold text-[#5b3a26] mb-2 group-hover:text-[#8c5a3b] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#8c5a3b] font-bold uppercase tracking-wider mb-4">
                        {service.tagline}
                      </p>
                      <p className="text-[#7a5741] text-base leading-relaxed mb-8 font-medium">
                        {service.desc}
                      </p>

                      <ul className="space-y-3 mb-8">
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-start text-base text-[#5b3a26]/90 font-medium">
                            <CheckCircle2 className="w-5 h-5 text-[#8c5a3b] mt-0.5 mr-3 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href={service.href} className="mt-2 pt-6 border-t border-[#5b3a26]/10 font-bold text-[#5b3a26] flex items-center justify-between group-hover:text-[#8c5a3b] transition-colors">
                      <span className="text-lg">{service.actionText}</span>
                      <span className="w-10 h-10 rounded-full bg-[#f6efe6] flex items-center justify-center group-hover:bg-[#5b3a26] group-hover:text-white transition-all transform group-hover:translate-x-2">&rarr;</span>
                    </Link>
                  </div>
                </div>
              ))}
            </StackingCards>
          </div>

          {/* WHY CHOOSE US HIGHLIGHTS */}
          <div className="bg-white/95 rounded-3xl p-10 border border-white/80 shadow-xl mb-24">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#5b3a26] mb-3">Why Pet Parents Trust Sniff & Snooz</h3>
              <p className="text-[#7a5741]">Uncompromised safety, certified experts, and doorstep convenience.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { title: "Certified Groomers & Vets", desc: "Trained professionals handling your pet with extreme care & patience.", icon: <Award className="w-8 h-8 text-[#5b3a26]" /> },
                { title: "Doorstep Convenience", desc: "Doorstep home grooming & vet visits right at your location.", icon: <Sparkles className="w-8 h-8 text-[#5b3a26]" /> },
                { title: "100% Organic & Safe", desc: "Skin-friendly, toxin-free, and veterinary-approved products.", icon: <ShieldCheck className="w-8 h-8 text-[#5b3a26]" /> },
                { title: "24/7 Care & Support", desc: "Emergency medical support and monitored pet boarding.", icon: <Clock className="w-8 h-8 text-[#5b3a26]" /> }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/80 shadow-sm flex flex-col items-center">
                  <div className="p-4 bg-[#f6efe6] rounded-2xl mb-4">{item.icon}</div>
                  <h4 className="text-lg font-serif font-bold text-[#5b3a26] mb-2">{item.title}</h4>
                  <p className="text-[#7a5741] text-xs leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQS SECTION WITH ACCORDION */}
          <div className="max-w-4xl mx-auto mb-24">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-[#5b3a26] px-4 py-1.5 rounded-full text-xs font-bold mb-4">
                <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
              </div>
              <h2 className="text-4xl font-serif font-bold text-[#5b3a26] mb-3">Services FAQs</h2>
              <p className="text-[#7a5741]">Everything you need to know about Sniff & Snooz pet services.</p>
            </div>

            <div className="space-y-4">
              {servicesFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white/80  rounded-2xl border border-white/60 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between font-serif font-bold text-lg text-[#5b3a26] hover:text-[#8c5a3b]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-[#5b3a26]" : "text-[#7a5741]"}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-[#7a5741] text-sm leading-relaxed border-t border-[#5b3a26]/10 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* STICKY FLOATING CTA */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
        >
          <Link href="/booking" className="btn-primary shadow-[0_20px_40px_rgba(91,58,38,0.4)] border border-white/20 !px-6 !py-3 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5" /> Book Any Service Now
          </Link>
        </motion.div>
      </section>
    </>
  );
}
