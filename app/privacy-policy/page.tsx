import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — AuthorCraft Publishing",
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-text-muted text-sm">
            Last updated: January 1, 2025
          </p>
        </div>
        <div className="prose-publishing space-y-6">
          {[
            {
              title: "Information We Collect",
              body: "We collect information you provide directly to us, such as your name, email address, phone number, and project details when you submit a quote request or contact form. We may also collect information automatically when you visit our website, including your IP address, browser type, and pages viewed.",
            },
            {
              title: "How We Use Your Information",
              body: "We use the information we collect to provide, maintain, and improve our services; respond to your inquiries and fulfill your requests; send you project updates and service-related communications; and comply with legal obligations.",
            },
            {
              title: "Information Sharing",
              body: "We do not sell, trade, or otherwise transfer your personal information to outside parties except to trusted third parties who assist us in operating our website and conducting our business, provided those parties agree to keep this information confidential.",
            },
            {
              title: "Data Security",
              body: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.",
            },
            {
              title: "Cookies",
              body: "Our website uses cookies to enhance your experience. You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies through your browser settings.",
            },
            {
              title: "Contact Us",
              body: "If you have questions about this Privacy Policy, please contact us at hello@authorcraft.com or by mail at 1234 Publishing Ave, New York, NY 10001.",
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
