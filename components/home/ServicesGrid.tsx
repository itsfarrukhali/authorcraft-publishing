import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesGrid() {
    return (
        <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Our Services"
                    title="Everything You Need to"
                    titleGold="Publish & Succeed"
                    description="From the first word to global distribution — our full-service publishing agency handles every step of your author journey."
                />

                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {services.map((service, i) => (
                        <ServiceCard key={service.slug} service={service} index={i} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href="/services"
                        className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
                    >
                        Explore All Services <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
