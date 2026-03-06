import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Terms of Service — AuthorCraft Publishing",
};

export default function TermsPage() {
    return (
        <section className="pt-36 pb-20 relative">
            <div className="absolute inset-0 bg-[#0A0F1E]" />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="mb-12">
                    <Link href="/" className="text-sm text-[#6B7A99] hover:text-[#C9A84C] transition-colors">← Home</Link>
                    <h1 className="font-serif text-4xl font-bold text-white mt-4 mb-2">Terms of Service</h1>
                    <p className="text-[#6B7A99] text-sm">Last updated: January 1, 2025</p>
                </div>
                <div className="prose-publishing space-y-6">
                    {[
                        { title: "Acceptance of Terms", body: "By accessing and using AuthorCraft Publishing's services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services." },
                        { title: "Services", body: "AuthorCraft Publishing provides professional book publishing services including ghostwriting, editing, cover design, formatting, publishing, and marketing. The specific services, deliverables, timeline, and pricing are outlined in your individual service agreement." },
                        { title: "Intellectual Property", body: "All content created by AuthorCraft on your behalf, including ghostwritten manuscripts, becomes your intellectual property upon full payment. We retain no rights to your work. You agree not to reproduce our proprietary processes or templates." },
                        { title: "Confidentiality", body: "We maintain strict confidentiality regarding all client projects. All team members sign NDAs. We will never disclose your project details, personal information, or manuscript content to any third party without your explicit consent." },
                        { title: "Payment Terms", body: "Payment schedules are outlined in individual service agreements. Typically, a deposit is required to begin work, with remaining payments tied to project milestones. All fees are non-refundable except as outlined in our Refund Policy." },
                        { title: "Limitation of Liability", body: "AuthorCraft Publishing's liability is limited to the fees paid for the specific service in question. We are not responsible for lost profits, publication outcomes, or sales performance of published books." },
                        { title: "Governing Law", body: "These terms shall be governed by the laws of the State of New York, United States. Any disputes shall be resolved in the courts of New York County." },
                    ].map((section, i) => (
                        <div key={i}>
                            <h2 className="font-serif text-xl font-bold text-white mb-3">{section.title}</h2>
                            <p className="text-[#B0B9C9] leading-relaxed">{section.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
