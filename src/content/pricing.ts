import type { PricingPackageDetail, PricingPlan } from "@/types/content";

export const pricingSectionContent = {
  eyebrow: "Pricing — USD",
  title: ["Transparent Pricing.", "Clear Deliverables."],
  description:
    "Start with a free snapshot, commission a one-time audit, or work with us monthly. All fees are quoted in USD.",
  detailsLabel: "Full pricing detail",
  detailsHref: "/pricing",
  plansLabel: "Consulting plans",
  recommendedLabel: "Recommended Start",
  contactHref: "/contact",
  customEngagement: {
    id: "custom-engagement",
    title: "Have a Different Challenge in Mind?",
    description:
      "Every business has its own priorities. Contact us to discuss a tailored consulting engagement.",
    actionLabel: "Discuss a Custom Engagement",
  },
  paymentNote:
    "Online payment is not active. Engagements are confirmed after an initial conversation and written scope.",
} as const;

export const pricingPlans = [
  {
    id: "growth-snapshot",
    tier: "Free",
    name: "Growth Snapshot",
    priceLabel: "$0",
    billing: "USD · one-time",
    description: "A starting point for businesses seeking a fresh perspective.",
    features: [
      "High-level review of one public-facing website or storefront",
      "Three priority growth opportunities",
      "Initial customer experience and product presentation observations",
      "One-page findings summary",
      "Suggested next steps",
      "No obligation to purchase a paid service",
    ],
    scopeNote:
      "An introductory screening — not a comprehensive audit or ongoing support.",
    actionLabel: "Request a Free Snapshot",
    recommended: false,
  },
  {
    id: "strategic-audit",
    tier: "Pro",
    name: "Strategic Audit",
    priceLabel: "$399",
    billing: "USD · per project",
    description:
      "For businesses that need a clearer picture of their opportunities and priorities.",
    features: [
      "Structured e-commerce customer journey assessment",
      "Product presentation and navigation review",
      "Trust-signal and checkout-friction assessment",
      "Brand positioning and competitor comparison",
      "Review of observable marketing and merchandising opportunities",
      "Prioritized recommendations by impact and effort",
      "Practical 30-day action plan",
      "One 45-minute consultation",
      "One follow-up clarification",
    ],
    scopeNote:
      "One-time project fee. Analytics-based conclusions require data supplied by the client.",
    actionLabel: "Choose Pro",
    recommended: true,
  },
  {
    id: "growth-advisory",
    tier: "Plus",
    name: "Growth Advisory",
    priceLabel: "$1,099",
    billing: "USD · per month",
    description: "For growing brands seeking ongoing strategic guidance.",
    features: [
      "Initial strategic assessment and onboarding",
      "Monthly business and e-commerce performance review",
      "Customer experience and conversion improvement roadmap",
      "Product assortment and merchandising recommendations",
      "Promotional strategy recommendations",
      "Competitor and market-positioning monitoring",
      "One 60-minute monthly strategy consultation",
      "Written recommendations and prioritized action items",
      "Progress review against agreed objectives",
      "Email support between sessions (reply within 2 business days, up to 4 requests per month)",
    ],
    scopeNote:
      "Recurring monthly advisory. Excludes implementation, advertising management, and guaranteed financial outcomes.",
    actionLabel: "Apply for Plus Advisory",
    recommended: false,
  },
] as const satisfies readonly PricingPlan[];

