export const validContact = {
  name: "Test Person",
  email: "customer@example.com",
  company: "Example Store",
  website: "https://example.com",
  industry: "Fashion & Apparel",
  package: "Free",
  challenge: "Customers find checkout confusing",
  objective: "Improve the customer journey",
  details: "Please review the mobile storefront.",
  consent: true,
} as const;
export const validSubmission = {
  ...validContact,
  source: "contact",
  context: "Growth Snapshot",
  engagementBrief: "",
  website_alt: "",
  turnstileToken: "verified-token",
  submissionId: "cc348d04-55c2-4e10-a46b-d09a60727a42",
} as const;
