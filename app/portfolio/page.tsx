import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book Portfolio — AuthorCraft Publishing",
  description:
    "Browse our portfolio of 5,000+ published books across every genre. See what AuthorCraft authors have achieved.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-36 pb-16 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" /> Our Work{" "}
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Books We&apos;ve{" "}
            <span className="gold-gradient-text">Brought to Life</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Over 5,000 titles published across every genre. Filter by category
            to explore our library.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioClient />
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Ready to Add Your Book?
          </h2>
          <p className="text-text-secondary mb-8">
            Your book could be part of our next portfolio update. Let&apos;s
            make it happen.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            Start Your Project →
          </Link>
        </div>
      </section>
    </>
  );
}
