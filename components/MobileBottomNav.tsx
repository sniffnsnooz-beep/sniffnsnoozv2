"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackConversion } from "@/lib/gtag";

export default function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/", icon: "pets" },
    { label: "Grooming", href: "/grooming", icon: "content_cut" },
    { label: "Book Spa", href: "/store-booking", icon: "calendar_month", isCenter: true },
    { label: "Packages", href: "/packages", icon: "spa" },
    { label: "Contact", href: "/contact", icon: "call" },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-[#FFFDF9]/95 backdrop-blur-xl border-t border-orange-200/70 shadow-[0_-4px_20px_rgba(43,26,18,0.08)] md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => trackConversion("mobile_nav_click", { location: item.label })}
                aria-label={`Navigate to ${item.label}`}
                title={item.label}
                className="flex flex-col items-center justify-center min-w-[60px] min-h-[44px] py-1 text-[#3d2410] transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#FB6003] flex items-center justify-center text-white shadow-lg shadow-orange-600/35 -mt-6 active:scale-95 transition-transform ring-4 ring-[#FFFDF9]">
                  <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                </div>
                <span className="text-[11px] mt-1 text-[#FB6003] font-bold tracking-tight">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => trackConversion("mobile_nav_click", { location: item.label })}
              aria-label={`Navigate to ${item.label}`}
              title={item.label}
              className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] py-1 transition-colors ${
                isActive ? "text-[#FB6003] font-bold" : "text-[#6b4a35]"
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              <span className="text-[11px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
