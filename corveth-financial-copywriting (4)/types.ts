
export interface PortfolioItem {
  slug: string;
  title: string;
  niche: string;
  category: string;
  summary: string;
  objective: string;
  approach: string[];
  result: string;
  sampleLink?: string;
}

export interface IndustryVertical {
  slug: string;
  name: string;
  valueProposition: string;
  commonFailures: string[];
  solution: string;
  deliverables: string[];
}
