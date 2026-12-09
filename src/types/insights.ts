export interface InsightSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface InsightArticle {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly status: string;
  readonly readTime: string;
  readonly excerpt: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly intro: string;
  readonly sections: readonly InsightSection[];
  readonly references: readonly string[];
  readonly related: readonly string[];
}
