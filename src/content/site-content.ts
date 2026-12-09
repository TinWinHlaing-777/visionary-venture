export const siteContent = {
  developmentLabel: "Development preview",
  pendingCopy:
    "This page is reserved for the verified Visionary Venture content. The original design and copy have not been migrated yet.",
} as const;

/** Supplied footer screenshot, with destinations verified against the Readdy source. */
export const footerContent = {
  statement: "Strategic insight for businesses ready to grow.",
  location: "Based in Myanmar",
  pagesHeading: "Pages",
  servicesHeading: "Services",
  legalHeading: "Legal",
  services: [
    {
      label: "Digital Business Analysis",
      href: "/services#ecommerce-business-analysis",
    },
    {
      label: "E-commerce Customer Experience Strategy",
      href: "/services#customer-experience-conversion",
    },
    {
      label: "Brand Positioning & Competitive Research",
      href: "/services#brand-positioning",
    },
    {
      label: "Digital Growth Strategy",
      href: "/services#digital-growth-strategy",
    },
    {
      label: "Market & Commercial Opportunity Research",
      href: "/services#market-research",
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  legalNotice: "Both documents are drafts pending review before launch.",
  social: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tin-win-hlaing-9a7845218/",
  },
  copyright: "© 2026 Visionary Venture. All rights reserved.",
  tagline: "See the Opportunity. Shape the Future.",
} as const;
