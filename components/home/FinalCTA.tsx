"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";

const services = [
  "Ghostwriting",
  "Book Editing",
  "Proofreading",
  "Cover Design",
  "Book Formatting",
  "Book Publishing",
  "Self-Publishing Consulting",
  "eBook Conversion",
  "ISBN Registration",
  "Copyright Registration",
  "Author Website",
  "Book Marketing",
  "Press Release",
  "Book Trailer",
];

const budgets = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000+",
  "Let's discuss",
];

export default function FinalCTA() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    stage: "",
    genre: "",
    budget: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        router.push("/thank-you");
      } else {
        setError(
          "Something went wrong. Please try again or email us directly."
        );
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-navy-light via-navy to-[#060B16]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.07),transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[3px] text-gold mb-5">
            <span className="w-6 h-px bg-gold block" />
            Start Your Journey
            <span className="w-6 h-px bg-gold block" />
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Ready to Publish Your{" "}
            <span className="gold-gradient-text">Book?</span>
          </h2>
          <p className="text-base md:text-lg text-text-secondary max-w-2xl mx-auto">
            Get a free, no-obligation quote in 24 hours. Tell us about your
            project and our publishing consultants will reach out personally.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-panel rounded-3xl p-8 md:p-10 border border-gold/25 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Service Interested In *
                </label>
                <select
                  required
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                >
                  <option value="" className="bg-navy-light">
                    Select a service...
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-navy-light">
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Project Stage
                </label>
                <select
                  value={form.stage}
                  onChange={(e) => setForm({ ...form, stage: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                >
                  <option value="" className="bg-navy-light">
                    Select stage...
                  </option>
                  {["Idea Only", "Rough Draft", "Complete Manuscript"].map(
                    (s) => (
                      <option key={s} value={s} className="bg-navy-light">
                        {s}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Genre
                </label>
                <input
                  type="text"
                  placeholder="e.g. Romance, Business..."
                  value={form.genre}
                  onChange={(e) => setForm({ ...form, genre: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Budget Range
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                >
                  <option value="" className="bg-navy-light">
                    Select budget...
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b} className="bg-navy-light">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-2">
                Tell Us About Your Book *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your book idea, project goals, or questions you have..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Get My Free Quote
                </>
              )}
            </button>

            <p className="text-xs text-text-muted text-center">
              🔒 100% confidential. We respond within 24 hours. No spam, ever.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
