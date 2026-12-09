export interface ContentSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
}

export type ServiceIcon =
  | "analysis"
  | "experience"
  | "positioning"
  | "growth"
  | "research"
  | "advisory";

export interface Service {
  id: string;
  number: string;
  title: string;
  icon: ServiceIcon;
  description: string;
  problem: string;
  potentialValue: string;
}

export interface ServiceEngagement extends Service {
  anchorAlias?: string;
  included: readonly string[];
  questions: readonly string[];
}

export interface PricingPlan {
  id: string;
  tier: string;
  name: string;
  priceLabel: string;
  billing: string;
  description: string;
  features: readonly string[];
  scopeNote: string;
  actionLabel: string;
  recommended: boolean;
}

export interface PricingPackageDetail {
  planId: string;
  bestFor: string;
  explanation: string;
  output: string;
  consultation: string;
  relatedServiceIds: readonly string[];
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
export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface AudienceSegment {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ConsultingStage {
  id: string;
  number: string;
  title: string;
  description: string;
}

export type PrincipleIcon = "eye" | "scale" | "tools";

export interface ConsultancyPrinciple {
  id: string;
  title: string;
  description: string;
  icon: PrincipleIcon;
}

export interface ImageStorySlide {
  id: string;
  label: string;
  title: string;
  takeaway: string;
  points: readonly string[];
  context: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}
