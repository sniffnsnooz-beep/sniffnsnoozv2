'use client';
import { cn } from '@/lib/utils';
import React from 'react';
import Link from 'next/link';
import { Scissors, Store, ChevronRight } from 'lucide-react';

export default function PriorityCareSpotlight({
  classname,
}: {
  classname?: string;
}) {
  return (
    <section className="w-full max-w-7xl mx-auto py-10 px-4 sm:px-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-4xl font-elsie font-black text-charcoal-dark">
          Two Ways to Pamper Your Pet
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant max-w-lg mx-auto mt-2">
          Enjoy certified organic pet grooming right at your doorstep or visit our luxury salon lounge in Sector 65, Gurugram.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1: DOORSTEP HOME GROOMING */}
        <Link
          href="/grooming"
          className={cn(
            'border border-orange-500/30 relative group cursor-pointer min-h-[300px] sm:min-h-[330px] flex flex-col items-center justify-center p-7 sm:p-8 bg-gradient-to-b from-[#3d2410] to-[#221308] text-amber-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-200',
            classname
          )}
        >
          <div className="relative z-10 flex flex-col items-center text-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-[#FB6003]/20 border border-[#FB6003]/40 flex items-center justify-center text-[#FB6003] group-hover:bg-[#FB6003] group-hover:text-white transition-colors duration-200">
              <Scissors className="w-8 h-8" />
            </div>

            <h3 className="font-elsie text-2xl sm:text-3xl font-black text-white">
              Doorstep Home Grooming
            </h3>

            <p className="text-sm text-orange-100/85 max-w-sm leading-relaxed">
              Warm organic oat baths, breed haircuts, de-shedding, nail trimming and ear care in the comfort of your home.
            </p>

            <div className="mt-2 inline-flex items-center gap-2 bg-[#FB6003] group-hover:bg-[#e55500] text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg transition-colors">
              <span>Book Doorstep Spa</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </Link>

        {/* CARD 2: FLAGSHIP SALON SPA LOUNGE */}
        <Link
          href="/store-booking"
          className={cn(
            'border border-amber-500/25 relative group cursor-pointer min-h-[300px] sm:min-h-[330px] flex flex-col items-center justify-center p-7 sm:p-8 bg-gradient-to-b from-[#2b1a12] to-[#1a0f0a] text-amber-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-200',
            classname
          )}
        >
          <div className="relative z-10 flex flex-col items-center text-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-200">
              <Store className="w-8 h-8" />
            </div>

            <h3 className="font-elsie text-2xl sm:text-3xl font-black text-white">
              Flagship Salon Lounge
            </h3>

            <p className="text-sm text-orange-100/85 max-w-sm leading-relaxed">
              Visit Emerald Plaza, Sector 65, Gurugram for Hydra luxury spa baths, aromatherapy coats and bespoke breed styling.
            </p>

            <div className="mt-2 inline-flex items-center gap-2 bg-white text-[#2b1a12] group-hover:bg-orange-50 font-bold text-sm px-6 py-3 rounded-full shadow-lg transition-colors">
              <span>Book Salon Visit</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
