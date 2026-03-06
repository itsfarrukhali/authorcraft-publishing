import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/services";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} — AuthorCraft Publishing`,
    description: service.description.slice(0, 155),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.slug !== slug && s.category === service.category)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-navy via-navy-light to-navy" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.07),transparent)]" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-5xl mb-5 block">{service.icon}</span>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1.5 rounded-full mb-4">
                {service.category}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold"
                >
                  Get a Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="btn-outline-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            {/* Benefits */}
            <div className="glass-panel rounded-2xl p-7 border border-gold/20">
              <h3 className="font-serif text-xl font-bold text-white mb-5">
                What&apos;s Included
              </h3>
              <ul className="space-y-4">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-text-secondary text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-navy-light/50 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-3">
              <span className="w-6 h-px bg-gold" /> Our Process{" "}
              <span className="w-6 h-px bg-gold" />
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              How We Deliver {service.title}
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-linear-to-b from-gold to-transparent" />
            <div className="space-y-6">
              {service.process.map((step, i) => (
                <div key={i} className="flex gap-6 items-start pl-14 relative">
                  <div className="absolute left-0 w-10 h-10 rounded-full glass-panel border border-gold/40 flex items-center justify-center text-sm font-bold text-gold">
                    {i + 1}
                  </div>
                  <div className="glass-panel rounded-xl p-4 border border-white/5 flex-1">
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-white mb-8">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="glass-panel rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-colors group card-hover"
                >
                  <span className="text-3xl mb-3 block">{s.icon}</span>
                  <h3 className="font-serif font-bold text-white group-hover:text-gold transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-2 leading-relaxed line-clamp-2">
                    {s.shortDesc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-text-secondary mb-8">
            Get a personalized quote for {service.title} in 24 hours.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            Request Your Free Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
