import type { Service, ServiceEngagement } from "@/types/content";

export const servicesSectionContent = {
  eyebrow: "Consulting Services",
  title: ["Strategic Insight.", "Practical Direction."],
  description:
    "Six focused engagements covering analysis, customer experience, positioning, growth and advisory. Select one to see what is included.",
  problemLabel: "The Problem",
  valueLabel: "Potential Value",
  actionLabel: "Discuss this service",
  contactHref: "/contact",
} as const;

/** Transcribed from the supplied consulting-services screenshots. */
export const services = [
  {
    id: "digital-business-analysis",
    number: "01",
    icon: "analysis",
    title: "Digital Business Analysis",
    description:
      "Assess business objectives, online presence, customer experience and the areas where improvement is most likely to matter.",
    problem: "Hard to see your own business the way a customer does.",
    potentialValue:
      "A clear view of opportunities and gaps you may be overlooking.",
  },
  {
    id: "ecommerce-customer-experience-strategy",
    number: "02",
    icon: "experience",
    title: "E-commerce Customer Experience Strategy",
    description:
      "Review product discovery, product information, customer journeys, purchasing friction and customer trust.",
    problem: "Customers hesitate, but it is unclear which moment caused it.",
    potentialValue:
      "A prioritized list of friction points. Conversion metrics require your analytics data.",
  },
  {
    id: "brand-positioning-competitive-research",
    number: "03",
    icon: "positioning",
    title: "Brand Positioning & Competitive Research",
    description:
      "Examine publicly available competitor information and identify potential opportunities for differentiation.",
    problem: "Your brand blends in with competitors.",
    potentialValue:
      "Sharper positioning grounded in how competitors actually present themselves.",
  },
  {
    id: "digital-growth-strategy",
    number: "04",
    icon: "growth",
    title: "Digital Growth Strategy",
    description:
      "Develop prioritized recommendations based on business goals, available evidence and practical constraints.",
    problem: "Too many growth ideas, no clear order.",
    potentialValue:
      "A focused plan that matches effort to your objectives and capacity.",
  },
  {
    id: "market-commercial-opportunity-research",
    number: "05",
    icon: "research",
    title: "Market & Commercial Opportunity Research",
    description:
      "Investigate target customers, market conditions, business models and potential growth opportunities using available evidence.",
    problem: "Decisions made on assumptions rather than evidence.",
    potentialValue: "Research that separates observations from assumptions.",
  },
  {
    id: "strategic-business-advisory",
    number: "06",
    icon: "advisory",
    title: "Strategic Business Advisory",
    description:
      "Help business owners assess options, prioritize initiatives and establish actionable plans.",
    problem: "Big decisions with no independent sounding board.",
    potentialValue:
      "Structured, objective thinking before you commit resources.",
  },
] as const satisfies readonly Service[];

/** Standalone Services page, transcribed from the supplied page screenshots. */
export const servicesPageContent = {
  hero: {
    eyebrow: "Consulting Services",
    title: ["Strategic Insight.", "Practical Direction."],
    description:
      "Six engagements covering how your business is presented, how customers experience it, how it compares, and what to prioritise next. Each one produces written findings you can act on.",
  },
  navigationLabel: "Explore consulting services",
  includedLabel: "What Is Included",
  questionsLabel: "Questions We Ask",
  findingsNote:
    "Findings are documented as observations, interpretations and recommendations.",
  actionLabel: "Discuss this engagement",
  scope: {
    eyebrow: "Scope",
    title: ["What we do — and what", "we deliberately do not."],
    description:
      "Visionary Venture provides analysis, strategy and advisory. We do not build websites, develop applications, or manage advertising campaigns. Where implementation is needed, recommendations are prepared for your team or your chosen partners.",
    action: { label: "See how engagements are priced", href: "/pricing" },
  },
  context: {
    eyebrow: "Myanmar Context",
    title: ["Local conditions,", "examined rather", "than assumed."],
    description:
      "Every business in Myanmar operates under its own mix of constraints, and no two are identical. Rather than applying a generic checklist, each engagement starts by establishing which of these factors actually apply to your business.",
    note: "These are questions to investigate, not assumed weaknesses. None of them is treated as a foregone conclusion for your business — each is tested against what can actually be observed during an engagement, and anything that cannot be verified is reported as an observation or an open question rather than a finding.",
    items: [
      "Customer purchasing behaviour and price sensitivity in your specific category.",
      "Mobile-first browsing and how the journey holds up on a phone screen.",
      "Available payment methods and where checkout creates friction.",
      "Delivery coverage, fulfilment expectations and return processes.",
      "Internet accessibility and page reliability across networks.",
      "Social commerce and marketplace competition alongside your own store.",
      "Customer trust, business credibility and after-sales communication.",
      "Operating costs and capacity limits specific to your business.",
    ],
    action: { label: "Discuss your business", href: "/contact" },
  },
  nextStep: {
    eyebrow: "Next Step",
    title: ["Not sure which", "engagement fits?"],
    description:
      "Describe the challenge and we will suggest the most appropriate starting point — including the free option if that is genuinely enough.",
    primaryAction: { label: "Discuss Your Business", href: "/contact" },
    secondaryAction: {
      label: "Request a Free Snapshot",
      href: "/contact?package=free",
    },
  },
} as const;

