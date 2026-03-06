import AnimatedCounter from "@/components/AnimatedCounter";

const stats = [
  {
    end: 5000,
    suffix: "+",
    label: "Books Published",
    description: "Across all genres worldwide",
  },
  {
    end: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Based on post-project surveys",
  },
  {
    end: 500,
    suffix: "+",
    label: "Authors Served",
    description: "From first-timers to veterans",
  },
  {
    end: 15,
    suffix: "+",
    label: "Years of Excellence",
    description: "Trusted since 2009",
  },
];

export default function StatsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy via-navy-light to-navy pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-175 h-75 bg-gold/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 glass-panel rounded-3xl border border-gold/20 divide-x divide-y lg:divide-y-0 divide-gold/10 overflow-hidden">
          {stats.map((stat, i) => (
            <AnimatedCounter key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
