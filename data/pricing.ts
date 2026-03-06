export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  popular: boolean;
  features: string[];
  notIncluded: string[];
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Perfect for first-time authors",
    price: "$997",
    priceNote: "starting price, varies by project",
    popular: false,
    features: [
      "Ghostwriting up to 30,000 words",
      "1 round of developmental editing",
      "Proofreading & copy editing",
      "eBook formatting (EPUB + MOBI)",
      "Basic cover design (1 concept)",
      "Amazon KDP publishing setup",
      "ISBN registration",
      "60-day delivery",
      "Email support",
    ],
    notIncluded: [
      "Print formatting",
      "Book marketing",
      "Press release",
      "Author website",
      "Book trailer",
    ],
    cta: "Start Your Journey",
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For serious authors ready to launch",
    price: "$2,997",
    priceNote: "starting price, varies by project",
    popular: true,
    features: [
      "Ghostwriting up to 60,000 words",
      "Full editorial package (3 editing passes)",
      "Professional proofreading",
      "Print + eBook formatting",
      "Premium cover design (3 concepts)",
      "Multi-platform publishing (Amazon, B&N, Apple)",
      "ISBN + copyright registration",
      "30-day launch marketing campaign",
      "Press release + 200+ distribution",
      "Author website (5 pages)",
      "Priority support (24hr response)",
      "45-day delivery",
    ],
    notIncluded: ["Book trailer", "Paid advertising management"],
    cta: "Go Professional",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Full white-glove publishing experience",
    price: "$5,997",
    priceNote: "starting price, varies by project",
    popular: false,
    features: [
      "Ghostwriting up to 100,000 words",
      "Complete editorial services",
      "Professional proofreading",
      "Print + eBook + audiobook formatting",
      "Award-winning cover design",
      "Global distribution (25+ platforms)",
      "ISBN + copyright registration",
      "60-day full marketing campaign",
      "Press release + media outreach",
      "Custom author website",
      "60-second cinematic book trailer",
      "Paid ad management (Amazon + Social)",
      "Dedicated project manager",
      "VIP support (same-day response)",
      "30-day delivery",
    ],
    notIncluded: [],
    cta: "Go Premium",
  },
];

export const comparisonFeatures = [
  {
    name: "Ghostwriting (words)",
    starter: "Up to 30K",
    professional: "Up to 60K",
    premium: "Up to 100K",
  },
  {
    name: "Editing Passes",
    starter: "1",
    professional: "3",
    premium: "Full Package",
  },
  { name: "Proofreading", starter: "✓", professional: "✓", premium: "✓" },
  {
    name: "Cover Design Concepts",
    starter: "1",
    professional: "3",
    premium: "Unlimited",
  },
  { name: "eBook Formatting", starter: "✓", professional: "✓", premium: "✓" },
  { name: "Print Formatting", starter: "✗", professional: "✓", premium: "✓" },
  {
    name: "Distribution Platforms",
    starter: "Amazon",
    professional: "3 Platforms",
    premium: "25+ Platforms",
  },
  {
    name: "Marketing Campaign",
    starter: "✗",
    professional: "30 Days",
    premium: "60 Days",
  },
  { name: "Press Release", starter: "✗", professional: "✓", premium: "✓" },
  {
    name: "Author Website",
    starter: "✗",
    professional: "5 Pages",
    premium: "Custom",
  },
  { name: "Book Trailer", starter: "✗", professional: "✗", premium: "✓" },
  {
    name: "Paid Ads Management",
    starter: "✗",
    professional: "✗",
    premium: "✓",
  },
  { name: "Dedicated Manager", starter: "✗", professional: "✗", premium: "✓" },
  {
    name: "Support",
    starter: "Email",
    professional: "Priority 24hr",
    premium: "VIP Same-Day",
  },
];
