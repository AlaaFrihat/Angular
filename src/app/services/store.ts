import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Product, ProductsResponse } from '../models/product.model';
import { CartItem, CartResponse, ConfirmedOrder, CreateCartRequest } from '../models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private http = inject(HttpClient);
  private baseUrl = 'https://dummyjson.com';

  private readonly electronicsCategories = [
    'smartphones',
    'laptops',
    'tablets',
    'mobile-accessories',
  ];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  private lastOrderSubject = new BehaviorSubject<ConfirmedOrder | null>(null);
  lastOrder$ = this.lastOrderSubject.asObservable();

  // 1. GET: Retrieve all products
  getAllProducts(limit: number = 100): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.baseUrl}/products?limit=${limit}`);
  }

  getElectronicsProducts(limit: number = 100): Observable<Product[]> {
    return this.getAllProducts(limit).pipe(
      map((res) =>
        res.products.filter((p) =>
          this.electronicsCategories.includes(p.category.toLowerCase())
        )
      )
    );
  }

  // 2. GET: Retrieve a product by ID
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }

  // 3. GET: Retrieve products by category
  getProductsByCategory(category: string): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(
      `${this.baseUrl}/products/category/${encodeURIComponent(category)}`
    );
  }

  getCategories(): Observable<string[]> {
    return this.getElectronicsProducts().pipe(
      map((products) => Array.from(new Set(products.map((p) => p.category))))
    );
  }

  // 4. POST: Submit a purchase order
  createCartOrder(payload: CreateCartRequest): Observable<CartResponse> {
    return this.http.post<CartResponse>(`${this.baseUrl}/carts/add`, payload);
  }

  getDiscountedPrice(product: Product): number {
    return product.price - (product.price * product.discountPercentage) / 100;
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = [...this.cartSubject.value];
    const existingIndex = currentItems.findIndex((item) => item.product.id === product.id);

    if (existingIndex > -1) {
      currentItems[existingIndex] = {
        ...currentItems[existingIndex],
        quantity: currentItems[existingIndex].quantity + quantity,
      };
    } else {
      currentItems.push({ product, quantity });
    }

    this.cartSubject.next(currentItems);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const updated = this.cartSubject.value.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.cartSubject.next(updated);
  }

  removeFromCart(productId: number): void {
    const updated = this.cartSubject.value.filter((item) => item.product.id !== productId);
    this.cartSubject.next(updated);
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }

  setConfirmedOrder(order: ConfirmedOrder): void {
    this.lastOrderSubject.next(order);
  }

  getConfirmedOrder(): ConfirmedOrder | null {
    return this.lastOrderSubject.value;
  }
}