export const serviceEngagements = [
  {
    ...services[0],
    anchorAlias: "ecommerce-business-analysis",
    description:
      "A structured review of how your business is presented and experienced online — not a design critique. We start with your objectives, then examine the online presence, customer experience and commercial context around them.",
    problem:
      "It becomes difficult to see your own business the way a first-time customer does, especially once you know where everything is.",
    potentialValue:
      "A clearer view of presentation, navigation and merchandising decisions that may be limiting commercial performance.",
    included: [
      "Clarification of business objectives and constraints",
      "Review of the public-facing storefront and landing pages",
      "Product presentation, imagery and copy assessment",
      "Navigation, category and collection structure",
      "Customer journey walkthrough, desktop and mobile",
      "Trust signals and policy visibility",
      "Summary of potential commercial opportunities",
    ],
    questions: [
      "Can a new visitor understand what you sell within a few seconds?",
      "Does the navigation reflect how customers actually shop?",
      "Are collections and products ordered to guide a decision?",
    ],
  },
  {
    ...services[1],
    anchorAlias: "customer-experience-conversion",
    description:
      "We trace the path from product discovery to completed order and identify where confidence drops. The output is a prioritized list of friction points, not a promise about conversion rates.",
    problem:
      "Visitors hesitate or leave, but without a structured walkthrough it is hard to tell which specific moment caused it.",
    potentialValue:
      "Identified friction, unclear messaging and missing reassurance — ordered by likely impact and ease of change.",
    included: [
      "End-to-end journey walkthrough with friction notes",
      "Messaging clarity and value-proposition review",
      "Product page and checkout friction assessment",
      "Trust, returns and delivery information review",
      "Mobile experience and form usability checks",
      "Prioritized improvement list with reasoning",
    ],
    questions: [
      "Where does the customer have to think harder than necessary?",
      "Which reassurance is missing at the moment of decision?",
      "Which fixes are cheap to test first?",
    ],
  },
  {
    ...services[2],
    anchorAlias: "brand-positioning",
    description:
      "Using publicly available information, we compare how you present yourself against how competitors present themselves, and identify where your differentiation is clear, weak, or only visible internally.",
    problem:
      "Your brand may feel distinct from the inside while reading as interchangeable next to competitors on a screen.",
    potentialValue:
      "Sharper positioning grounded in observable competitor messaging, presentation and pricing context.",
    included: [
      "Competitor set definition and review",
      "Messaging and positioning comparison",
      "Product presentation and pricing display comparison",
      "Differentiation strengths and gaps",
      "Positioning options with trade-offs",
      "Recommendations for clearer communication",
    ],
    questions: [
      "What do you claim that a competitor could not also claim?",
      "Is your differentiation visible on the homepage?",
      "Where does price become the only comparison point?",
    ],
  },
  {
    ...services[3],
    description:
      "A planning engagement for businesses with more growth ideas than capacity. We map acquisition, retention and engagement opportunities, then sequence them against your resources.",
    problem:
      "Too many possible initiatives and no defensible order, so effort spreads thin across everything at once.",
    potentialValue:
      "A sequenced plan that matches growth priorities to the time, budget and team you actually have.",
    included: [
      "Review of current acquisition and retention activity",
      "Channel and audience opportunity mapping",
      "Retention and repeat-purchase considerations",
      "Resource and capacity reality check",
      "Sequenced 90-day priority plan",
      "Measurement considerations for each priority",
    ],
    questions: [
      "Which growth lever is closest to your current capability?",
      "Are you spending on acquisition before retention works?",
      "What should deliberately wait until next quarter?",
    ],
  },
  {
    ...services[4],
    anchorAlias: "market-research",
    description:
      "Desk research on target customers, market conditions, competitor activity, pricing presentation and business models, using evidence that is available and clearly citing its limits.",
    problem:
      "Strategic decisions get made on impressions and anecdotes rather than documented observation.",
    potentialValue:
      "Documented findings with sources and stated limitations, so assumptions can be separated from evidence.",
    included: [
      "Market and category context review",
      "Customer conditions worth investigating — purchasing behaviour, mobile use, payment options, delivery and returns, social commerce",
      "Competitor activity and messaging scan",
      "Pricing and promotion presentation analysis",
      "Customer-facing content and positioning review",
      "Opportunity summary with evidence notes",
      "Explicit list of information gaps",
    ],
    questions: [
      "What is visibly changing in your category?",
      "Where are competitors positioning above or below you?",
      "Which conclusions are evidence, and which are assumptions?",
    ],
  },
  {
    ...services[5],
    description:
      "An independent sounding board for founders facing a decision that carries real cost — a repositioning, a new category, a channel shift, or a reset of priorities.",
    problem:
      "Significant decisions are being made without an outside perspective that has no stake in the outcome.",
    potentialValue:
      "Structured, objective thinking that clarifies options, trade-offs and the consequence of waiting.",
    included: [
      "Decision framing and objective clarification",
      "Options analysis with trade-offs",
      "Risk and resource considerations",
      "Advisory session with written summary",
      "Recommended decision path and next actions",
      "Follow-up review where included in scope",
    ],
    questions: [
      "What decision are you actually trying to make?",
      "What would have to be true for each option to work?",
      "What is the cost of delaying this by a quarter?",
    ],
  },
] as const satisfies readonly ServiceEngagement[];
