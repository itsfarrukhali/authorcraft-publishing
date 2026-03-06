import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import StatsSection from "@/components/home/StatsSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUs from "@/components/home/WhyUs";
import BeforeAfterSlider from "@/components/home/BeforeAfterSlider";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import PricingSection from "@/components/home/PricingSection";
import BlogPreview from "@/components/home/BlogPreview";
import FinalCTA from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "AuthorCraft Publishing — Turn Your Story Into a Bestseller",
    description: "Professional ghostwriting, book editing, cover design, and book marketing services. Join 5,000+ authors who trust AuthorCraft.",
};

export default function Home() {
    return (
        <>
            <Hero />
            <TrustBar />
            <StatsSection />
            <ServicesGrid />
            <WhyUs />
            <BeforeAfterSlider />
            <ProcessTimeline />
            <PortfolioPreview />
            <TestimonialsCarousel />
            <PricingSection />
            <BlogPreview />
            <FinalCTA />
        </>
    );
}