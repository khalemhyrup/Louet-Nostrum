export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  original_price?: number;
  promo_badge?: string;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  sport?: string;
  is_fresh_drop?: boolean;
  is_trending?: boolean;
  created_at?: string;
  stock?: number;
}

export interface CartItem {
  id: string | number; // Local item can be string, DB is integer
  product_id: number;
  size: string;
  color: string;
  quantity: number;
  product?: Product; // Populated from DB or local
}

export interface Favorite {
  id?: number;
  user_id?: string;
  product_id: number;
  product?: Product;
}

export interface Order {
  id?: number;
  user_id?: string | null;
  email: string;
  full_name: string;
  address: string;
  city: string;
  postal_code: string;
  phone: string;
  total_amount: number;
  status: string;
  created_at?: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id?: number;
  order_id?: number;
  product_id: number;
  size: string;
  quantity: number;
  price: number;
  color: string;
  product?: Product;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  created_at?: string;
}
