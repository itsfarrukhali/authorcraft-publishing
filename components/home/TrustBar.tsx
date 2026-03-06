"use client";

import {
  Package,
  BookOpen,
  Apple,
  Headphones,
  Smartphone,
  TabletSmartphone,
  Sparkles,
  PenLine,
  FileText,
  Newspaper,
} from "lucide-react";

export default function TrustBar() {
  const publishers = [
    { name: "Amazon", icon: Package },
    { name: "Barnes & Noble", icon: BookOpen },
    { name: "Apple Books", icon: Apple },
    { name: "Audible", icon: Headphones },
    { name: "Google Play", icon: Smartphone },
    { name: "Kobo", icon: TabletSmartphone },
    { name: "IngramSpark", icon: Sparkles },
    { name: "Draft2Digital", icon: PenLine },
    { name: "Smashwords", icon: FileText },
    { name: "Scribd", icon: Newspaper },
  ];

  const doubled = [...publishers, ...publishers];

  return (
    <section className="py-10 border-y border-gold/15 bg-navy-light/60 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy/50 to-navy-light/50 pointer-events-none" />

      <div className="text-center mb-8 relative z-10">
        <p className="text-xs uppercase tracking-[3px] text-text-muted font-medium">
          Published &amp; Distributed On Leading Platforms
        </p>
      </div>

      {/* Gradient masks */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-navy-light to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-navy-light to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee whitespace-nowrap">
          {doubled.map((pub, i) => {
            const IconComponent = pub.icon;
            return (
              <span
                key={i}
                className="inline-flex items-center gap-2 mx-8 text-sm font-semibold text-text-muted hover:text-gold transition-colors duration-200 cursor-default"
              >
                <IconComponent className="w-5 h-5" />
                {pub.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
