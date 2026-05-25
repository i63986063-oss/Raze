export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: 'winter' | 'casual' | 'copa';
  categoryLabel: string;
  price: number;
  imageUrl: string;
  colors: ProductColor[];
  sizes: string[];
  features: string[];
  composition: string;
  idealFor: string[];
  isLimited: boolean;
  badge?: string;
  techSpecs?: Record<string, string>;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
