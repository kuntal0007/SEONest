export interface SEOTool {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  iconName: string;
  rating: number;
  usageCount: number;
  popular: boolean;
  seoTips: string[];
  howToUse: string[];
  faq: { question: string; answer: string }[];
}

export interface SEOToolCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface SEOBlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  seoTitle: string;
  seoDesc: string;
}

export interface SEOFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  comment: string;
  rating: number;
  avatarUrl: string;
}

export interface AppMetadata {
  name: string;
  title: string;
  description: string;
  canonicalUrl: string;
}
