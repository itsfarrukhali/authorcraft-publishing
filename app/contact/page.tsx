import type { Metadata } from "next";
import FinalCTA from "@/components/home/FinalCTA";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — AuthorCraft Publishing",
  description:
    "Get in touch with AuthorCraft Publishing. Request a free quote, ask a question, or speak with a publishing consultant.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@authorcraft.com",
    href: "mailto:hello@authorcraft.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (800) 555-1234",
    href: "tel:+18005551234",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "1234 Publishing Ave, New York, NY 10001",
    href: null,
  },
  { icon: Clock, label: "Hours", value: "Mon–Fri: 9am–6pm EST", href: null },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 pb-12 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" /> Contact Us{" "}
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-5">
            Let&apos;s Start Your{" "}
            <span className="gold-gradient-text">Publishing Journey</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Whether you have a finished manuscript or just an idea — we&apos;d
            love to hear from you. Our publishing consultants respond within 24
            hours.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
              <div
                key={i}
                className="glass-panel rounded-xl p-5 border border-gold/15 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <p className="text-xs text-text-muted uppercase tracking-widest mb-1">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="text-sm text-text-secondary hover:text-gold transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-text-secondary">{value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
