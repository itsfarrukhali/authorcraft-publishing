"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { pricingPlans } from "@/data/pricing";
import { Check, X } from "lucide-react";
import Link from "next/link";

export default function PricingSection() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-navy" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent_60%)]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <SectionHeading
                    eyebrow="Pricing"
                    title="Publishing Packages"
                    titleGold="for Every Author"
                    description="Transparent, all-inclusive pricing with no hidden fees. Every package is customizable to your specific needs."
                />

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {pricingPlans.map((plan, i) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className={`relative rounded-3xl p-7 flex flex-col ${
                                plan.popular
                                    ? "bg-linear-to-b from-gold/15 to-gold/5 border-2 border-gold/50 shadow-2xl shadow-gold/10 scale-105"
                                    : "glass-panel border border-gold/15"
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="bg-linear-to-r from-gold to-gold-light text-navy text-xs font-bold px-5 py-1.5 rounded-full shadow-lg">
                                        MOST POPULAR
                                    </span>
                                </div>
                            )}

                            {/* Plan Header */}
                            <div className="mb-6">
                                <h3 className={`font-serif text-2xl font-bold mb-1 ${plan.popular ? "text-gold" : "text-white"}`}>
                                    {plan.name}
                                </h3>
                                <p className="text-sm text-text-muted">{plan.tagline}</p>
                            </div>

                            {/* Price */}
                            <div className="mb-6 pb-6 border-b border-white/10">
                                <div className="text-4xl font-serif font-bold text-white">
                                    {plan.price}
                                </div>
                                <div className="text-xs text-text-muted mt-1">{plan.priceNote}</div>
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 flex-1 mb-8">
                                {plan.features.map((f, fi) => (
                                    <li key={fi} className="flex items-start gap-3 text-sm">
                                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                                        <span className="text-text-secondary">{f}</span>
                                    </li>
                                ))}
                                {plan.notIncluded.map((f, fi) => (
                                    <li key={fi} className="flex items-start gap-3 text-sm opacity-40">
                                        <X className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                                        <span className="text-text-muted line-through">{f}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <Link
                                href="/contact"
                                className={`block text-center py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                                    plan.popular
                                        ? "btn-gold"
                                        : "btn-outline-gold"
                                }`}
                            >
                                {plan.cta}
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Custom Quote */}
                <div className="mt-12 text-center">
                    <p className="text-text-muted text-sm mb-4">
                        Need something custom? We work with every budget.
                    </p>
                    <Link
                        href="/contact"
                        className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
                    >
                        Get a Custom Quote →
                    </Link>
                </div>
            </div>
        </section>
    );
}
