"use client";

import { useEffect, useRef } from "react";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsCarousel() {
  const track1 = useRef<HTMLDivElement>(null);
  const track2 = useRef<HTMLDivElement>(null);

  // Auto-scroll using CSS animation; no JS needed for smooth infinite scroll
  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy-light to-navy" />
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-225 h-100 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative mb-12">
        <SectionHeading
          eyebrow="Client Stories"
          title="What Our Authors"
          titleGold="Say About Us"
          description="Real results from real authors. Join thousands of writers who trusted AuthorCraft with their publishing journey."
        />
      </div>

      {/* Row 1 — left scroll */}
      <div className="relative overflow-hidden mb-5">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-navy-light to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-navy-light to-transparent z-10 pointer-events-none" />
        <div
          ref={track1}
          className="flex gap-5"
          style={{
            animation: "marquee 40s linear infinite",
            width: "max-content",
          }}
        >
          {[...row1, ...row1].map((t, i) => (
            <div key={i} className="w-80 shrink-0">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — right scroll */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-navy to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-navy to-transparent z-10 pointer-events-none" />
        <div
          ref={track2}
          className="flex gap-5"
          style={{
            animation: "marquee 35s linear infinite reverse",
            width: "max-content",
          }}
        >
          {[...row2, ...row2].map((t, i) => (
            <div key={i} className="w-80 shrink-0">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
