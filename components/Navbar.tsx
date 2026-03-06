"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, BookOpen } from "lucide-react";

const navLinks = [
    { label: "Home", href: "/" },
    {
        label: "Services",
        href: "/services",
        children: [
            { label: "Ghostwriting", href: "/services/ghostwriting" },
            { label: "Book Editing", href: "/services/book-editing" },
            { label: "Cover Design", href: "/services/cover-design" },
            { label: "Book Formatting", href: "/services/book-formatting" },
            { label: "Book Publishing", href: "/services/book-publishing" },
            { label: "Book Marketing", href: "/services/book-marketing" },
            { label: "All Services →", href: "/services" },
        ],
    },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Process", href: "/process" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setActiveDropdown(null);
    }, [pathname]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setActiveDropdown(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                    scrolled
                        ? "bg-navy/95 backdrop-blur-xl border-b border-gold/20 shadow-2xl shadow-black/50"
                        : "bg-transparent"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg group-hover:shadow-gold/30 transition-shadow duration-300">
                                <BookOpen className="w-5 h-5 text-navy" strokeWidth={2.5} />
                            </div>
                            <div>
                                <span className="font-serif text-xl font-bold text-white tracking-wide">
                                    Author<span className="text-gold">Craft</span>
                                </span>
                                <p className="text-[10px] text-text-muted uppercase tracking-widest -mt-0.5">
                                    Publishing
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div ref={dropdownRef} className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) =>
                                link.children ? (
                                    <div key={link.label} className="relative">
                                        <button
                                            onClick={() =>
                                                setActiveDropdown(
                                                    activeDropdown === link.label ? null : link.label
                                                )
                                            }
                                            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                pathname.startsWith("/services")
                                                    ? "text-gold"
                                                    : "text-text-secondary hover:text-white"
                                            } hover:bg-white/5`}
                                        >
                                            {link.label}
                                            <ChevronDown
                                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                                    activeDropdown === link.label ? "rotate-180" : ""
                                                }`}
                                            />
                                        </button>
                                        <AnimatePresence>
                                            {activeDropdown === link.label && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute top-full left-0 mt-2 w-52 bg-navy-light/98 backdrop-blur-xl border border-gold/20 rounded-xl shadow-2xl shadow-black/60 overflow-hidden"
                                                >
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            className="block px-4 py-2.5 text-sm text-text-secondary hover:text-gold hover:bg-gold/5 transition-colors duration-150 border-b border-white/5 last:border-0"
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            pathname === link.href
                                                ? "text-gold"
                                                : "text-text-secondary hover:text-white hover:bg-white/5"
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                )
                            )}
                        </div>

                        {/* CTA Button */}
                        <div className="hidden lg:block">
                            <Link
                                href="/contact"
                                className="btn-gold px-5 py-2.5 rounded-lg text-sm font-bold inline-block relative overflow-hidden"
                            >
                                Get Free Quote
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
                        >
                            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden bg-navy-light/98 backdrop-blur-xl border-t border-gold/20 overflow-hidden"
                        >
                            <div className="max-w-7xl mx-auto px-4 py-6 space-y-1">
                                {navLinks.map((link) => (
                                    <div key={link.label}>
                                        <Link
                                            href={link.href}
                                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                                pathname === link.href
                                                    ? "text-gold bg-gold/10"
                                                    : "text-text-secondary hover:text-white hover:bg-white/5"
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                        {link.children && (
                                            <div className="ml-4 mt-1 space-y-1">
                                                {link.children.slice(0, -1).map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        className="block px-4 py-2 text-xs text-text-muted hover:text-gold transition-colors"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <div className="pt-4">
                                    <Link
                                        href="/contact"
                                        className="btn-gold block text-center py-3 rounded-lg font-bold"
                                    >
                                        Get Free Quote
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </>
    );
}