import type { Metadata } from "next";
import PricingSection from "@/components/home/PricingSection";
import SectionHeading from "@/components/SectionHeading";
import { comparisonFeatures } from "@/data/pricing";
import Link from "next/link";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing & Packages — AuthorCraft Publishing",
  description:
    "Transparent publishing package pricing. Starter, Professional, and Premium plans for every author and budget.",
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-36 pb-8 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" /> Transparent Pricing{" "}
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Publishing Packages for{" "}
            <span className="gold-gradient-text">Every Author</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            No hidden fees. No surprises. All packages are fully customizable to
            your specific project needs.
          </p>
        </div>
      </section>

      <PricingSection />

      {/* Comparison Table */}
      <section className="py-16 bg-navy-light/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Compare Plans"
            title="Feature"
            titleGold="Comparison"
            description="See exactly what's included in each package."
          />

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold/20">
                  <th className="text-left py-3 px-4 text-text-secondary font-semibold w-1/2">
                    Feature
                  </th>
                  {["Starter", "Professional", "Premium"].map((p) => (
                    <th
                      key={p}
                      className={`py-3 px-4 text-center font-bold ${
                        p === "Professional" ? "text-gold" : "text-white"
                      }`}
                    >
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((f, i) => (
                  <tr
                    key={i}
                    className={`border-b border-white/5 ${
                      i % 2 === 0 ? "bg-white/2" : ""
                    }`}
                  >
                    <td className="py-3 px-4 text-text-secondary">{f.name}</td>
                    {[f.starter, f.professional, f.premium].map((val, vi) => (
                      <td key={vi} className="py-3 px-4 text-center">
                        {val === "✓" ? (
                          <Check className="w-4 h-4 text-gold mx-auto" />
                        ) : val === "✗" ? (
                          <X className="w-4 h-4 text-gray-600 mx-auto" />
                        ) : (
                          <span
                            className={`text-xs ${
                              vi === 1
                                ? "text-gold font-semibold"
                                : "text-text-secondary"
                            }`}
                          >
                            {val}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Custom Quote */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Need a Custom Package?
          </h2>
          <p className="text-text-secondary mb-8">
            Every project is unique. We&apos;ll build a custom quote based on
            your exact needs and budget.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            Get a Custom Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
