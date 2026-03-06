"use client";

import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin, Twitter, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";

const footerServices = [
    { label: "Ghostwriting", href: "/services/ghostwriting" },
    { label: "Book Editing", href: "/services/book-editing" },
    { label: "Cover Design", href: "/services/cover-design" },
    { label: "Book Formatting", href: "/services/book-formatting" },
    { label: "Book Publishing", href: "/services/book-publishing" },
    { label: "eBook Conversion", href: "/services/ebook-conversion" },
    { label: "Book Marketing", href: "/services/book-marketing" },
    { label: "Press Release", href: "/services/press-release" },
];

const footerCompany = [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Our Process", href: "/process" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
];

const footerLegal = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
];

const socials = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
    return (
        <footer className="bg-[#060B16] border-t border-gold/20 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-gold/3 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Grid */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-gold to-gold-dark flex items-center justify-center">
                                <BookOpen className="w-5 h-5 text-navy" strokeWidth={2.5} />
                            </div>
                            <div>
                                <span className="font-serif text-xl font-bold text-white">
                                    Author<span className="text-gold">Craft</span>
                                </span>
                                <p className="text-[10px] text-text-muted uppercase tracking-widest -mt-0.5">
                                    Publishing
                                </p>
                            </div>
                        </Link>
                        <p className="text-sm text-text-muted leading-relaxed mb-6">
                            Transforming ideas into published books since 2009. Over 5,000 authors
                            trust AuthorCraft to bring their stories to life.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <a href="mailto:hello@authorcraft.com" className="flex items-center gap-3 text-sm text-text-secondary hover:text-gold transition-colors">
                                <Mail className="w-4 h-4 text-gold" />
                                hello@authorcraft.com
                            </a>
                            <a href="tel:+18005551234" className="flex items-center gap-3 text-sm text-text-secondary hover:text-gold transition-colors">
                                <Phone className="w-4 h-4 text-gold" />
                                +1 (800) 555-1234
                            </a>
                            <div className="flex items-start gap-3 text-sm text-text-secondary">
                                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                                1234 Publishing Ave, New York, NY 10001
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3 mt-6">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/30 transition-all duration-200"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-serif text-white font-semibold mb-6 text-lg">Services</h4>
                        <ul className="space-y-3">
                            {footerServices.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-gold transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-serif text-white font-semibold mb-6 text-lg">Company</h4>
                        <ul className="space-y-3">
                            {footerCompany.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-gold transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <h4 className="font-serif text-white font-semibold mt-8 mb-4 text-lg">Legal</h4>
                        <ul className="space-y-3">
                            {footerLegal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-gold transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-white font-semibold mb-3 text-lg">
                            Publishing Insider
                        </h4>
                        <p className="text-sm text-text-muted mb-6 leading-relaxed">
                            Get exclusive publishing tips, industry insights, and author success stories every week.
                        </p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                            />
                            <button
                                type="submit"
                                className="btn-gold w-full py-3 rounded-xl text-sm font-bold"
                            >
                                Subscribe Free
                            </button>
                        </form>
                        <p className="text-xs text-text-muted mt-3">
                            No spam. Unsubscribe anytime.
                        </p>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-3 mt-8">
                            {["Amazon Partner", "B&N Certified", "Apple Books", "IngramSpark"].map((badge) => (
                                <div
                                    key={badge}
                                    className="glass-panel rounded-lg px-3 py-2 text-center text-xs text-text-muted"
                                >
                                    {badge}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Gold Divider */}
                <div className="gold-divider" />

                {/* Bottom Bar */}
                <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-text-muted">
                        © {new Date().getFullYear()} AuthorCraft Publishing. All rights reserved.
                    </p>
                    <p className="text-sm text-text-muted">
                        Made with{" "}
                        <span className="text-gold">♥</span>
                        {" "}for authors worldwide
                    </p>
                </div>
            </div>
        </footer>
    );
}