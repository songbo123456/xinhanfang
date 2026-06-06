export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  baseId: string;
  images: string[];
  specifications: Record<string, string>;
  testReportUrl?: string;
  priceHidden: boolean;
  price?: number;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'product' | 'news';
  order: number;
}

export interface Base {
  id: string;
  name: string;
  location: string;
  description: string;
  images: string[];
  area: number;
  createdAt: Date;
}

export interface News {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  coverImage: string;
  views: number;
  createdAt: Date;
}

export interface Consultation {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  content: string;
  type: 'cooperation' | 'technical' | 'product';
  status: 'pending' | 'processed' | 'closed';
  createdAt: Date;
}

export interface Favorite {
  id: string;
  userId: string;
  productId: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  newsId: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  createdAt: Date;
}
