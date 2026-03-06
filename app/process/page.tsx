import type { Metadata } from "next";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import { Handshake, Lock, CheckCircle, BarChart3, RefreshCw, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
    title: "Our Publishing Process — AuthorCraft",
    description: "Learn how AuthorCraft's 5-step publishing process takes you from idea to published book. Transparent, collaborative, and results-driven.",
};

const faqs = [
    { q: "How long does the entire process take?", a: "Timelines vary by project. A full ghostwriting + editing + publishing package typically takes 90–180 days. Rush timelines are available." },
    { q: "Do I own all rights to my book?", a: "Absolutely. You retain 100% of your copyright and all royalties. We work as your service provider, not co-author or publisher of record." },
    { q: "How are revisions handled?", a: "All packages include multiple revision rounds. We work with you until you're completely satisfied before moving to the next stage." },
    { q: "Can I join mid-process?", a: "Yes! If you already have a manuscript, we can start at editing, formatting, or publishing. We tailor our services to exactly where you are." },
    { q: "Who do I communicate with?", a: "You'll have a dedicated project manager as your single point of contact throughout the entire process." },
];

const experienceItems = [
    { icon: Handshake, title: "Dedicated Project Manager", desc: "One person oversees your entire project — keeping you updated, managing the team, and ensuring everything stays on track." },
    { icon: Lock, title: "NDA & Confidentiality", desc: "All team members sign NDAs. Your ideas, manuscript, and personal information are 100% protected." },
    { icon: CheckCircle, title: "Approval at Every Stage", desc: "You review and approve chapter outlines, cover concepts, and formatting before we move forward. Nothing happens without your sign-off." },
    { icon: BarChart3, title: "Regular Progress Reports", desc: "Weekly email updates, milestone tracking, and always-available project dashboard so you always know exactly where things stand." },
    { icon: RefreshCw, title: "Unlimited Revisions", desc: "Within the project scope, revisions are included until you're completely satisfied. We don't call it done until you do." },
    { icon: GraduationCap, title: "Publishing Education", desc: "We explain every decision we make. You'll leave the process understanding publishing inside and out, empowered for your next book." },
];

export default function ProcessPage() {
    return (
        <>
            <section className="pt-36 pb-16 relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
                <div className="max-w-3xl mx-auto px-4 relative">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
                        <span className="w-6 h-px bg-gold" /> How It Works <span className="w-6 h-px bg-gold" />
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
                        From Idea to{" "}
                        <span className="gold-gradient-text">Published Bestseller</span>
                    </h1>
                    <p className="text-lg text-text-secondary leading-relaxed">
                        Our proven 5-step process guides you from initial concept to a published book 
                        on Amazon and global retailers — stress-free and on time.
                    </p>
                </div>
            </section>

            <ProcessTimeline />

            {/* Detailed breakdown */}
            <section className="py-20 bg-navy-light/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="What to Expect"
                        title="Your Author"
                        titleGold="Experience"
                        description="Every step designed for clarity, quality, and your peace of mind."
                    />

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
                        {experienceItems.map((item, i) => {
                            const IconComponent = item.icon;
                            return (
                                <div key={i} className="glass-panel rounded-xl p-5 border border-gold/15 flex gap-4">
                                    <IconComponent className="w-6 h-6 text-gold shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                                        <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading eyebrow="FAQ" title="Common Questions" titleGold="Answered" />
                    <div className="mt-10 space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="glass-panel rounded-xl p-5 border border-gold/15">
                                <h3 className="font-semibold text-white text-sm mb-2">{faq.q}</h3>
                                <p className="text-text-muted text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link href="/contact" className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold">
                            Start Your Book Today →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
