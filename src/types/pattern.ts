export type CategorySlug = "creational" | "structural" | "behavioral";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface Pattern {
  slug: string;
  title: string;
  summary: string;
  category: CategorySlug;
  problem: string;
  principle: string;
  example: string;
  advantages: string[];
  limits: string[];
  useCases: string[];
}