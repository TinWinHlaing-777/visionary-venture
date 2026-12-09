import type { FAQ } from "@/types/content";

export const faqSectionContent = {
  eyebrow: "FAQ",
  title: ["Questions,", "Answered", "Honestly."],
  description:
    "If something is unclear about scope, fees or deliverables, ask before committing. Our privacy and terms documents are drafts pending review.",
  links: [
    { label: "Compare packages in detail", href: "/pricing" },
    { label: "Privacy Policy (draft)", href: "/privacy" },
    { label: "Terms of Service (draft)", href: "/terms" },
  ],
} as const;

/** Verbatim answers recovered from the supplied Readdy preview's source bundle. */
export const faqs = [
  {
    id: "growth-snapshot",
    question: "What happens after I request a Free Growth Snapshot?",
    answer:
      "We review your enquiry, confirm the website or storefront to assess, and prepare a one-page summary with three priority opportunities and suggested next steps. There is no obligation to purchase anything.",
  },
  {
    id: "pro-and-plus",
    question: "What is the difference between Pro and Plus?",
    answer:
      "Pro is a one-time $399 project: a structured audit, 30-day action plan, one 45-minute consultation and one follow-up. Plus is a recurring $1,099-per-month advisory service with monthly reviews, a monthly strategy consultation, and defined support between sessions.",
  },
  {
    id: "implementation",
    question: "Do you implement recommendations?",
    answer:
      "Standard packages focus on strategy and recommendations, not implementation. We can discuss how recommendations might be actioned by your team or partners.",
  },
  {
    id: "outcome-guarantees",
    question: "Do you guarantee business growth or revenue increases?",
    answer:
      "No. Results depend on many factors outside our control, including execution and market conditions. We provide structured analysis and practical recommendations, not guaranteed outcomes.",
  },
  {
    id: "business-information",
    question: "What information do you need from my business?",
    answer:
      "At minimum, your website and objectives. For deeper analysis, relevant data such as analytics, sales or customer feedback may be requested — conclusions based on such data require you to supply it.",
  },
  {
    id: "custom-engagement",
    question: "Can I request a customized engagement?",
    answer:
      "Yes. Contact us with your challenge and we will discuss scope and pricing for a tailored engagement.",
  },
  {
    id: "location",
    question:
      "Where are you based, and do you work with businesses outside Myanmar?",
    answer:
      "Visionary Venture is an independent consultancy operating from Myanmar, and Myanmar businesses are the primary focus at this stage. Enquiries from international businesses are welcome, and remote engagements are considered where the scope is a good fit.",
  },
  {
    id: "confidentiality",
    question: "How do you handle confidential information?",
    answer:
      "Information you share is used only to deliver the agreed work. Formal privacy and confidentiality terms are being finalized and will be published before launch.",
  },
] as const satisfies readonly FAQ[];
