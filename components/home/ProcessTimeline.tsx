"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Search, PenTool, FileEdit, Palette, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We dive deep into your vision, goals, target audience, and genre. A dedicated project manager guides you through every decision.",
    icon: Search,
  },
  {
    num: "02",
    title: "Writing",
    desc: "Our ghostwriters craft your manuscript with weekly check-ins and chapter reviews. Your voice, your story — perfectly captured.",
    icon: PenTool,
  },
  {
    num: "03",
    title: "Editing",
    desc: "Three rounds of professional editing — developmental, line, and copy — transform the draft into a polished, publication-ready manuscript.",
    icon: FileEdit,
  },
  {
    num: "04",
    title: "Design",
    desc: "Award-winning designers create your cover art, interior typography, and all visual assets. Print-ready and eBook formats delivered.",
    icon: Palette,
  },
  {
    num: "05",
    title: "Publishing",
    desc: "Your book goes live on Amazon, Barnes & Noble, Apple Books, and 25+ global platforms. We handle all uploads and optimization.",
    icon: Rocket,
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy via-navy-light to-navy" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="Our Process"
          title="5 Steps to Your"
          titleGold="Published Book"
          description="A streamlined, transparent publishing process designed to make your journey stress-free from concept to launch day."
        />

        {/* Desktop Timeline */}
        <div className="mt-16 hidden lg:block">
          {/* Connector line */}
          <div className="relative flex items-start">
            <div className="absolute top-10 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-gold/40 to-transparent" />
            <div className="grid grid-cols-5 gap-6 w-full">
              {steps.map((step, i) => {
                const IconComponent = step.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Number circle */}
                    <div className="relative mb-6">
                      <div className="w-20 h-20 rounded-full glass-panel border-2 border-gold/40 flex flex-col items-center justify-center shadow-lg shadow-gold/10 group-hover:border-gold transition-colors relative z-10">
                        <IconComponent className="w-6 h-6 text-gold" />
                        <span className="text-[10px] text-gold font-bold tracking-wider mt-0.5">
                          {step.num}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="mt-12 lg:hidden space-y-6">
          {steps.map((step, i) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-5 glass-panel rounded-2xl p-5 border border-gold/15"
              >
                <div className="shrink-0 w-14 h-14 rounded-full bg-linear-to-br from-gold/20 to-transparent border border-gold/40 flex flex-col items-center justify-center">
                  <IconComponent className="w-5 h-5 text-gold" />
                  <span className="text-[9px] text-gold font-bold">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
