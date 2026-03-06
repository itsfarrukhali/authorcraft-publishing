"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";
import {
  Heart,
  Briefcase,
  MapPin,
  UserSearch,
  TrendingUp,
  Crown,
  Search,
  Squirrel,
  BarChart3,
  Waves,
  Dumbbell,
  Building2,
} from "lucide-react";

const genres = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Memoir",
  "Business",
  "Romance",
  "Thriller",
  "Self-Help",
];

const books = [
  {
    title: "Whispers in the Wind",
    author: "Sarah M.",
    genre: "Romance",
    color: "from-rose-800 to-rose-600",
    icon: Heart,
  },
  {
    title: "The Leadership Paradox",
    author: "Dr. James C.",
    genre: "Business",
    color: "from-blue-900 to-blue-700",
    icon: Briefcase,
  },
  {
    title: "Crossing the Desert",
    author: "Maria R.",
    genre: "Memoir",
    color: "from-amber-800 to-amber-600",
    icon: MapPin,
  },
  {
    title: "Shadow Protocol",
    author: "David C.",
    genre: "Thriller",
    color: "from-slate-800 to-slate-600",
    icon: UserSearch,
  },
  {
    title: "Rise & Reclaim",
    author: "Amanda F.",
    genre: "Self-Help",
    color: "from-emerald-800 to-emerald-600",
    icon: TrendingUp,
  },
  {
    title: "The Iron Throne Chronicles",
    author: "Robert O.",
    genre: "Fiction",
    color: "from-purple-900 to-purple-700",
    icon: Crown,
  },
  {
    title: "The Cold Case Files",
    author: "Mark S.",
    genre: "Non-Fiction",
    color: "from-gray-800 to-gray-600",
    icon: Search,
  },
  {
    title: "Mango the Brave Fox",
    author: "Jennifer W.",
    genre: "Fiction",
    color: "from-orange-800 to-orange-600",
    icon: Squirrel,
  },
  {
    title: "Markets of Tomorrow",
    author: "Kevin L.",
    genre: "Business",
    color: "from-cyan-800 to-cyan-700",
    icon: BarChart3,
  },
  {
    title: "Ocean of Stars",
    author: "Priya N.",
    genre: "Fiction",
    color: "from-indigo-900 to-indigo-700",
    icon: Waves,
  },
  {
    title: "The Comeback",
    author: "Rachel T.",
    genre: "Memoir",
    color: "from-pink-800 to-pink-600",
    icon: Dumbbell,
  },
  {
    title: "Midnight in Paris",
    author: "Claire B.",
    genre: "Romance",
    color: "from-red-800 to-red-700",
    icon: Building2,
  },
];

export default function PortfolioPreview() {
  const [activeGenre, setActiveGenre] = useState("All");

  const filtered =
    activeGenre === "All"
      ? books
      : books.filter((b) => b.genre === activeGenre);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy tto-navy-light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="Portfolio"
          title="Books We've"
          titleGold="Brought to Life"
          description="A glimpse into our published library — spanning every genre, style, and story imaginable."
        />

        {/* Genre filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeGenre === g
                  ? "bg-gold text-navy"
                  : "glass-panel text-text-secondary hover:text-white hover:border-gold/30"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((book, i) => {
            const IconComponent = book.icon;
            return (
              <motion.div
                key={`${book.title}-${activeGenre}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group cursor-pointer"
              >
                <div
                  className={`aspect-2/3 rounded-xl bg-linear-to-b ${book.color} shadow-xl flex flex-col items-center justify-between p-3 border border-white/10 group-hover:scale-105 group-hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
                  style={{ boxShadow: "inset -3px 0 6px rgba(0,0,0,0.3)" }}
                >
                  <div className="absolute inset-0 bg-linear-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="text-white text-xs font-semibold text-center leading-tight z-10">
                    {book.title}
                  </p>
                  <IconComponent className="w-8 h-8 text-white/80" />
                  <p className="text-white/60 text-[10px] text-center z-10">
                    {book.author}
                  </p>
                </div>
                <div className="mt-2 text-center">
                  <span className="text-[10px] text-gold font-semibold uppercase tracking-wider">
                    {book.genre}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            View Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  );
}
