"use client";

import { useRef, MouseEvent } from "react";
import { Star } from "lucide-react";
import { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-gold/15 flex flex-col gap-4 h-full shadow-xl">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-gold text-gold" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-text-secondary leading-relaxed flex-1 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/5">
        <div className="w-10 h-10 rounded-full bg-linear-to-br from-gold to-gold-dark flex items-center justify-center text-navy font-bold text-sm shrink-0">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-text-muted text-xs">{testimonial.role}</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-gold text-xs font-semibold">{testimonial.genre}</p>
          <p className="text-text-muted text-xs truncate max-w-30">
            {testimonial.bookTitle}
          </p>
        </div>
      </div>
    </div>
  );
}
