"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { blogPosts } from "@/data/blog";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

export default function BlogPreview() {
  const preview = blogPosts.slice(0, 3);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="Blog"
          title="Publishing Insights &"
          titleGold="Author Resources"
          description="Expert advice on writing, publishing, and marketing your book — straight from our team."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {preview.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group glass-panel rounded-2xl overflow-hidden border border-gold/10 hover:border-gold/30 transition-all duration-300 card-hover"
            >
              {/* Gradient Cover */}
              <div
                className={`h-40 bg-linear-to-br ${post.coverGradient} to-navy relative flex items-center justify-center`}
              >
                <div className="text-5xl">📖</div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/15 border border-gold/30 px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {post.author}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-white mb-3 group-hover:text-gold transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold group-hover:gap-3 transition-all duration-300"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
          >
            View All Articles →
          </Link>
        </div>
      </div>
    </section>
  );
}
