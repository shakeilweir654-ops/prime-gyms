// Centralized Prime Gyms content & configuration.
// Edit this file to update brand copy, contact details, equipment, services
// and enquiry options without touching page or component code.

export type NavLink = {
  label: string;
  href: string;
};

export type EquipmentCategory = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export type TrainingService = {
  id: string;
  title: string;
  description: string;
};

export type GalleryImage = {
  id: string;
  category: "strength" | "free-weight" | "cable" | "cardio" | "facility";
  src: string;
  alt: string;
  caption: string;
  isConcept: boolean;
};

export const site = {
  brand: {
    name: "Prime Gyms",
    shortName: "Prime",
    tagline: "Where Potential Becomes Reality.",
    descriptor: "Premium neighbourhood gym and fitness facility.",
    legalPhase: "Phase One",
  },

  // Nothing here has been confirmed by the business yet. Leave blank until
  // supplied — components check these values and omit anything unset
  // rather than rendering placeholder/fake information.
  contact: {
    email: "",
    phone: "",
    whatsappNumber: "", // digits only, e.g. "18765551234"
    whatsappDefaultMessage:
      "Hi Prime Gyms, I'd like to find out more about training with you.",
  },

  location: {
    city: "Kingston",
    country: "Jamaica",
    region: "Kingston, Jamaica",
    // Street address intentionally omitted until the property is finalized.
    address: "",
    mapEmbedUrl: "",
  },

  hours: {
    status: "to-be-announced" as "to-be-announced" | "confirmed",
    note: "Opening hours will be confirmed closer to launch.",
    schedule: [] as { days: string; time: string }[],
  },

  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Training", href: "/training" },
      { label: "Facilities", href: "/facilities" },
      { label: "Membership", href: "/membership" },
      { label: "Contact", href: "/contact" },
    ] as NavLink[],
    cta: { label: "Enquire Now", href: "/membership" },
  },

  facility: {
    sizeRange: "1,000–1,500 sq. ft.",
    phaseLabel: "Phase One Facility",
    areas: [
      {
        title: "Reception & Entrance",
        description:
          "A clean, welcoming entry point into the Prime training environment.",
      },
      {
        title: "Free-Weight Area",
        description:
          "A dedicated space for barbells, dumbbells and foundational strength work.",
      },
      {
        title: "Strength Machine Area",
        description:
          "Commercial-grade machines selected for effective, efficient training.",
      },
      {
        title: "Cable & Functional Station",
        description:
          "A versatile station supporting a wide range of functional movement patterns.",
      },
      {
        title: "Cardio Section",
        description:
          "A focused cardio area to support conditioning and recovery work.",
      },
      {
        title: "Circulation & Storage",
        description:
          "Thoughtful layout that keeps a compact footprint organized and efficient.",
      },
    ],
  },

  equipment: {
    intro:
      "The initial equipment plan is focused on essential commercial-grade training equipment — a carefully chosen collection, not an exhaustive one.",
    sourcingNote:
      "Equipment is being sourced through a combination of new and refurbished commercial units from reputable Japanese exporters. Final configuration may vary depending on availability.",
    categories: [
      {
        id: "strength",
        title: "Strength Machines",
        description:
          "Commercial-grade machines covering the fundamental strength movement patterns.",
        items: [
          "Leg Press",
          "Leg Extension",
          "Leg Curl",
          "Chest Press",
          "Lat Pulldown / Seated Row",
        ],
      },
      {
        id: "free-weight",
        title: "Free Weights",
        description:
          "A dedicated area built around barbells, dumbbells and foundational strength equipment.",
        items: [
          "Dumbbells",
          "Barbells",
          "Weight Plates",
          "Adjustable Benches",
          "Squat Rack",
        ],
      },
      {
        id: "cable",
        title: "Cable & Functional Training",
        description:
          "A versatile cable station supporting a broad range of functional training movements.",
        items: [
          "Cable Station",
          "Cable Attachments",
          "Resistance Bands",
          "Core Training Equipment",
        ],
      },
      {
        id: "cardio",
        title: "Cardio",
        description:
          "A focused cardio section built around two essential machines.",
        items: ["Treadmill", "Stationary Exercise Bike"],
      },
    ] as EquipmentCategory[],
  },

  training: {
    intro:
      "Prime's initial training focus is personal training — individualized coaching built around your goals, not an unrestricted open-access model.",
    services: [
      {
        id: "personal-training",
        title: "Personal Training",
        description:
          "Individualized coaching focused on technique, exercise selection and progression tailored to you.",
      },
      {
        id: "strength-training",
        title: "Strength Training",
        description:
          "Developing strength through structured free-weight and resistance-based programming.",
      },
      {
        id: "conditioning",
        title: "Conditioning",
        description:
          "Improving general fitness and physical capacity through appropriate conditioning work.",
      },
      {
        id: "body-composition",
        title: "Body Composition Goals",
        description:
          "Structured training built around your individual body composition objectives.",
      },
    ] as TrainingService[],
  },

  membership: {
    intro:
      "Prime's membership and access model is still being finalized. Rather than publish prices before they're confirmed, we're currently collecting genuine interest from people who want to train with us.",
    note:
      "No packages, pricing or access terms have been finalized yet. Enquire below and the Prime team will follow up directly as options are confirmed.",
    interestOptions: [
      { value: "personal-training", label: "Personal Training" },
      { value: "general-info", label: "General Gym Information" },
      { value: "both", label: "Both" },
    ],
    trainingArrangementOptions: [
      { value: "one-on-one", label: "One-on-One" },
      { value: "semi-private", label: "Semi-Private" },
      { value: "not-sure", label: "Not Sure Yet" },
    ],
  },

  enquiry: {
    categories: [
      { value: "membership", label: "Membership / Training" },
      { value: "general", label: "General Enquiry" },
      { value: "equipment", label: "Equipment / Facility" },
      { value: "other", label: "Other" },
    ],
  },

  gallery: {
    images: [] as GalleryImage[],
  },

  seo: {
    titleTemplate: "%s | Prime Gyms Kingston",
    defaultTitle: "Prime Gyms | Premium Gym in Kingston, Jamaica",
    defaultDescription:
      "Prime Gyms is a premium, compact fitness facility opening in Kingston, Jamaica — quality commercial equipment, a focused training environment and personalized coaching.",
    keywords: [
      "gym in Kingston Jamaica",
      "premium gym Kingston",
      "personal training Kingston",
      "strength training Kingston",
      "fitness centre Kingston",
    ],
    siteUrl: "https://primegyms.vercel.app",
  },
} as const;

export type Site = typeof site;
