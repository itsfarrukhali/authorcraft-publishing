"use client";

import { useRef, useState, useCallback } from "react";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";

export default function BeforeAfterSlider() {
    const [position, setPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const updatePosition = useCallback((clientX: number) => {
        const container = containerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        setPosition(Math.min(95, Math.max(5, x)));
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) updatePosition(e.clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (isDragging) updatePosition(e.touches[0].clientX);
    };

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-navy" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <SectionHeading
                    eyebrow="Cover Design"
                    title="Before & After:"
                    titleGold="The AuthorCraft Transformation"
                    description="See the dramatic difference professional cover design makes. Drag the slider to reveal."
                />

                <motion.div
                    ref={containerRef}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-12 relative rounded-3xl overflow-hidden shadow-2xl border border-gold/20 cursor-col-resize select-none"
                    style={{ height: "400px" }}
                    onMouseMove={handleMouseMove}
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => setIsDragging(false)}
                    onMouseLeave={() => setIsDragging(false)}
                    onTouchMove={handleTouchMove}
                    onTouchStart={() => setIsDragging(true)}
                    onTouchEnd={() => setIsDragging(false)}
                >
                    {/* AFTER (right side — full) */}
                    <div className="absolute inset-0 bg-linear-to-br from-[#1a0f2e] via-[#2d1b69] to-navy flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-48 h-64 mx-auto bg-linear-to-b from-gold to-gold-dark rounded-xl shadow-2xl flex flex-col items-center justify-between p-5 relative overflow-hidden">
                                <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent" />
                                <div className="text-navy font-serif font-bold text-lg text-center z-10">
                                    Shadows of Tomorrow
                                </div>
                                <div className="w-32 h-32 rounded-full bg-navy/30 flex items-center justify-center text-6xl z-10">
                                    🌌
                                </div>
                                <div className="text-navy text-xs font-semibold z-10">James Carter</div>
                            </div>
                            <div className="mt-4 text-gold font-bold text-sm uppercase tracking-widest">AFTER</div>
                            <div className="text-text-muted text-xs mt-1">Professional AuthorCraft Design</div>
                        </div>
                    </div>

                    {/* BEFORE (left side — clipped) */}
                    <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                    >
                        <div
                            className="absolute inset-0 bg-linear-to-br from-[#1a1a1a] to-[#2d2d2d]"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(45deg, #222 0, #222 1px, transparent 0, transparent 50%), repeating-linear-gradient(-45deg, #222 0, #222 1px, transparent 0, transparent 50%)",
                                backgroundSize: "20px 20px",
                            }}
                        />
                        <div className="text-center relative z-10">
                            <div className="w-48 h-64 mx-auto bg-linear-to-b from-gray-700 to-gray-800 rounded-xl shadow-xl flex flex-col items-center justify-between p-5">
                                <div className="text-white font-sans text-base text-center font-normal">
                                    Shadows of Tomorrow
                                </div>
                                <div className="w-24 h-24 rounded bg-gray-600 flex items-center justify-center text-gray-400 text-3xl">
                                    📄
                                </div>
                                <div className="text-gray-400 text-xs">James Carter</div>
                            </div>
                            <div className="mt-4 text-gray-400 font-bold text-sm uppercase tracking-widest">BEFORE</div>
                            <div className="text-gray-500 text-xs mt-1">Original Manuscript Cover</div>
                        </div>
                    </div>

                    {/* Slider handle */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-gold shadow-[0_0_20px_rgba(201,168,76,0.8)] z-20"
                        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
                    >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-gold rounded-full shadow-xl flex items-center justify-center text-navy font-bold">
                            ⟷
                        </div>
                    </div>

                    {/* Labels */}
                    <div className="absolute top-4 left-4 bg-black/60 rounded-lg px-3 py-1.5 text-xs text-gray-400 font-semibold backdrop-blur-sm">
                        BEFORE
                    </div>
                    <div className="absolute top-4 right-4 bg-gold/20 rounded-lg px-3 py-1.5 text-xs text-gold font-semibold backdrop-blur-sm border border-gold/30">
                        AFTER
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
