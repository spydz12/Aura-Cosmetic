export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  images: string[];
  stock: number;
  isActive: boolean;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  qty: number;
  stock: number;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  qty: number;
}

export interface Customer {
  name: string;
  phone: string;
  wilaya: string;
  commune: string;
  address: string;
  note?: string;
}

export interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'canceled';
  createdAt: Date;
}
