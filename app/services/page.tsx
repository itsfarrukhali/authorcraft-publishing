import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Publishing Services — AuthorCraft",
  description:
    "Explore AuthorCraft's 14 professional publishing services: ghostwriting, editing, cover design, book marketing, and more.",
};

export default function ServicesPage() {
  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" />
            What We Do
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            All Our{" "}
            <span className="gold-gradient-text">Publishing Services</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            From your first words to global bookstore shelves — we provide every
            publishing service you need, all under one roof.
          </p>
        </div>
      </section>

      {/* Services by Category */}
      {categories.map((cat) => (
        <section key={cat} className="py-12 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-serif text-2xl font-bold text-white">
                {cat} Services
              </h2>
              <div className="flex-1 h-px bg-linear-to-r from-gold/30 to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {services
                .filter((s) => s.category === cat)
                .map((service, i) => (
                  <ServiceCard key={service.slug} service={service} index={i} />
                ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-text-secondary mb-8">
            Our publishing consultants will assess your project and recommend
            the perfect package.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            Get a Free Consultation →
          </Link>
        </div>
      </section>
    </>
  );
}
