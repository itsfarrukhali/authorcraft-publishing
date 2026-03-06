"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleGold?: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  titleGold,
  description,
  center = true,
  className = "",
}: SectionHeadingProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`${center ? "text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
          <span className="w-6 h-px bg-gold block" />
          {eyebrow}
          <span className="w-6 h-px bg-gold block" />
        </span>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
        {title}
        {titleGold && (
          <>
            {" "}
            <span className="gold-gradient-text">{titleGold}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
      <div className="mt-6 flex items-center gap-3 justify-center">
        <div className="h-px w-12 bg-linear-to-r from-transparent to-gold" />
        <div className="w-2 h-2 rounded-full bg-gold" />
        <div className="h-px w-12 bg-linear-to-l from-transparent to-gold" />
      </div>
    </motion.div>
  );
}
