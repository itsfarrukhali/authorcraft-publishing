"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Briefcase,
  MapPin,
  HatGlasses,
  TrendingUp,
  Crown,
  Search,
  Squirrel,
  BarChart3,
  Waves,
  Dumbbell,
  Building2,
  Code,
  Sparkles,
  Compass,
  Flame,
  Leaf,
  Cpu,
  Star,
} from "lucide-react";
import React from "react";

const allBooks = [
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
    icon: HatGlasses,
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
    genre: "Children's",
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
  {
    title: "Code Red",
    author: "Alex H.",
    genre: "Thriller",
    color: "from-lime-900 to-lime-800",
    icon: Code,
  },
  {
    title: "The Mindful CEO",
    author: "Sarah K.",
    genre: "Business",
    color: "from-violet-900 to-violet-700",
    icon: Sparkles,
  },
  {
    title: "Lost & Found",
    author: "Tom W.",
    genre: "Self-Help",
    color: "from-teal-800 to-teal-600",
    icon: Compass,
  },
  {
    title: "Dragon's Keep",
    author: "Emma J.",
    genre: "Fiction",
    color: "from-fuchsia-900 to-fuchsia-700",
    icon: Flame,
  },
  {
    title: "The Healing Path",
    author: "Lisa M.",
    genre: "Memoir",
    color: "from-yellow-800 to-yellow-700",
    icon: Leaf,
  },
  {
    title: "First Love, Last Chance",
    author: "Grace P.",
    genre: "Romance",
    color: "from-red-900 to-pink-700",
    icon: Heart,
  },
  {
    title: "AI and the Future",
    author: "Dr. Chen",
    genre: "Non-Fiction",
    color: "from-sky-900 to-sky-700",
    icon: Cpu,
  },
  {
    title: "The Perfect Life",
    author: "Nina R.",
    genre: "Fiction",
    color: "from-green-900 to-green-700",
    icon: Star,
  },
];

const genres = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Memoir",
  "Business",
  "Romance",
  "Thriller",
  "Self-Help",
  "Children's",
];

export default function PortfolioClient() {
  const [activeGenre, setActiveGenre] = useState("All");

  const filtered =
    activeGenre === "All"
      ? allBooks
      : allBooks.filter((b) => b.genre === activeGenre);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10">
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

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map((book, i) => {
          const IconComponent = book.icon;
          return (
            <motion.div
              key={`${book.title}-${activeGenre}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="group cursor-pointer"
            >
              <div
                className={`aspect-2/3 rounded-xl bg-linear-to-b ${book.color} shadow-xl flex flex-col items-center justify-between p-3 border border-white/10 group-hover:scale-105 group-hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
                style={{ boxShadow: "inset -3px 0 6px rgba(0,0,0,0.3)" }}
              >
                <div className="absolute inset-0 bg-linear-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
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
    </>
  );
}