/** Reference Pricing page; package sections and explanations follow the requested redesign. */
export const pricingPageContent = {
  hero: {
    eyebrow: "Pricing — USD",
    title: ["Clear Fees.", "Defined Deliverables."],
    description:
      "Every engagement is scoped in writing before work begins. Prices are quoted in USD and are consistent across this website, our enquiry form and our FAQs.",
    assurances: [
      "No payment taken online",
      "No obligation snapshot",
      "Written scope before start",
    ],
  },
  navigationLabel: "Explore packages",
  includedLabel: "What is included",
  outputLabel: "Written output",
  consultationLabel: "Consultation & follow-up",
  bestForLabel: "Best suited to",
  relatedLabel: "Explore the service areas",
  feeNote:
    "Pro is a one-time project fee of $399. Plus is a recurring monthly fee of $1,099. Neither includes implementation, advertising management or guaranteed financial outcomes. Fees are quoted in USD and apply the same regardless of location; they are not presented as a benchmark of local consulting rates.",
  comparison: {
    eyebrow: "Compare",
    title: ["What changes", "between packages."],
    caption: "Package comparison",
    headers: [
      "Criteria",
      "Free — $0",
      "Pro — $399 / project",
      "Plus — $1,099 / month",
    ],
    scrollHint: "Scroll sideways to compare all three packages.",
    rows: [
      {
        label: "Engagement type",
        values: [
          "Introductory screening",
          "One-time project",
          "Recurring advisory",
        ],
      },
      {
        label: "Fee (USD)",
        values: ["$0", "$399 per project", "$1,099 per month"],
      },
      {
        label: "Scope",
        values: [
          "One public storefront",
          "Full storefront and journey review",
          "Ongoing strategic guidance",
        ],
      },
      {
        label: "Written output",
        values: [
          "One-page summary",
          "Full findings and 30-day plan",
          "Monthly written recommendations",
        ],
      },
      {
        label: "Consultation",
        values: ["None", "One 45-minute call", "One monthly strategy call"],
      },
      {
        label: "Follow-up",
        values: [
          "Suggested next steps",
          "One clarification",
          "Ongoing async support",
        ],
      },
      {
        label: "Best for",
        values: [
          "A first outside perspective",
          "A prioritised improvement plan",
          "Sustained decision support",
        ],
      },
    ],
  },
  exclusions: {
    eyebrow: "Exclusions",
    title: ["What is", "not included."],
    description:
      "Standard packages focus on analysis and recommendations. Anything outside the list below can be discussed as a separate engagement, but is never assumed.",
    items: [
      "Implementation of recommendations, design or development work.",
      "Advertising management, media buying or campaign execution.",
      "Guaranteed revenue, ranking or conversion outcomes.",
      "Work outside the written scope of the selected package.",
      "Analytics-based conclusions without client-supplied data.",
    ],
  },
  custom: {
    id: "custom-package",
    eyebrow: "Custom engagement",
    title: ["Have a Different", "Challenge in Mind?"],
    description:
      "Tell us about your business and objectives so we can discuss a tailored consulting engagement. Custom scope is priced after that conversation — we do not publish invented starting prices.",
    formLabel: "Customize your consulting package",
    scopeLabel: "Which areas would you like to discuss?",
    scopeHint:
      "Choose any combination, or leave this open if you would like help deciding.",
    cadenceLabel: "Preferred engagement",
    summaryLabel: "Your starting brief",
    emptySummary: "Choose your priorities to shape a custom engagement.",
    quoteLabel: "Fee agreed after discussion",
    scopeNote:
      "Your selections start a conversation. Deliverables, timing and fees are confirmed in a written scope before work begins.",
    actionLabel: "Discuss a Custom Engagement",
    resetLabel: "Clear selections",
    messageHeading: "Custom consulting package",
    areasLabel: "Areas to discuss",
    openScope: "To be agreed during the initial conversation.",
  },
  faq: {
    eyebrow: "Pricing FAQ",
    title: ["Questions", "about fees."],
    description:
      "If your question is not answered here, send it through the contact form and we will respond directly.",
  },
  nextStep: {
    eyebrow: "Next Step",
    title: ["The free snapshot is", "a real starting point."],
    description:
      "One storefront, three priority opportunities, a one-page summary. No obligation to continue.",
    primaryAction: {
      label: "Request a Free Snapshot",
      href: "/contact?package=free",
    },
    secondaryAction: {
      label: "Ask a Question",
      href: "/contact?package=custom",
    },
  },
} as const;

/** Elaboration stays within the verified deliverables; these are not extra entitlements. */
export const pricingPackageDetails = [
  {
    planId: "growth-snapshot",
    bestFor: "A first outside perspective",
    explanation:
      "Start with one public-facing website or storefront. The review focuses on what a customer can see: how products are presented, how the experience reads, and where an outside perspective can reveal a useful next step.",
    output:
      "A one-page findings summary with three priority growth opportunities and suggested next steps.",
    consultation:
      "No consultation is included. The snapshot is an introductory screening with no obligation to continue.",
    relatedServiceIds: [
      "digital-business-analysis",
      "ecommerce-customer-experience-strategy",
    ],
  },
  {
    planId: "strategic-audit",
    bestFor: "A prioritised improvement plan",
    explanation:
      "Examine the journey from product discovery through checkout, alongside presentation, navigation, trust signals and competitor positioning. Findings are ordered by impact and effort so the 30-day plan gives your team a clear place to start.",
    output:
      "Written findings, prioritized recommendations and a practical 30-day action plan.",
    consultation:
      "One 45-minute consultation to discuss the findings, followed by one clarification.",
    relatedServiceIds: [
      "digital-business-analysis",
      "ecommerce-customer-experience-strategy",
      "brand-positioning-competitive-research",
    ],
  },
  {
    planId: "growth-advisory",
    bestFor: "Sustained decision support",
    explanation:
      "Use recurring reviews to revisit priorities as your business develops. Advisory brings together customer experience, merchandising, promotional strategy and market positioning, with written action items and progress reviews against agreed objectives.",
    output:
      "Monthly written recommendations, prioritized action items and a customer experience and conversion improvement roadmap.",
    consultation:
      "One 60-minute monthly strategy consultation. Between sessions, email support covers up to four requests per month with replies within two business days.",
    relatedServiceIds: [
      "digital-growth-strategy",
      "market-commercial-opportunity-research",
      "strategic-business-advisory",
    ],
  },
] as const satisfies readonly PricingPackageDetail[];

export const customEngagementPreferences = [
  { id: "not-sure", label: "Help me decide" },
  { id: "project", label: "A one-time project" },
  { id: "monthly", label: "Ongoing monthly support" },
] as const;
