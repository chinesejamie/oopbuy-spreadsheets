export interface SpreadsheetItem {
  id: string;
  name: string;
  category: string;
  price: string;
  quality: string;
  seller: string;
  link: string;
  qcPhotos?: string[];
  rating: number;
  reviews: number;
  lastUpdated: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

export interface Author {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface SiteConfig {
  name: string;
  url: string;
  description: string;
  locale: string;
  keywords: string[];
}
