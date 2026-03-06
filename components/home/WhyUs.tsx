"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import {
  Lock,
  DollarSign,
  BookOpen,
  CheckCircle2,
  Trophy,
  Rocket,
} from "lucide-react";

const usps = [
  {
    title: "100% Confidentiality",
    desc: "Every project is protected by a strict NDA. Your name, your book — always.",
    icon: Lock,
  },
  {
    title: "All Royalties Are Yours",
    desc: "We never take a cut of your royalties. Every cent you earn is yours to keep.",
    icon: DollarSign,
  },
  {
    title: "All Genres Covered",
    desc: "Fiction, non-fiction, memoir, business, romance, thriller — we specialize in them all.",
    icon: BookOpen,
  },
  {
    title: "100% Original Content",
    desc: "Every manuscript is uniquely crafted and passes plagiarism checks before delivery.",
    icon: CheckCircle2,
  },
  {
    title: "Expert Publishing Team",
    desc: "Former Big Five editors, bestselling ghostwriters, and award-winning designers.",
    icon: Trophy,
  },
  {
    title: "End-to-End Service",
    desc: "From first draft to live on Amazon — we manage the entire publishing pipeline.",
    icon: Rocket,
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-navy-light to-navy" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-125 h-125 bg-gold/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="glass-panel rounded-3xl p-8 border border-gold/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-gold/5 to-transparent pointer-events-none" />

              {/* Book Stack Visual */}
              <div className="relative h-64 flex items-end justify-center gap-3">
                {[
                  {
                    h: "h-40",
                    color: "from-purple-900 to-purple-700",
                    tilt: "-rotate-6",
                  },
                  {
                    h: "h-52",
                    color: "from-gold to-gold-dark",
                    tilt: "rotate-0",
                  },
                  {
                    h: "h-44",
                    color: "from-blue-900 to-blue-700",
                    tilt: "rotate-6",
                  },
                ].map((book, i) => (
                  <div
                    key={i}
                    className={`w-24 ${book.h} bg-linear-to-b ${book.color} rounded-lg shadow-2xl ${book.tilt} transform transition-transform hover:scale-105 relative`}
                    style={{
                      boxShadow:
                        "inset -4px 0 8px rgba(0,0,0,0.3), 4px 4px 20px rgba(0,0,0,0.5)",
                    }}
                  >
                    <div className="absolute inset-x-2 top-4 bottom-4 border border-white/10 rounded-sm" />
                    <div className="absolute bottom-6 left-0 right-0 text-center">
                      <div className="w-8 h-0.5 bg-white/30 mx-auto mb-1" />
                      <div className="w-12 h-0.5 bg-white/20 mx-auto" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass-gold rounded-2xl px-5 py-3 shadow-xl">
                <div className="text-2xl font-serif font-bold text-gold">
                  5,000+
                </div>
                <div className="text-xs text-text-muted">Books Published</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass-gold rounded-2xl px-4 py-3 shadow-xl">
                <div className="text-2xl font-serif font-bold text-gold">
                  98%
                </div>
                <div className="text-xs text-text-muted">Satisfaction Rate</div>
              </div>
            </div>
          </motion.div>

          {/* Right: USPs */}
          <div>
            <SectionHeading
              eyebrow="Why AuthorCraft"
              title="The Publishing Partner"
              titleGold="You Deserve"
              description="We've helped over 500 authors achieve their publishing dreams. Here's why they choose us."
              center={false}
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {usps.map((usp, i) => {
                const IconComponent = usp.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-gold/20 transition-colors group"
                  >
                    <IconComponent className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white text-sm mb-1 group-hover:text-gold transition-colors">
                        {usp.title}
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {usp.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm"
              >
                Learn Our Story →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
