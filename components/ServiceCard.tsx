"use client";

import { useRef, MouseEvent } from "react";
import Link from "next/link";
import { Service } from "@/data/services";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    card.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0px)";
    card.style.transition = "transform 0.5s ease";
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.1s ease";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="relative group h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="h-full glass-panel rounded-2xl p-6 border border-gold/10 group-hover:border-gold/40 transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.4),0_0_30px_rgba(201,168,76,0.08)] cursor-pointer">
          {/* Icon */}
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
            {service.icon}
          </div>

          {/* Category badge */}
          <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-full mb-3">
            {service.category}
          </span>

          {/* Title */}
          <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            {service.shortDesc}
          </p>

          {/* Learn More */}
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold group-hover:gap-3 transition-all duration-300"
          >
            Learn More <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Hover Gold Bottom Line */}
          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-gold to-gold/40 rounded-full group-hover:w-full transition-all duration-500" />
        </div>
      </div>
    </motion.div>
  );
}
