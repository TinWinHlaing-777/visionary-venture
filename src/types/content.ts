export interface ContentSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
}

export interface Service extends ContentSection {
  href?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceLabel: string;
  features: readonly string[];
}

export interface Project extends ContentSection {
  slug: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
