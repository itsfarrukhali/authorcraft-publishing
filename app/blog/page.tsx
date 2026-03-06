import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Clock, User, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — AuthorCraft Publishing",
  description:
    "Publishing tips, ghostwriting insights, and book marketing strategies from AuthorCraft's team of publishing experts.",
};

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map((p) => p.category))];

  return (
    <>
      <section className="pt-36 pb-16 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-linear-to-b from-navy to-navy-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" /> Publishing Blog{" "}
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Insights for{" "}
            <span className="gold-gradient-text">Ambitious Authors</span>
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Expert publishing tips, ghostwriting secrets, and marketing
            strategies from our team.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/blog/${blogPosts[0].slug}`}
            className="group block glass-panel rounded-3xl overflow-hidden border border-gold/15 hover:border-gold/30 transition-all duration-300 card-hover"
          >
            <div className="grid lg:grid-cols-2">
              <div
                className={`h-64 lg:h-auto bg-linear-to-br ${blogPosts[0].coverGradient} to-navy flex items-center justify-center`}
              >
                <span className="text-8xl">📖</span>
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/30 px-2.5 py-1 rounded-full">
                    Featured
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-text-secondary bg-white/5 px-2.5 py-1 rounded-full">
                    {blogPosts[0].category}
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-gold transition-colors leading-snug">
                  {blogPosts[0].title}
                </h2>
                <p className="text-text-muted mb-5 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-text-muted mb-5">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {blogPosts[0].readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {blogPosts[0].author}
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-gold group-hover:gap-4 transition-all">
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group glass-panel rounded-2xl overflow-hidden border border-gold/10 hover:border-gold/30 transition-all duration-300 card-hover"
              >
                <div
                  className={`h-40 bg-linear-to-br ${post.coverGradient} to-navy flex items-center justify-center relative`}
                >
                  <span className="text-5xl">📝</span>
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/15 border border-gold/30 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-text-muted mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
