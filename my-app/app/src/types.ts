export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Chargers' | 'Speakers' | 'Cables' | 'Watch' | 'Power Banks' | 'Extensions' | 'Headsets' | 'Earbuds' | 'Airtag' | 'Phones' | 'MTN';
  brand?: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  isFeatured?: boolean;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}