import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — AuthorCraft Publishing",
  description:
    "Learn about AuthorCraft Publishing — our story, mission, and the team of editors, ghostwriters, and designers dedicated to your publishing success.",
};

const team = [
  {
    name: "Victoria Chase",
    role: "Founder & CEO",
    bio: "Former Random House editor with 20+ years in publishing.",
    emoji: "👩‍💼",
  },
  {
    name: "Marcus Webb",
    role: "Lead Ghostwriter",
    bio: "50+ published books across fiction and non-fiction. NYT ghostwriter.",
    emoji: "✍️",
  },
  {
    name: "Sophie Reeves",
    role: "Creative Director",
    bio: "Award-winning cover designer. 2,000+ covers created globally.",
    emoji: "🎨",
  },
  {
    name: "Daniel Park",
    role: "Publishing Strategist",
    bio: "Amazon insider. Expert in KDP optimization and launch marketing.",
    emoji: "📈",
  },
  {
    name: "Emily Clarke",
    role: "Head Editor",
    bio: "PhD in Literature. Former Penguin Random House developmental editor.",
    emoji: "📝",
  },
  {
    name: "Rachel Torres",
    role: "Marketing Director",
    bio: "Launched 300+ books to bestseller status. BookBub and social expert.",
    emoji: "📣",
  },
];

const milestones = [
  {
    year: "2009",
    event: "AuthorCraft founded in New York with a team of 3 editors.",
  },
  {
    year: "2012",
    event: "Expanded ghostwriting division. First 100 books published.",
  },
  { year: "2015", event: "Launched full-service marketing department." },
  {
    year: "2018",
    event: "Celebrated 1,000 published books and expanded globally.",
  },
  {
    year: "2021",
    event: "Opened design studio. Began offering complete author websites.",
  },
  {
    year: "2024",
    event: "5,000+ books published. 500+ active authors. Award-winning team.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-navy via-navy-light to-navy" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-100 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold" />
            Our Story
            <span className="w-6 h-px bg-gold" />
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            We Exist to Help{" "}
            <span className="gold-gradient-text">Authors Succeed</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            AuthorCraft was born from a simple belief: every story deserves to
            be told well. Since 2009, we have been the trusted publishing
            partner for thousands of authors across every genre — from debut
            novelists to seasoned executives.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow="Our Mission"
                title="Democratizing"
                titleGold="Professional Publishing"
                center={false}
              />
              <p className="mt-6 text-text-secondary leading-relaxed">
                For too long, exceptional publishing services were reserved for
                authors lucky enough to land a traditional book deal. We changed
                that. AuthorCraft gives every author — regardless of platform
                size or prior experience — access to the same caliber of
                editorial, design, and marketing expertise used by the
                world&apos;s top publishers.
              </p>
              <p className="mt-4 text-text-secondary leading-relaxed">
                We believe your ideas have value. Your story matters. And with
                the right team behind you, your book can reach exactly the
                readers it was written for.
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  href="/contact"
                  className="btn-gold px-6 py-3 rounded-xl font-bold text-sm"
                >
                  Start Your Journey
                </Link>
                <Link
                  href="/services"
                  className="btn-outline-gold px-6 py-3 rounded-xl font-bold text-sm"
                >
                  Our Services
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "5,000+", label: "Books Published", icon: "📚" },
                { num: "98%", label: "Satisfaction Rate", icon: "⭐" },
                { num: "50+", label: "Expert Team Members", icon: "👥" },
                { num: "30+", label: "Countries Served", icon: "🌍" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="glass-panel rounded-2xl p-5 border border-gold/15 text-center"
                >
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="font-serif text-2xl font-bold gold-gradient-text mb-1">
                    {s.num}
                  </div>
                  <div className="text-xs text-text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-navy-light/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Meet the Team"
            title="The Experts Behind"
            titleGold="Your Success"
            description="Former Big Five editors, bestselling ghostwriters, and publishing industry veterans — all working for you."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="glass-panel rounded-2xl p-6 border border-gold/15 text-center hover:border-gold/30 transition-colors card-hover"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-linear-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center text-4xl mb-4">
                  {member.emoji}
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="15 Years of"
            titleGold="Publishing Excellence"
            description="From a small editorial team to one of publishing's most trusted agencies."
          />

          <div className="mt-14 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-gold to-transparent" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="md:w-1/2 shrink-0" />
                  <div className="relative ml-6 md:ml-0 md:w-1/2">
                    <div className="absolute -left-10 md:left-auto top-3 w-4 h-4 rounded-full bg-gold shadow-lg shadow-gold/30 border-2 border-navy" />
                    <div className="glass-panel rounded-xl p-4 border border-gold/15">
                      <span className="text-gold font-bold text-sm">
                        {m.year}
                      </span>
                      <p className="text-text-secondary text-sm mt-1 leading-relaxed">
                        {m.event}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Write Your{" "}
            <span className="gold-gradient-text">Success Story?</span>
          </h2>
          <p className="text-text-secondary mb-8">
            Join thousands of authors who chose AuthorCraft as their publishing
            partner.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base"
          >
            Get Your Free Quote Today →
          </Link>
        </div>
      </section>
    </>
  );
}
