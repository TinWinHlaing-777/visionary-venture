import type { InsightArticle } from "@/types/insights";

export const insightCategories = [
  { id: "all", label: "All" },
  { id: "e-commerce-strategy", label: "E-commerce Strategy" },
  { id: "customer-experience", label: "Customer Experience" },
  { id: "brand-positioning", label: "Brand Positioning" },
  { id: "market-intelligence", label: "Market Intelligence" },
  { id: "business-growth", label: "Business Growth" },
  { id: "strategic-decision-making", label: "Strategic Decision-Making" },
] as const;

export const insightsContent = {
  hero: {
    eyebrow: "Insights & Research",
    title: ["Thinking You Can Use", "Before You Commit."],
    description:
      "Frameworks and working notes on digital strategy, customer experience and commercial decision-making, written with businesses operating in Myanmar in mind. Every piece is labelled as a draft outline until a full article is published.",
  },
  note: "Draft outlines describe our analytical approach. They contain no fabricated statistics, quotations, client results or research findings, and no invented Myanmar market data. Where local conditions are discussed, they are framed as questions to investigate rather than conclusions. Published articles will carry dates and references once reviewed.",
  byline: "By Visionary Venture — draft outline, not a published article.",
  sidebar: {
    eyebrow: "Apply this thinking",
    title: "A free snapshot of your storefront.",
    description:
      "Three priority opportunities, initial customer experience observations and suggested next steps — no obligation.",
  },
  nextStep: {
    eyebrow: "Next Step",
    title: ["Want this thinking", "applied to your business?"],
    description:
      "A Growth Snapshot applies the same structured lens to one storefront, with three priority opportunities in a single page.",
    primaryAction: {
      label: "Request a Free Snapshot",
      href: "/contact?package=free",
    },
    secondaryAction: { label: "Explore Services", href: "/services" },
  },
  articleNextStep: {
    eyebrow: "Next Step",
    title: ["Discuss how this applies", "to your business."],
    description:
      "A consultation is a conversation about your position, not a sales presentation.",
    primaryAction: { label: "Discuss Your Business", href: "/contact" },
    secondaryAction: { label: "See Pricing", href: "/pricing" },
  },
} as const;

