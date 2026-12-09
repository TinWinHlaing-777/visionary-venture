import type {
  ApproachStep,
  AudienceSegment,
  ConsultingStage,
} from "@/types/content";

export const homeContent = {
  eyebrow: "Independent Digital Business Consultancy — Myanmar",
  title: ["See the Opportunity.", "Shape the Future."],
  introduction:
    "Visionary Venture helps ambitious businesses uncover digital opportunities, strengthen customer experiences, and make more confident business decisions through practical analysis and strategic guidance.",
  actions: [
    { label: "Explore Our Services", href: "/services", variant: "default" },
    { label: "Discuss Your Business", href: "/contact", variant: "outline" },
  ],
  tagline: "Clarity in strategy. Confidence in execution.",
  focus: {
    label: "Our Focus",
    description:
      "Digital business analysis, customer experience and strategic advisory.",
    href: "/services",
  },
  image: {
    src: "/images/hero/abstract-architecture.png",
    alt: "Intersecting black architectural planes against a pale gray sky",
  },
} as const;

export const homeAudienceContent = {
  eyebrow: "Who We Work With",
  title: ["Built for Businesses", "Ready to Think Ahead."],
  description:
    "Strategic analysis and practical recommendations help each of these businesses make better-informed decisions — without assuming they already have a large team or budget.",
  image: {
    src: "/images/home/retail-fabrics-packaging.jpg",
    alt: "Folded black, white and gray fabrics beside matte black retail packaging",
    width: 1672,
    height: 941,
  },
  segments: [
    {
      id: "ecommerce-online-retail",
      number: "01",
      title: "E-commerce & Online Retail in Myanmar",
      description:
        "Evaluate the customer journey, product presentation and friction points that affect purchasing decisions.",
    },
    {
      id: "fashion-beauty-lifestyle",
      number: "02",
      title: "Fashion, Beauty & Lifestyle Brands",
      description:
        "Clarify differentiation, product storytelling and how collections are presented online.",
    },
    {
      id: "small-medium-businesses",
      number: "03",
      title: "Small & Medium-Sized Businesses",
      description:
        "Improve digital presence and decide where limited time and budget should go first.",
    },
    {
      id: "founders-business-owners",
      number: "04",
      title: "Founders & Business Owners",
      description:
        "Get structured analysis before committing to a costly improvement or growth initiative.",
    },
  ] satisfies readonly AudienceSegment[],
  note: "Myanmar businesses are the primary focus at this stage. International businesses are welcome to enquire, and remote engagements are considered where the scope is a good fit.",
} as const;

export const homeApproachContent = {
  eyebrow: "Our Approach",
  title: ["Better Decisions Begin", "With Better Insights."],
  description:
    "Every business has opportunities that are difficult to see from the inside. Based in Myanmar, we help founders and business owners evaluate their position, identify overlooked opportunities, and determine which actions deserve priority.",
  steps: [
    {
      number: "01",
      title: "Understand",
      description:
        "Assess the business, customer journey, competitive environment, and market position.",
    },
    {
      number: "02",
      title: "Identify",
      description:
        "Find potential growth opportunities, commercial gaps, and areas for improvement.",
    },
    {
      number: "03",
      title: "Prioritize",
      description:
        "Turn observations into actionable recommendations based on impact, effort, and business objectives.",
    },
  ] satisfies readonly ApproachStep[],
} as const;

export const homeProcessContent = {
  eyebrow: "Consulting Process",
  title: ["A Clear Process. A More", "Focused Direction."],
  description:
    "Four stages, agreed scope, and a written record of what was found and what we recommend.",
  stages: [
    {
      id: "discovery",
      number: "01",
      title: "Discovery",
      description:
        "Understand the business, objectives, challenges, customers, and available resources.",
    },
    {
      id: "assessment",
      number: "02",
      title: "Assessment",
      description:
        "Review business information, customer experiences, market context, and available performance data.",
    },
    {
      id: "strategy",
      number: "03",
      title: "Strategy",
      description:
        "Prioritize opportunities and prepare actionable recommendations.",
    },
    {
      id: "advisory-review",
      number: "04",
      title: "Advisory & Review",
      description:
        "Discuss recommendations and review progress against agreed objectives where included.",
    },
  ] satisfies readonly ConsultingStage[],
} as const;
