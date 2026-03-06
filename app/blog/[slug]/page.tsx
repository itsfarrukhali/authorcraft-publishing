import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Clock, User, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — AuthorCraft Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className={`pt-36 pb-16 relative overflow-hidden`}>
        <div
          className={`absolute inset-0 bg-linear-to-br ${post.coverGradient} to-navy opacity-30`}
        />
        <div className="absolute inset-0 bg-linear-to-br from-navy/60 via-navy/80 to-navy" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="flex gap-3 mb-5">
            <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/30 px-2.5 py-1 rounded-full">
              {post.category}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-text-muted">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-gold" /> {post.author}
            </span>
            <span>{post.authorRole}</span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" /> {post.readTime}
            </span>
            <span>{post.date}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          {/* Article */}
          <article className="lg:col-span-2">
            <p className="text-lg text-text-secondary leading-relaxed mb-8 border-l-2 border-gold pl-5 italic">
              {post.excerpt}
            </p>
            <div className="prose-publishing space-y-4">
              {post.content.split("\n").map((line, i) => {
                if (line.startsWith("## "))
                  return (
                    <h2
                      key={i}
                      className="font-serif text-2xl font-bold text-white mt-8 mb-4"
                    >
                      {line.slice(3)}
                    </h2>
                  );
                if (line.startsWith("### "))
                  return (
                    <h3
                      key={i}
                      className="font-serif text-xl font-bold text-white mt-6 mb-3"
                    >
                      {line.slice(4)}
                    </h3>
                  );
                if (line.trim() === "") return null;
                return (
                  <p key={i} className="text-text-secondary leading-relaxed">
                    {line}
                  </p>
                );
              })}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Author Card */}
            <div className="glass-panel rounded-2xl p-5 border border-gold/15">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-gold to-gold-dark flex items-center justify-center text-navy font-bold mb-3">
                {post.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h4 className="font-serif font-bold text-white">{post.author}</h4>
              <p className="text-xs text-gold mb-2">{post.authorRole}</p>
              <p className="text-xs text-text-muted leading-relaxed">
                Expert publishing insights from the AuthorCraft team.
              </p>
            </div>

            {/* CTA */}
            <div className="glass-gold rounded-2xl p-5 border border-gold/25">
              <h4 className="font-serif font-bold text-white mb-2">
                Ready to Publish?
              </h4>
              <p className="text-xs text-text-muted mb-4 leading-relaxed">
                Get a free quote and start your publishing journey today.
              </p>
              <Link
                href="/contact"
                className="btn-gold block text-center py-2.5 rounded-xl text-sm font-bold"
              >
                Get Free Quote
              </Link>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div className="glass-panel rounded-2xl p-5 border border-gold/15">
                <h4 className="font-serif font-bold text-white mb-4">
                  Related Articles
                </h4>
                <div className="space-y-4">
                  {related.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="block group"
                    >
                      <p className="text-sm text-text-secondary group-hover:text-gold transition-colors leading-snug line-clamp-2">
                        {p.title}
                      </p>
                      <span className="text-xs text-text-muted mt-1 block">
                        {p.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
