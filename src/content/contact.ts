/** Standalone Contact page recovered from the original preview on 2026-11-25. */
export const contactPageContent = {
  hero: {
    eyebrow: "Contact",
    title: ["Let's Explore Your", "Next Opportunity."],
    description:
      "Tell us about your business, your current challenges, and what you want to achieve. We will review your enquiry and discuss whether our consultancy is the right fit.",
    assurances: [
      "Reply within 2 business days",
      "No payment taken online",
      "Free snapshot, no obligation",
    ],
  },
  formHeading: "Enquiry form.",
  formIntroduction:
    "Required fields are marked with an asterisk. The more specific you are about the challenge, the more useful our first response will be.",
  contextLabel: "Enquiry context",
  customSelectionLabel: "Custom package selection",
  direct: {
    heading: "Direct contact",
    emailLabel: "Email",
    emailPlaceholder: "Added at launch — use the form for now.",
    profileLabel: "LinkedIn",
    profileAction: "View profile",
    location: "Based in Myanmar",
    reach:
      "Working with businesses in Myanmar, with remote engagements considered internationally.",
  },
  packageReference: {
    heading: "Package reference",
    prices: ["$0", "$399 / project", "$1,099 / month"],
    custom: { name: "Custom engagement", price: "On discussion" },
    action: { label: "Compare packages", href: "/pricing" },
  },
  processHeading: "What happens next",
  questions: {
    eyebrow: "Before you write",
    title: ["Common", "questions."],
    description:
      "If the answer you need is not here, send the question through the form — we will reply directly rather than route you to a sales call.",
    action: { label: "See all pricing questions", href: "/pricing" },
  },
  confidentiality: {
    before:
      "Confidentiality: information you share is used only to assess and respond to your enquiry. Formal privacy and confidentiality terms are still in draft and are published on the ",
    between: " and ",
    after: " pages for review before launch.",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
} as const;

export const homeContactContent = {
  eyebrow: "Contact",
  title: ["Let's Explore Your", "Next Opportunity."],
  description:
    "Tell us about your business, your current challenges, and what you want to achieve. We will review your enquiry and discuss whether our consultancy is the right fit.",
  snapshotHint: {
    before: "Prefer to start small? Choose ",
    emphasis: "Free",
    after:
      " as your package to request a Growth Snapshot — no obligation to purchase.",
  },
  action: { label: "Full contact page", href: "/contact" },
  formLabel: "Business enquiry form",
  fieldsLegend: "Business enquiry fields",
  fields: {
    name: "Full name",
    email: "Business email",
    company: "Company or brand",
    website: "Website URL",
    industry: "Industry",
    package: "Preferred package",
    challenge: "Primary business challenge",
    objective: "Business objective",
    details: "Additional details",
  },
  websitePlaceholder: "https://",
  industryPlaceholder: "Select industry",
  packagePlaceholder: "Select package",
  industries: [
    "Fashion & Apparel",
    "Beauty & Personal Care",
    "Lifestyle & Home",
    "Food & Beverage",
    "General E-commerce / Retail",
    "Professional Services",
    "Other",
  ],
  packages: ["Free", "Pro ($399/project)", "Plus ($1,099/month)", "Custom"],
  detailsLimit: 500,
  consent:
    "I agree that Visionary Venture may use the information I submit to respond to my enquiry. Draft privacy notice — subject to review before launch.",
  submitLabel: "Submit Enquiry",
  statusNotice:
    "You can edit the form. Sending is not available yet. No payment is taken through this website.",
  readyNotice:
    "Complete the form and verification to send your enquiry. No payment is taken through this website.",
  successNotice:
    "Your enquiry has been sent. We will review it and reply with next steps.",
  errorNotice:
    "Your enquiry could not be sent. Your details are still here; please try again.",
  verificationNotice:
    "Verification could not load. Please refresh the page and try again.",
  validationNotice: "Please check the highlighted fields.",
  noScriptNotice:
    "You can edit these fields, but JavaScript is required to verify and send the enquiry.",
  pendingLabel: "Sending enquiry…",
  // Preserve source wording for migration review; do not display an unimplemented storage claim.
  sourceStorageNote:
    "Submissions are stored in the built-in Forms panel. No payment is taken through this website.",
} as const;