export const insightArticles: readonly InsightArticle[] = [
  {
    slug: "five-customer-experience-gaps",
    title:
      "Five Customer Experience Gaps That Can Undermine an E-commerce Store",
    category: "Customer Experience",
    status: "Draft outline",
    readTime: "6 min read",
    excerpt:
      "Most stores do not lose customers at a single dramatic moment. They lose them across a series of small, avoidable uncertainties.",
    image: "/images/insights/five-customer-experience-gaps.jpg",
    imageAlt: "Monochrome workspace with a phone showing an online store",
    intro:
      "Customer experience problems rarely announce themselves. This outline proposes a repeatable way to walk a storefront and record where confidence drops, using only what a customer can see.",
    sections: [
      {
        heading: "1. The value proposition is not immediately legible",
        paragraphs: [
          "A first-time visitor should be able to answer three questions quickly: what is sold, who it is for, and why it is different. When the answer requires scrolling or interpretation, the visitor carries the cognitive load instead of the brand.",
          "A practical test is to open the homepage on a phone, look for five seconds, then describe the store out loud. If the description is generic, the messaging is doing less work than it could.",
        ],
        bullets: [
          "Check whether the headline describes the customer problem or only the product category.",
          "Check whether supporting copy reinforces the headline or introduces a different claim.",
          "Check whether the primary action is obvious without hovering.",
        ],
      },
      {
        heading:
          "2. Navigation reflects the org chart, not the shopping behaviour",
        paragraphs: [
          "Categories often mirror internal product structure. Customers, however, tend to browse by occasion, style, price band or use case. A mismatch produces hesitation at exactly the moment a visitor is deciding whether the store is worth exploring.",
        ],
        bullets: [
          "List the first three things a customer would plausibly look for.",
          "Compare that list with the visible navigation labels.",
          "Note where a customer would have to guess.",
        ],
      },
      {
        heading: "3. Product pages answer the wrong questions",
        paragraphs: [
          "Product pages frequently answer questions about features while the buyer is asking about fit, suitability, delivery, returns or care. Each unanswered question becomes a reason to pause, and pauses are where sessions end.",
        ],
      },
      {
        heading: "4. Reassurance appears after the decision, not before it",
        paragraphs: [
          "Delivery timing, returns policy and contact routes are often buried in the footer. Moving the essential reassurance closer to the point of decision is usually a low-effort change with a visible effect on confidence.",
        ],
      },
      {
        heading: "5. The checkout creates new work",
        paragraphs: [
          "Every additional required field, forced account creation, or unclear error message adds work the customer did not expect. The question to ask is not whether a step is justifiable internally, but whether it is necessary for the customer.",
        ],
      },
      {
        heading: "Using this outline",
        paragraphs: [
          "Walk the journey once as a first-time customer and once as a returning customer, on both desktop and mobile. Record observations neutrally, then convert them into a prioritized list ranked by likely impact and effort. Conversion metrics are only meaningful when supported by your own analytics data.",
        ],
      },
    ],
    references: [
      "Your own storefront, reviewed on desktop and mobile.",
      "Client-supplied analytics for any conclusion about conversion behaviour.",
      "Published platform documentation for checkout and form behaviour.",
    ],
    related: [
      "online-customer-journey-framework",
      "prioritizing-improvement-opportunities",
    ],
  },
  {
    slug: "fashion-brands-differentiate",
    title: "How Fashion Brands Can Differentiate Beyond Product and Price",
    category: "Brand Positioning",
    status: "Draft outline",
    readTime: "7 min read",
    excerpt:
      "When every competitor sells a similar product at a similar price, differentiation has to come from what surrounds the product.",
    image: "/images/insights/fashion-brands-differentiate.jpg",
    imageAlt: "Folded garments in a monochrome editorial composition",
    intro:
      "This outline looks at where fashion and lifestyle brands can build visible differentiation without inventing claims about quality, heritage or scale.",
    sections: [
      {
        heading: "The category trap",
        paragraphs: [
          "In a crowded category, sameness is comfortable. Brands converge on the same photography style, the same promotional calendar and the same vocabulary. The result is that customers compare on the only remaining axis: price.",
        ],
      },
      {
        heading: "Differentiation is a series of visible decisions",
        paragraphs: [
          "Positioning is not a statement on an about page. It is the cumulative effect of decisions about product curation, imagery, tone, information depth and service expectations. Each decision is observable, which means each can be assessed.",
        ],
        bullets: [
          "Curation: what you choose not to stock communicates as much as what you do.",
          "Information depth: fabric, fit and care detail can signal expertise.",
          "Tone: a consistent voice builds recognition faster than a slogan.",
          "Service expectations: delivery, returns and support are part of the product.",
        ],
      },
      {
        heading: "Test your claim against a competitor",
        paragraphs: [
          "Write your main positioning claim, then ask whether a competitor could publish the same sentence without changing a word. If they could, the claim is a category description rather than a differentiator.",
        ],
      },
      {
        heading: "Turning positioning into a page-level decision",
        paragraphs: [
          "Once a positioning direction is chosen, it should be traceable to concrete page decisions: the order of information on the homepage, the way collections are named, and the reassurance placed near the add-to-cart action. Positioning that cannot be traced to a page is not yet operational.",
        ],
      },
    ],
    references: [
      "Public competitor storefronts and their published messaging.",
      "Your own brand materials and product information.",
      "No performance claims are made in this outline; conclusions require client-supplied data.",
    ],
    related: [
      "competitor-analysis-public-information",
      "evaluate-before-growth-investment",
    ],
  },
  {
    slug: "online-customer-journey-framework",
    title: "A Practical Framework for Evaluating Your Online Customer Journey",
    category: "E-commerce Strategy",
    status: "Draft outline",
    readTime: "8 min read",
    excerpt:
      "A structured walkthrough beats a scattered list of opinions. Here is a simple framework you can run on your own store this week.",
    image: "/images/insights/online-customer-journey-framework.jpg",
    imageAlt: "Printed customer journey map on a white desk",
    intro:
      "The framework below is deliberately low-tech. It requires no new tools, only discipline about recording what is observed rather than what is assumed.",
    sections: [
      {
        heading: "Stage 1 — First impression",
        paragraphs: [
          "Assess the first screen on mobile and desktop. Record what is understood within five seconds, what action is suggested, and what remains unclear. Write observations as facts, not judgements.",
        ],
      },
      {
        heading: "Stage 2 — Exploration",
        paragraphs: [
          "Move from the homepage into a category and then a product. Note where navigation requires guessing, where filters help, and where the product list stops supporting comparison.",
        ],
        bullets: [
          "Can products be compared on the attributes that matter?",
          "Is sorting and filtering available where the catalogue is large?",
          "Does the category page explain what the collection is for?",
        ],
      },
      {
        heading: "Stage 3 — Decision",
        paragraphs: [
          "On the product page, list every question a buyer would need answered before adding to cart, then check whether the page answers it. Delivery timing, returns and sizing are the most common gaps.",
        ],
      },
      {
        heading: "Stage 4 — Checkout",
        paragraphs: [
          "Complete a test order where possible. Count required fields, note unexpected steps, and check how errors are communicated. Each obstacle should be recorded with the exact wording shown to the customer.",
          "For businesses operating in Myanmar, record which payment options are actually displayed, whether delivery coverage and timing are stated before the customer commits, and how returns are explained. These are observations to be verified, not assumptions about what customers prefer.",
        ],
      },
      {
        heading: "Stage 5 — After purchase",
        paragraphs: [
          "Review confirmation, dispatch and support communication. Retention problems often begin in the period immediately after the first order, when expectations set during the journey are either met or broken.",
        ],
      },
      {
        heading: "Scoring and prioritization",
        paragraphs: [
          "Convert observations into a simple table with three columns: observation, likely impact, and effort to change. Sort by impact divided by effort. This keeps the first round of work small, testable and defensible.",
        ],
      },
    ],
    references: [
      "Your own storefront and checkout flow.",
      "Platform documentation for checkout configuration and form behaviour.",
      "Client-supplied analytics for behavioural conclusions.",
    ],
    related: [
      "five-customer-experience-gaps",
      "prioritizing-improvement-opportunities",
    ],
  },
  {
    slug: "competitor-analysis-public-information",
    title:
      "Competitor Analysis: Turning Public Information Into Better Decisions",
    category: "Market Intelligence",
    status: "Draft outline",
    readTime: "7 min read",
    excerpt:
      "You do not need private data to learn a great deal about how competitors are positioning themselves. You need a consistent method.",
    image: "/images/insights/competitor-analysis-public-information.jpg",
    imageAlt: "Notebook with a competitor comparison grid",
    intro:
      "Competitive analysis is often reduced to a screenshot folder. A better approach records comparable observations across a defined set of competitors so patterns become visible.",
    sections: [
      {
        heading: "Define the comparison set deliberately",
        paragraphs: [
          "Choose competitors based on customer overlap rather than company size. A small brand that appears in the same search results or social feeds is more relevant than a large brand the customer would never compare you with.",
        ],
        bullets: [
          "Direct competitors selling comparable products to comparable customers.",
          "Adjacent competitors solving the same need differently.",
          "Aspirational references worth learning from, clearly labelled as such.",
        ],
      },
      {
        heading: "Record the same fields for everyone",
        paragraphs: [
          "Consistency is what turns observation into analysis. Use identical fields for each competitor: headline claim, primary call to action, navigation structure, product presentation, price display, delivery messaging and reassurance placement.",
        ],
      },
      {
        heading: "Look for patterns, not individual tactics",
        paragraphs: [
          "A single competitor doing something unusual is a data point. Five competitors doing the same thing is a market convention, and conventions are useful because they set customer expectations.",
        ],
      },
      {
        heading: "Translate findings into decisions",
        paragraphs: [
          "Each pattern should produce a decision: adopt, adapt, or deliberately reject. Rejection is a valid strategic choice and worth recording, because it clarifies positioning.",
        ],
      },
      {
        heading: "State the limits",
        paragraphs: [
          "Public information shows presentation, not performance. You cannot infer traffic, revenue or conversion from a storefront. Any conclusion that goes beyond what is visible should be labelled as an assumption.",
        ],
      },
    ],
    references: [
      "Public competitor websites and published messaging.",
      "Public pricing and delivery information as displayed at the time of review.",
      "No traffic, revenue or conversion data is inferred in this outline.",
    ],
    related: [
      "fashion-brands-differentiate",
      "prioritizing-improvement-opportunities",
    ],
  },
  {
    slug: "prioritizing-improvement-opportunities",
    title:
      "From Observations to Action: Prioritizing Business Improvement Opportunities",
    category: "Business Growth",
    status: "Draft outline",
    readTime: "6 min read",
    excerpt:
      "A list of thirty improvements is a distraction. A ranked list of five is a plan. Here is how to get from one to the other.",
    image: "/images/insights/prioritizing-improvement-opportunities.jpg",
    imageAlt: "Priority matrix on paper with numbered cards",
    intro:
      "Prioritization is the step most audits skip. Without it, findings remain a document rather than a decision. This outline describes a simple ranking method that survives contact with limited resources.",
    sections: [
      {
        heading: "Score impact in customer terms",
        paragraphs: [
          "Impact should be described in terms of customer confidence or commercial exposure, not internal preference. If two people disagree, ask what evidence would settle it, and whether that evidence exists.",
        ],
      },
      {
        heading: "Score effort honestly",
        paragraphs: [
          "Effort includes decision time, not only build time. A change that requires three approvals is not low-effort even if the implementation is small.",
        ],
        bullets: [
          "Who has to agree before this ships?",
          "Does it require new content, photography or copy?",
          "Can it be tested on a single page first?",
        ],
      },
      {
        heading: "Sequence in three waves",
        paragraphs: [
          "Wave one: changes that are reversible and quick. Wave two: changes requiring content or coordination. Wave three: structural changes that need a decision and a budget. This keeps early progress visible without committing to large work prematurely.",
        ],
      },
      {
        heading: "Define what success would look like before starting",
        paragraphs: [
          "Agree on the signal you expect to move, and the period over which you will judge it. Where analytics are unavailable, use qualitative review checkpoints instead of inventing numbers.",
        ],
      },
    ],
    references: [
      "Your own audit findings and internal capacity.",
      "Client-supplied analytics where available.",
    ],
    related: [
      "online-customer-journey-framework",
      "evaluate-before-growth-investment",
    ],
  },
  {
    slug: "evaluate-before-growth-investment",
    title: "What Founders Should Evaluate Before Investing in Growth",
    category: "Strategic Decision-Making",
    status: "Draft outline",
    readTime: "7 min read",
    excerpt:
      "Before committing budget to a growth initiative, four questions are worth answering honestly — and one of them is usually skipped.",
    image: "/images/insights/evaluate-before-growth-investment.jpg",
    imageAlt: "Desk with calculator, notebook and budget page",
    intro:
      "Growth investment decisions tend to be made under time pressure and optimistic assumptions. A short structured review can prevent the most expensive kind of mistake: funding the wrong initiative well.",
    sections: [
      {
        heading: "1. What problem does this initiative solve?",
        paragraphs: [
          "If the answer is a channel, a tactic or a tool, the problem has not been defined yet. A clear problem statement names the customer moment or commercial constraint being addressed.",
        ],
      },
      {
        heading: "2. What has to be true for it to work?",
        paragraphs: [
          "List the assumptions the initiative depends on. Then mark which are verified and which are hopeful. Initiatives rarely fail because the tactic was wrong; they fail because an unverified assumption was treated as fact.",
        ],
        bullets: [
          "Assumption about demand or audience size.",
          "Assumption about internal capacity to execute.",
          "Assumption about how quickly results appear.",
        ],
      },
      {
        heading: "3. What is the smallest credible test?",
        paragraphs: [
          "Define a version of the initiative that can be run in weeks rather than quarters. A smaller test protects capital and produces evidence that makes the next decision easier.",
        ],
      },
      {
        heading: "4. What are you choosing not to do?",
        paragraphs: [
          "Every commitment consumes capacity that could be used elsewhere. Naming the trade-off explicitly turns a purchase decision into a strategic one.",
        ],
      },
      {
        heading: "Where this fits with advisory",
        paragraphs: [
          "A strategic advisory engagement is designed for exactly this stage: framing the decision, testing assumptions and sequencing options before resources are committed. It does not guarantee an outcome, but it does make the reasoning visible.",
        ],
      },
    ],
    references: [
      "Your own business plan, budget and internal capacity.",
      "Any data you supply for validation of assumptions.",
      "No forecasts or performance claims are made in this outline.",
    ],
    related: [
      "prioritizing-improvement-opportunities",
      "fashion-brands-differentiate",
    ],
  },
];
