import type {
  ApproachStep,
  ConsultancyPrinciple,
  ImageStorySlide,
} from "@/types/content";
import { homeAudienceContent } from "@/content/home";

export const principlesSectionContent = {
  eyebrow: "Our Principles",
  title: ["Built on Clarity, Integrity,", "and Practical Thinking."],
  image: {
    src: "/images/home/strategy-planning-desk.jpg",
    alt: "Strategy documents, a coffee cup and a black notebook arranged on a white desk",
    width: 1402,
    height: 1122,
  },
  principles: [
    {
      id: "clarity",
      title: "Clarity",
      description: "Make complex business challenges easier to understand.",
      icon: "eye",
    },
    {
      id: "integrity",
      title: "Integrity",
      description:
        "Distinguish facts from assumptions and communicate limitations honestly.",
      icon: "scale",
    },
    {
      id: "practicality",
      title: "Practicality",
      description: "Focus on relevant, actionable recommendations.",
      icon: "tools",
    },
  ] satisfies readonly ConsultancyPrinciple[],
  action: { label: "More about the consultancy", href: "/about" },
} as const;

/** Exact supplied About-page copy; original images and destinations verified from source. */
export const aboutPageContent = {
  metaDescription:
    "Visionary Venture is an independent digital business consultancy operating from Myanmar, helping founders make clearer commercial decisions through structured analysis and practical strategy.",
  hero: {
    eyebrow: "About Visionary Venture",
    title: ["Independent Thinking.", "Clearer Business Direction."],
    description:
      "Visionary Venture was established around a simple belief: better business decisions begin with a clearer understanding of the opportunities in front of you.",
  },
  introduction: {
    label: "About the consultancy",
    title: "A clearer view of your business.",
    carouselLabel: "Consultancy perspectives",
    lead: "Through structured analysis, commercial awareness, and practical strategic thinking, we help businesses understand where they stand and determine what to prioritize next.",
    paragraphs: [
      "Our work sits at the intersection of digital commerce, customer experience and commercial strategy. We are not a web development agency, a software vendor or a general marketing agency. We do not sell implementation hours. We help founders and decision-makers see their position more clearly, then choose what deserves attention first.",
      "Engagements are deliberately scoped. A free snapshot is a screening. A project is a defined piece of analysis with written recommendations. Monthly advisory is ongoing strategic support, not an unlimited retainer. Every engagement states what is included, what is not, and what information is required from you.",
      "Where evidence is limited, we say so. Where a conclusion depends on your analytics, we ask for the data rather than estimate. This is slower than confident-sounding guesswork, and considerably more useful.",
    ],
    image: {
      src: "/images/about/minimalist-interior.jpg",
      alt: "Minimalist monochrome interior with directional daylight",
      title: "Independent business consultancy approach",
      width: 900,
      height: 1200,
    },
    locationHeading: "Based in Myanmar",
    locationDescription:
      "An independent consultancy operating from Myanmar, with Myanmar businesses as the primary focus at this stage. Remote engagements are considered for international businesses where the scope is a good fit.",
  },
  approach: {
    eyebrow: "How We Work",
    title: ["Our approach, stated plainly."],
    items: [
      {
        number: "01",
        title: "Structure before opinion",
        description:
          "We start by defining the question, then gather what can actually be observed. Recommendations follow from that, not from a preferred playbook.",
      },
      {
        number: "02",
        title: "Evidence over assumption",
        description:
          "Public information, your storefront and client-supplied data form the basis of our analysis. Where evidence is missing, we say so rather than filling the gap.",
      },
      {
        number: "03",
        title: "Priority over volume",
        description:
          "A long list of ideas is not strategy. We order recommendations by likely impact, effort and fit with your objectives.",
      },
    ] satisfies readonly ApproachStep[],
  },
  values: {
    eyebrow: "Values",
    title: ["Clarity, integrity,", "practicality."],
    description:
      "These are the standards we hold the work to — including when the honest answer is that a problem needs more evidence before it can be solved.",
    items: principlesSectionContent.principles,
  },
  founder: {
    eyebrow: "Founder Profile",
    name: "Tin Win Hlaing",
    role: "Founder & Digital Business Consultant · Based in Myanmar",
    positioning:
      "Digital business analysis, e-commerce customer experience, competitive positioning, and strategic growth opportunities.",
    image: {
      src: "/images/about/tin-win-hlaing.webp",
      alt: "Portrait of Tin Win Hlaing, Founder & Digital Business Consultant at Visionary Venture",
      title: "Tin Win Hlaing — Founder & Digital Business Consultant",
      width: 853,
      height: 1280,
    },
    availability:
      "Based in Myanmar · Working with businesses locally and remotely where suitable",
    bio: [
      "I founded Visionary Venture to help businesses identify digital opportunities, strengthen their customer experience, and make more informed strategic decisions.",
      "My approach combines structured analysis, commercial awareness, and practical problem-solving to examine how businesses present themselves online, engage customers, and position themselves in competitive markets.",
      "Through Visionary Venture, I aim to help business owners uncover overlooked opportunities, prioritize meaningful improvements, and develop clearer strategies for sustainable business development.",
      "Based in Myanmar, I am building a consultancy focused on practical, evidence-informed recommendations that account for each business's individual goals, market conditions, and operational realities.",
    ],
    focusHeading: "Focus areas",
    focusAreas: [
      "E-commerce business analysis and customer journey assessment.",
      "Competitive research, brand positioning, and digital growth opportunities.",
      "Strategic recommendations informed by business objectives and available evidence.",
    ],
    linkedin: {
      label: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/tin-win-hlaing-9a7845218/",
    },
    action: { label: "Book a consultation", href: "/contact" },
  },
  terms: {
    eyebrow: "Engagement Terms",
    title: ["What you can expect", "from every engagement."],
    items: [
      "Scope, deliverables and fees are agreed in writing before work begins.",
      "Findings are separated into observations, interpretations and recommendations.",
      "Analytics-based conclusions require data supplied by the client.",
      "Implementation, advertising management and guaranteed outcomes are outside standard scope.",
    ],
    note: "Questions about confidentiality or scope can be sent to our contact form.",
  },
  nextStep: {
    eyebrow: "Next Step",
    title: ["Start with a clearer", "view of your business."],
    description:
      "Request a complimentary Growth Snapshot, or book a consultation to discuss a specific decision.",
    primaryAction: {
      label: "Request a Free Snapshot",
      href: "/contact?package=free",
    },
    secondaryAction: { label: "View Pricing", href: "/pricing" },
  },
} as const;

