import { Product } from './product.model';

export interface CartItemInput {
  id: number;
  quantity: number;
}

export interface CreateCartRequest {
  userId: number;
  products: CartItemInput[];
}

export interface CartResponse {
  id: number;
  products: any[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ConfirmedOrder {
  orderId: number;
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  items: CartItem[];
  totalAmount: number;
  createdAt: string;
}