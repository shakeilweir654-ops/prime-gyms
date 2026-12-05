// Centralized Prime Fitness content & configuration.
// Edit this file to update brand copy, contact details, pricing, FAQ and
// enquiry options without touching page or component code.

export type NavLink = {
  label: string;
  href: string;
};

export type Plan = {
  id: "regular" | "private";
  name: string;
  price: string;
  period: string;
  headline: string;
  description: string;
  highlights: string[];
  includes: string[];
  ctaLabel: string;
  featured: boolean;
};

export type ComparisonRow = {
  feature: string;
  regular: string;
  private: string;
};

export type ExperienceFeature = {
  index: string;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type GalleryTile = {
  id: string;
  label: string;
  src: string;
};

function buildWhatsAppMessage(message: string) {
  return message;
}

export const site = {
  brand: {
    name: "Prime Fitness",
    shortName: "Prime",
    tagline: "Where Potential Becomes Reality.",
    descriptor: "Premium fitness and personal training brand.",
  },

  contact: {
    email: "primefitness.ja.kgn@gmail.com",
    whatsappNumber: "18765129755",
    whatsappDisplay: "+1 876-512-9755",
    instagramHandle: "@PrimeFitnessJA",
    instagramUrl: "https://www.instagram.com/PrimeFitnessJA/",
  },

  location: {
    city: "Kingston",
    country: "Jamaica",
    region: "Kingston, Jamaica",
  },

  nav: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Membership", href: "#membership" },
      { label: "Personal Training", href: "#training" },
      { label: "Contact", href: "#contact" },
    ] as NavLink[],
    cta: { label: "Join Prime", href: "#membership" },
  },

  hero: {
    headline: "Where Potential Becomes Reality.",
    supporting:
      "Your fitness journey deserves more than an ordinary workout. Experience structured training, professional guidance and an environment built to help you become stronger, fitter and more confident.",
    primaryCta: { label: "Explore Memberships", href: "#membership" },
    secondaryCta: { label: "Train With Prime", href: "#training" },
  },

  intro: {
    eyebrow: "Introducing Prime Fitness",
    title: "More Than A Workout. A Better Standard.",
    paragraphs: [
      "At Prime Fitness, we believe meaningful progress comes from consistency, structure and the right guidance.",
      "Our approach combines purposeful training, professional coaching and accountability to help you work towards your fitness goals.",
      "Whether you prefer the energy of trainer-led group sessions or the dedicated attention of private personal training, Prime Fitness provides an experience designed around your progress.",
    ],
  },

  plans: [
    {
      id: "regular",
      name: "Prime Regular Membership",
      price: "J$23,000",
      period: "/ month",
      headline: "One Membership. Five Training Days. Your Commitment To Progress.",
      description:
        "Prime Regular Membership gives you access to our five-day trainer-led training schedule. Choose to train four or five days per week and build a routine that works for you, supported by structured programming, professional guidance and accountability.",
      highlights: [
        "5-Day Training Access",
        "4 Or 5 Days Per Week",
        "Trainer-Led Group Training",
        "Structured Programming",
      ],
      includes: [
        "Access to trainer-led group training five days per week",
        "Flexibility to attend four or five days weekly",
        "Structured workout programming",
        "Exercise instruction",
        "Technique and form coaching",
        "Trainer guidance and supervision",
        "Fitness goal guidance",
        "Progress monitoring",
        "Accountability and encouragement",
      ],
      ctaLabel: "Join Prime Regular",
      featured: false,
    },
    {
      id: "private",
      name: "Prime Private Personal Training",
      price: "J$40,000",
      period: "/ four-week cycle",
      headline: "Your Goals. Your Programme. Your Coach.",
      description:
        "Experience a more personalized approach to fitness with dedicated one-on-one coaching. Receive 16 private training sessions over four weeks, with four 60-minute sessions scheduled each week. Every session is focused on your individual goals, training performance and progress.",
      highlights: [
        "16 Private Sessions",
        "4 Sessions Per Week",
        "60 Minutes Per Session",
        "100% One-On-One Coaching",
      ],
      includes: [
        "16 private one-on-one sessions",
        "Four sessions per week",
        "60-minute training sessions",
        "Individualized workout programming",
        "Dedicated trainer attention",
        "Direct exercise supervision",
        "Technique and performance coaching",
        "Progress assessments",
        "Programme adjustments",
        "Accountability and ongoing support",
      ],
      ctaLabel: "Start Private Training",
      featured: true,
    },
  ] as Plan[],

  comparison: {
    eyebrow: "Find Your Prime",
    title: "Find Your Prime.",
    subtitle: "Different training experiences. One commitment to progress.",
    rows: [
      { feature: "Price", regular: "J$23,000/month", private: "J$40,000/four weeks" },
      { feature: "Training format", regular: "Trainer-led group", private: "One-on-one" },
      { feature: "Weekly access", regular: "Five operating days", private: "Four scheduled sessions" },
      { feature: "Attendance", regular: "Four or five days weekly", private: "Four sessions weekly" },
      { feature: "Session duration", regular: "Based on group schedule", private: "60 minutes" },
      { feature: "Programming", regular: "Structured", private: "Individualized" },
      { feature: "Coaching", regular: "Trainer guidance", private: "Dedicated coaching" },
      { feature: "Technique guidance", regular: "Included", private: "Included" },
      { feature: "Progress monitoring", regular: "Included", private: "Included" },
    ] as ComparisonRow[],
  },

  experience: {
    eyebrow: "The Prime Training Experience",
    title: "Train With Purpose. Progress With Confidence.",
    features: [
      {
        index: "01",
        title: "Structured Training",
        description:
          "Train with direction and purposeful programming designed to keep your fitness journey organized.",
      },
      {
        index: "02",
        title: "Professional Guidance",
        description:
          "Receive exercise instruction and coaching to help you perform movements with better technique and confidence.",
      },
      {
        index: "03",
        title: "Accountability",
        description:
          "Build consistency with support, encouragement and guidance throughout your training journey.",
      },
      {
        index: "04",
        title: "Progress",
        description:
          "Stay focused on your goals and work towards measurable improvements over time.",
      },
    ] as ExperienceFeature[],
  },

  whyPrime: {
    eyebrow: "Why Prime Fitness",
    title: "Why Choose Prime?",
    reasons: [
      "Structured training instead of guesswork",
      "Trainer-led sessions",
      "Flexible five-day group training access",
      "Dedicated one-on-one coaching options",
      "Guidance focused on proper exercise technique",
      "Accountability throughout the training journey",
      "A professional and supportive training environment",
    ],
  },

  about: {
    eyebrow: "About Prime Fitness",
    title: "Built On Purpose. Driven By Progress.",
    paragraphs: [
      "Prime Fitness was created around a simple belief: everyone has the potential to become stronger, healthier and more confident.",
      "We believe fitness should be approached with purpose, consistency and the right support.",
      "Our focus is on delivering structured training experiences that encourage discipline, build confidence and help individuals move closer to their personal goals.",
      "At Prime Fitness, progress is not about competing with someone else. It is about becoming better than you were yesterday.",
    ],
  },

  privateFeature: {
    eyebrow: "Prime Private Personal Training",
    title: "Your Goals Deserve Dedicated Attention.",
    description:
      "Take a more personalized approach to training with 16 private one-on-one sessions over four weeks. With four 60-minute sessions each week, your training experience is centered around dedicated coaching, individualized programming and consistent progress.",
    stats: [
      { label: "J$40,000", sub: "Four-Week Cycle" },
      { label: "16", sub: "Private Sessions" },
      { label: "4", sub: "Sessions Per Week" },
      { label: "60", sub: "Minutes Per Session" },
    ],
    ctaLabel: "Enquire About Private Training",
  },

  gallery: {
    eyebrow: "Inside Prime",
    title: "The Prime Standard.",
    note:
      "Campaign photography representing the Prime Fitness training philosophy — not the Kingston facility itself. This gallery will be updated with genuine Prime Fitness photography as it becomes available.",
    tiles: [
      {
        id: "strength",
        label: "Strength Training",
        src: "/images/gallery-strength-training.webp",
      },
      {
        id: "personal",
        label: "Personal Training",
        src: "/images/gallery-personal-training.webp",
      },
      {
        id: "group",
        label: "Group Training",
        src: "/images/gallery-group-training.webp",
      },
      {
        id: "coaching",
        label: "Coaching",
        src: "/images/gallery-coaching.webp",
      },
      {
        id: "technique",
        label: "Exercise Technique",
        src: "/images/gallery-exercise-technique.webp",
      },
      {
        id: "performance",
        label: "Athletic Performance",
        src: "/images/gallery-athletic-performance.webp",
      },
    ] as GalleryTile[],
  },

  philosophy: {
    eyebrow: "Our Philosophy",
    title: "Progress Is Personal.",
    paragraph:
      "We don't measure success against anyone else's journey. Every member and every client works toward their own goals, at their own pace, with the structure and accountability to get there. That's the standard every session at Prime Fitness is built around.",
  },

  faq: {
    eyebrow: "Frequently Asked Questions",
    title: "Questions, Answered.",
    items: [
      {
        question: "Where is Prime Fitness located?",
        answer: "Prime Fitness is based in Kingston, Jamaica.",
      },
      {
        question: "How much does Prime Regular Membership cost?",
        answer: "Prime Regular Membership costs J$23,000 per month.",
      },
      {
        question: "How often can I train with Prime Regular Membership?",
        answer:
          "Members receive access to trainer-led group training across all five operating days each week. You can choose to train four or five days per week.",
      },
      {
        question: "What does Prime Regular Membership include?",
        answer:
          "It includes trainer-led group training, structured workout programming, exercise instruction, technique guidance, trainer support, progress monitoring and accountability.",
      },
      {
        question: "Is Regular Membership private personal training?",
        answer:
          "No. Regular Membership is a trainer-led group training experience. Private one-on-one coaching is available through Prime Private Personal Training.",
      },
      {
        question: "How much does private personal training cost?",
        answer: "Prime Private Personal Training costs J$40,000 per four-week training cycle.",
      },
      {
        question: "How many private sessions are included?",
        answer:
          "The package includes 16 private sessions per four-week cycle, with four sessions scheduled each week.",
      },
      {
        question: "How long is each private training session?",
        answer: "Each private session lasts 60 minutes.",
      },
      {
        question: "How do I become a member?",
        answer:
          "Contact Prime Fitness through WhatsApp or submit a membership enquiry through the website.",
      },
      {
        question: "Can I ask questions before joining?",
        answer:
          "Absolutely. Contact Prime Fitness through WhatsApp or email and the team will assist with your enquiry.",
      },
    ] as FaqItem[],
  },

  contactSection: {
    eyebrow: "Get In Touch",
    title: "Your Next Chapter Starts Here.",
    subtitle:
      "Ready to take the next step? Get in touch with Prime Fitness and discover the training experience that works for you.",
  },

  enquiry: {
    trainingOptions: [
      { value: "regular", label: "Prime Regular Membership — J$23,000/month" },
      { value: "private", label: "Prime Private Personal Training — J$40,000/four-week cycle" },
      { value: "general", label: "General Enquiry" },
    ],
  },

  whatsapp: {
    regularMessage:
      "Hello Prime Fitness, I'm interested in joining Prime Regular Membership at J$23,000 per month. I understand that membership gives me access to trainer-led group training across all five operating days. I would like some more information about getting started.",
    privateMessage:
      "Hello Prime Fitness, I'm interested in Prime Private Personal Training at J$40,000 per four-week cycle. I understand that the package includes 16 private 60-minute sessions, with four sessions per week. I would like to know how to get started.",
    generalMessage:
      "Hello Prime Fitness, I visited your website and would like some more information about your training services.",
  },

  seo: {
    titleTemplate: "%s | Prime Fitness Kingston",
    defaultTitle: "Prime Fitness | Premium Personal Training in Kingston, Jamaica",
    defaultDescription:
      "Prime Fitness is a premium, trainer-led fitness brand in Kingston, Jamaica, offering structured group training and dedicated one-on-one personal training.",
    keywords: [
      "gym in Kingston Jamaica",
      "premium fitness Kingston",
      "personal training Kingston",
      "group training Kingston",
      "fitness coaching Jamaica",
    ],
    siteUrl: "https://prime-gyms.vercel.app",
  },
} as const;

export type Site = typeof site;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppMessage(message)
  )}`;
}

export function mailtoLink(subject?: string): string {
  const base = `mailto:${site.contact.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