/** Short visual takeaways; complete original wording remains in each slide's context. */
export const aboutIntroductionSlides = [
  {
    id: "perspective",
    label: "Perspective",
    title: "See where you stand.",
    takeaway: "Understand your position. Decide what to prioritize next.",
    points: [
      "Structured analysis",
      "Commercial awareness",
      "Practical strategic thinking",
    ],
    context: aboutPageContent.introduction.lead,
    image: aboutPageContent.introduction.image,
  },
  {
    id: "focus",
    label: "Focus",
    title: "Find what deserves attention.",
    takeaway: "Commercial insight, without selling implementation hours.",
    points: ["Digital commerce", "Customer experience", "Commercial strategy"],
    context: aboutPageContent.introduction.paragraphs[0],
    image: homeAudienceContent.image,
  },
  {
    id: "scope",
    label: "Scope",
    title: "Know what is included.",
    takeaway: "Defined scope. Clear requirements. No unlimited retainer.",
    points: [
      "Free: introductory screening",
      "Project: written recommendations",
      "Monthly: strategic support",
    ],
    context: aboutPageContent.introduction.paragraphs[1],
    image: {
      src: "/images/hero/abstract-architecture.png",
      alt: "Intersecting black architectural planes against a pale gray sky",
      width: 1374,
      height: 1145,
    },
  },
  {
    id: "evidence",
    label: "Evidence",
    title: "Start with the evidence.",
    takeaway:
      "Useful recommendations begin with what can actually be observed.",
    points: [
      "State evidence limits",
      "Ask for analytics when needed",
      "Use data, not guesswork",
    ],
    context: aboutPageContent.introduction.paragraphs[2],
    image: principlesSectionContent.image,
  },
] as const satisfies readonly ImageStorySlide[];
