
export interface Ingredient {
  name: string;
  percentage?: string;
  purpose: string;
  description: string;
  safety: 'Safe' | 'Caution' | 'May Irritate';
  category: 'Hydrator' | 'Exfoliant' | 'Antioxidant' | 'Active' | 'Preservative' | 'Other';
}

export interface ScoreBoard {
  oily: number;
  dry: number;
  sensitive: number;
  acneProne: number;
  combination: number;
}

export interface ConcernScores {
  acne: number;
  brightening: number;
  antiAging: number;
  hydration: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  image_url?: string | null;
  suitability_score?: Partial<ScoreBoard> | null;
  url?: string | null;
  category?: string | null;
  size?: string | null;
  variant?: string | null;
  price_mrp?: string | number | null;
  rating?: number | null;
  review_count?: number | null;
  price: number;
  image: string;
  bestFor: string;
  description: string;
  ingredients: Ingredient[];
  compatibility: ScoreBoard;
  concernMatch: ConcernScores;
}

export type PageType = 'home' | 'search' | 'compare' | 'detail' | 'quiz';
