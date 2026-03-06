import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisScroll from "@/components/lenis";

const playfair = Playfair_Display({
    variable: "--font-serif",
    subsets: ["latin"],
    display: "swap",
});

const inter = Inter({
    variable: "--font-sans",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "AuthorCraft Publishing — Professional Book Publishing Services",
        template: "%s | AuthorCraft Publishing",
    },
    description:
        "AuthorCraft Publishing offers professional ghostwriting, book editing, cover design, book marketing, and full-service publishing for authors worldwide. Transform your story into a bestseller.",
    keywords: [
        "ghostwriting services",
        "book publishing",
        "book editing",
        "book cover design",
        "self-publishing",
        "book marketing",
        "publishing agency",
        "professional ghostwriter",
        "manuscript editing",
        "ebook publishing",
    ],
    authors: [{ name: "AuthorCraft Publishing" }],
    creator: "AuthorCraft Publishing",
    openGraph: {
        title: "AuthorCraft Publishing — Professional Book Publishing Services",
        description:
            "From ghostwriting to global distribution — we help authors publish books that stand out.",
        siteName: "AuthorCraft Publishing",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "AuthorCraft Publishing",
        description: "Professional ghostwriting, editing, cover design, and book marketing services.",
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
            <body className="bg-navy text-white antialiased overflow-x-hidden">
                <LenisScroll />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
