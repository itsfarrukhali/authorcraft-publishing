import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy — AuthorCraft Publishing",
};

export default function RefundPolicyPage() {
  return (
    <section className="pt-36 pb-20 relative">
      <div className="absolute inset-0 bg-navy" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mb-12">
          <Link
            href="/"
            className="text-sm text-text-muted hover:text-gold transition-colors"
          >
            ← Home
          </Link>
          <h1 className="font-serif text-4xl font-bold text-white mt-4 mb-2">
            Refund Policy
          </h1>
          <p className="text-text-muted text-sm">
            Last updated: January 1, 2025
          </p>
        </div>
        <div className="prose-publishing space-y-6">
          {[
            {
              title: "Our Commitment",
              body: "At AuthorCraft Publishing, we are committed to delivering exceptional quality work. Our refund policy is designed to be fair and transparent, protecting both our clients and our team.",
            },
            {
              title: "Deposits",
              body: "Initial deposits are generally non-refundable as they cover project onboarding, team assignment, and preliminary work. However, if work has not yet begun, we may offer a partial or full deposit refund at our discretion.",
            },
            {
              title: "Milestone Payments",
              body: "Payments made upon delivery of completed milestones (chapters, cover designs, etc.) are non-refundable for that completed milestone. If you are not satisfied with a deliverable, we offer unlimited revisions within the project scope.",
            },
            {
              title: "Project Cancellation",
              body: "If you cancel a project mid-progress, you will be billed for work completed up to the point of cancellation plus a 20% administrative fee. Any payments in excess of services rendered will be refunded.",
            },
            {
              title: "Quality Disputes",
              body: "If you believe delivered work does not meet the agreed-upon standards, please contact us within 7 days of delivery. We will review your concerns and offer revisions, alternative solutions, or partial refunds as appropriate.",
            },
            {
              title: "How to Request a Refund",
              body: "Contact our client services team at hello@authorcraft.com with your order details and the reason for your refund request. We will respond within 3 business days and process approved refunds within 10 business days.",
            },
          ].map((section, i) => (
            <div key={i}>
              <h2 className="font-serif text-xl font-bold text-white mb-3">
                {section.title}
              </h2>
              <p className="text-text-secondary leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
