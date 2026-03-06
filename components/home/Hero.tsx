"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ParticleBackground from "@/components/ParticleBackground";
import { ArrowRight, Play } from "lucide-react";

const words = ["Stories", "Ideas", "Visions", "Dreams", "Legacies"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep multi-layer background */}
      <div className="absolute inset-0 bg-navy">
        <div className="absolute inset-0 bg-linear-to-br from-navy via-navy-light to-[#060B16]" />
        {/* Radial glows */}
        <div className="absolute top-1/4 left-1/3 w-150 h-150 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-125 h-125 bg-gold/4 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-transparent to-navy/80" />
      </div>

      {/* Particle Canvas */}
      <ParticleBackground />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-3 glass-gold px-5 py-2.5 rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            Premium Publishing Services
          </span>
          <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4"
        >
          We Turn Your{" "}
          <span className="gold-shimmer-text relative inline-block">
            Stories
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 6C50 2 150 1 298 6"
                stroke="#C9A84C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <br />
          Into Published <span className="text-white">Bestsellers</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed mt-8 mb-12"
        >
          From ghostwriting to global distribution — AuthorCraft provides
          end-to-end publishing services for authors who refuse to compromise on
          quality.
          <span className="text-gold font-medium">
            {" "}
            5,000+ books published.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/contact"
            className="btn-gold group flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold shadow-lg shadow-gold/20"
          >
            Get a Free Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/portfolio"
            className="btn-outline-gold group flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold"
          >
            <Play className="w-4 h-4 fill-current" />
            See Our Work
          </Link>
        </motion.div>

        {/* Stats Preview Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="inline-flex flex-wrap items-center justify-center gap-8 glass-panel rounded-2xl px-8 py-4"
        >
          {[
            { num: "5,000+", label: "Books Published" },
            { num: "98%", label: "Client Satisfaction" },
            { num: "50+", label: "Expert Writers" },
            { num: "15+", label: "Years Experience" },
          ].map((stat, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-xl font-bold font-serif text-gold">
                {stat.num}
              </div>
              <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-muted uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-12 bg-linear-to-b from-gold to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
