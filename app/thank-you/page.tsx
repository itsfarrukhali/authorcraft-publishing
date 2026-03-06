import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You — AuthorCraft Publishing",
  description:
    "Thank you for reaching out to AuthorCraft Publishing. We'll be in touch within 24 hours.",
};

export default function ThankYouPage() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-linear-to-br from-navy via-navy-light to-navy" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08),transparent_70%)]" />

      <div className="max-w-xl mx-auto px-4 text-center relative z-10">
        <div className="w-20 h-20 mx-auto rounded-full bg-linear-to-br from-gold/20 to-gold/5 border-2 border-gold/40 flex items-center justify-center mb-8 animate-glow">
          <CheckCircle className="w-10 h-10 text-gold" />
        </div>

        <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
          We Got Your <span className="gold-gradient-text">Message!</span>
        </h1>

        <p className="text-lg text-text-secondary mb-6 leading-relaxed">
          Thank you for reaching out. One of our publishing consultants will
          review your project details and get back to you within{" "}
          <strong className="text-white">24 hours</strong>.
        </p>

        <div className="glass-gold rounded-2xl p-6 border border-gold/25 mb-8 text-left">
          <p className="text-sm font-bold text-gold mb-3 uppercase tracking-widest">
            What happens next?
          </p>
          <ul className="space-y-3">
            {[
              "Check your inbox — a confirmation email is on its way",
              "Our consultant will review your project details",
              "You'll receive a personalized quote within 24 hours",
              "We'll schedule a free consultation call at your convenience",
            ].map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-text-secondary"
              >
                <span className="w-5 h-5 rounded-full bg-gold/20 border border-gold/40 shrink-0 flex items-center justify-center text-xs font-bold text-gold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-gold px-7 py-3 rounded-xl font-bold">
            Back to Home
          </Link>
          <Link
            href="/blog"
            className="btn-outline-gold px-7 py-3 rounded-xl font-bold"
          >
            Read Our Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
